import os
import io
import json
import numpy as np
import pandas as pd
from PIL import Image
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import tensorflow as tf

# Pra-pemrosesan yang SAMA dengan saat pelatihan (berkas dari notebook pelatihan v3).
from preprocessing_aksara import normalisasi_citra

app = FastAPI(title="Aksara Sunda Classifier API")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Semua path dihitung dari lokasi berkas ini, bukan dari folder tempat uvicorn dijalankan.
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT_DIR = os.path.abspath(os.path.join(BASE_DIR, ".."))


def dari_root(*bagian):
    return os.path.join(ROOT_DIR, *bagian)


# 1. Model Klasifikasi Karakter
# Ganti nama berkas lewat variabel lingkungan bila model terbaik berubah, misalnya:
#   set MODEL_KLASIFIKASI=mobilenet_v2_aksara_sunda_fp32.tflite   (versi TFLite fp32, prediksi identik dengan Keras)
MODEL_KLASIFIKASI_PATH = dari_root(os.environ.get("MODEL_KLASIFIKASI", "mobilenet_v2_aksara_sunda_final.keras"))
model_klasifikasi = None
class _ModelTFLite:
    """Pembungkus .tflite agar punya .predict() seperti model Keras."""
    def __init__(self, path):
        self.itp = tf.lite.Interpreter(model_path=path)
        self.itp.allocate_tensors()
        self.inp = self.itp.get_input_details()[0]
        self.out = self.itp.get_output_details()[0]

    def predict(self, x, verbose=0):
        hasil = []
        for baris in x:
            self.itp.set_tensor(self.inp["index"], baris[None].astype(self.inp["dtype"]))
            self.itp.invoke()
            hasil.append(self.itp.get_tensor(self.out["index"])[0])
        import numpy as np
        return np.array(hasil)


try:
    if MODEL_KLASIFIKASI_PATH.endswith(".tflite"):
        model_klasifikasi = _ModelTFLite(MODEL_KLASIFIKASI_PATH)
    else:
        model_klasifikasi = tf.keras.models.load_model(MODEL_KLASIFIKASI_PATH)
    print("Model Klasifikasi loaded successfully:", MODEL_KLASIFIKASI_PATH)
except Exception as e:
    print(f"Error loading Klasifikasi model: {e}")

CLASS_NAMES = ['a', 'ba', 'ca', 'da', 'e', 'e_taling', 'eu', 'fa', 'ga', 'ha', 'i', 'ja', 'ka', 'kha', 'la', 'ma', 'na', 'nga', 'nya', 'o', 'pa', 'qa', 'ra', 'sa', 'sya', 'ta', 'u', 'va', 'wa', 'xa', 'ya', 'za']
AKSARA_MAP = {
    'a': 'ᮃ', 'ba': 'ᮘ', 'ca': 'ᮎ', 'da': 'ᮓ', 'e': 'ᮈ', 'e_taling': 'ᮆ', 'eu': 'ᮉ',
    'fa': 'ᮖ', 'ga': 'ᮌ', 'ha': 'ᮠ', 'i': 'ᮄ', 'ja': 'ᮏ', 'ka': 'ᮊ', 'kha': 'ᮮ',
    'la': 'ᮜ', 'ma': 'ᮙ', 'na': 'ᮔ', 'nga': 'ᮍ', 'nya': 'ᮑ', 'o': 'ᮇ', 'pa': 'ᮕ',
    'qa': 'ᮋ', 'ra': 'ᮛ', 'sa': 'ᮞ', 'sya': 'ᮯ', 'ta': 'ᮒ', 'u': 'ᮅ', 'va': 'ᮗ',
    'wa': 'ᮝ', 'xa': 'ᮟ', 'ya': 'ᮚ', 'za': 'ᮐ'
}
LATIN_MAP = {
    'a': 'A', 'ba': 'Ba', 'ca': 'Ca', 'da': 'Da', 'e': 'E', 'e_taling': 'É', 'eu': 'Eu',
    'fa': 'Fa', 'ga': 'Ga', 'ha': 'Ha', 'i': 'I', 'ja': 'Ja', 'ka': 'Ka', 'kha': 'Kha',
    'la': 'La', 'ma': 'Ma', 'na': 'Na', 'nga': 'Nga', 'nya': 'Nya', 'o': 'O', 'pa': 'Pa',
    'qa': 'Qa', 'ra': 'Ra', 'sa': 'Sa', 'sya': 'Sya', 'ta': 'Ta', 'u': 'U', 'va': 'Va',
    'wa': 'Wa', 'xa': 'Xa', 'ya': 'Ya', 'za': 'Za'
}


# 2. Model Transliterasi (prototipe pengenalan 57 kata contoh)
MODEL_TRANSLIT_PATH = dari_root("efficientnet_b0_transliterasi.keras")
model_translit = None
try:
    model_translit = tf.keras.models.load_model(MODEL_TRANSLIT_PATH)
    print("Model Transliterasi loaded successfully.")
except Exception as e:
    print(f"Error loading Transliterasi model: {e}")

# Model transliterasi dilatih pada gambar MENTAH (hanya resize 224x224, tanpa normalisasi).
# Karena itu normalisasi TIDAK dipakai di sini secara bawaan; menyalakannya tanpa melatih ulang
# justru menggeser distribusi input. Nyalakan hanya jika model dilatih ulang pada citra ternormalisasi:
#   set NORMALISASI_TRANSLIT=1
NORMALISASI_TRANSLIT = os.environ.get("NORMALISASI_TRANSLIT", "0") == "1"

# Load Classes Transliterasi
try:
    with open(dari_root('transliterasi_classes.json'), 'r') as f:
        TRANSLIT_CLASSES = json.load(f)
except Exception as e:
    TRANSLIT_CLASSES = []
    print(f"Error loading translit classes: {e}")

# Load Mapping Transliterasi dari CSV
TRANSLIT_MAP = {}
try:
    df_labels = pd.read_csv(dari_root("dataset_kata_tulisan_tangan", "labels.csv"))
    for index, row in df_labels.iterrows():
        TRANSLIT_MAP[row['latin']] = {
            "aksara": row['aksara_sunda'],
            "aturan": row['aturan']
        }
except Exception as e:
    print(f"Error loading labels.csv: {e}")


def buka_gambar(isi: bytes) -> Image.Image:
    """Buka gambar unggahan. Latar transparan (PNG RGBA) diganti putih agar tidak terbaca hitam."""
    gambar = Image.open(io.BytesIO(isi))
    if gambar.mode in ("RGBA", "LA") or (gambar.mode == "P" and "transparency" in gambar.info):
        gambar = gambar.convert("RGBA")
        latar = Image.new("RGBA", gambar.size, (255, 255, 255, 255))
        latar.alpha_composite(gambar)
        gambar = latar
    return gambar.convert("RGB")


def siapkan_klasifikasi(isi: bytes) -> np.ndarray:
    """Normalisasi yang sama dengan pelatihan, lalu bentuk batch 1x224x224x3 bernilai 0-255.
    (Rescaling/preprocess model berada di dalam model, jadi tidak ada pembagian 255 di sini.)"""
    gambar = normalisasi_citra(buka_gambar(isi))          # 224x224 RGB
    larik = np.asarray(gambar, dtype="float32")
    return np.expand_dims(larik, axis=0)


def siapkan_translit(isi: bytes) -> np.ndarray:
    gambar = buka_gambar(isi)
    gambar = normalisasi_citra(gambar) if NORMALISASI_TRANSLIT else gambar.resize((224, 224))
    larik = np.asarray(gambar, dtype="float32")
    return np.expand_dims(larik, axis=0)


@app.get("/health")
async def health():
    return {
        "klasifikasi_siap": model_klasifikasi is not None,
        "model_klasifikasi": os.path.basename(MODEL_KLASIFIKASI_PATH),
        "transliterasi_siap": model_translit is not None,
        "normalisasi_klasifikasi": True,
        "normalisasi_transliterasi": NORMALISASI_TRANSLIT,
    }


@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    if model_klasifikasi is None:
        return {"error": "Model not loaded properly"}

    try:
        contents = await file.read()
        img_array = siapkan_klasifikasi(contents)

        predictions = model_klasifikasi.predict(img_array, verbose=0)[0]

        # Get top 3 predictions
        top_3_indices = np.argsort(predictions)[-3:][::-1]

        top_predictions = []
        for i in top_3_indices:
            class_name = CLASS_NAMES[i]
            top_predictions.append({
                "label": LATIN_MAP[class_name],
                "confidence": round(float(predictions[i] * 100), 2)
            })

        best_idx = top_3_indices[0]
        best_class = CLASS_NAMES[best_idx]

        return {
            "aksara": AKSARA_MAP[best_class],
            "latin": LATIN_MAP[best_class],
            "confidence": round(float(predictions[best_idx] * 100), 2),
            "topPredictions": top_predictions
        }

    except Exception as e:
        return {"error": str(e)}


@app.post("/transliterate")
async def transliterate(file: UploadFile = File(...)):
    if model_translit is None:
        return {"error": "Transliteration Model not loaded properly"}

    try:
        contents = await file.read()
        img_array = siapkan_translit(contents)

        predictions = model_translit.predict(img_array, verbose=0)[0]

        # Get top 3 predictions
        top_3_indices = np.argsort(predictions)[-3:][::-1]

        top_predictions = []
        for i in top_3_indices:
            class_name = TRANSLIT_CLASSES[i]
            mapping = TRANSLIT_MAP.get(class_name, {"aksara": class_name, "aturan": ""})
            top_predictions.append({
                "label": class_name,  # latin word
                "aksara": mapping["aksara"],
                "aturan": mapping["aturan"],
                "confidence": round(float(predictions[i] * 100), 2)
            })

        best_idx = top_3_indices[0]
        best_class = TRANSLIT_CLASSES[best_idx]
        best_mapping = TRANSLIT_MAP.get(best_class, {"aksara": best_class, "aturan": ""})

        return {
            "aksara": best_mapping["aksara"],
            "latin": best_class,
            "aturan": best_mapping["aturan"],
            "confidence": round(float(predictions[best_idx] * 100), 2),
            # Prototipe: hanya mengenali 57 kata contoh, bukan transliterasi bebas.
            "prototipe": True,
            "topPredictions": top_predictions
        }

    except Exception as e:
        return {"error": str(e)}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
