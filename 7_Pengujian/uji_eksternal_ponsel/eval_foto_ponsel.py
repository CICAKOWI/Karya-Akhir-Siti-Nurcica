# Evaluasi uji eksternal foto ponsel. Struktur folder: FOTO/<kode_penulis>/<kelas>_<n>.jpg  (contoh: P01/ba_1.jpg)
# Foto = 1 karakter per gambar, sudah di-crop. Pakai normalisasi yang SAMA dgn notebook v8 (fungsi normalisasi_citra).
# Jalankan: python eval_foto_ponsel.py FOTO efficientnet_b0_s42.keras mobilenet_v2_s42.keras
import sys, glob, os, numpy as np, pandas as pd, tensorflow as tf
from PIL import Image
# TODO: salin fungsi normalisasi_citra(...) dari notebook v8 ke file ini & sesuaikan ukuran input
from normalisasi import normalisasi_citra
KELAS=['a','ba','ca','da','e','e_taling','eu','fa','ga','ha','i','ja','ka','kha','la','ma','na','nga','nya','o','pa','qa','ra','sa','sya','ta','u','va','wa','xa','ya','za']
root=sys.argv[1]; files=sorted(glob.glob(f'{root}/*/*.*'))
X=np.stack([normalisasi_citra(np.array(Image.open(f).convert('RGB'))) for f in files])
y=np.array([KELAS.index(os.path.basename(f).split('_')[0]) for f in files]); w=[f.split(os.sep)[-2] for f in files]
for m in sys.argv[2:]:
    p=tf.keras.models.load_model(m).predict(X,verbose=0); pr=p.argmax(1)
    top3=np.mean([y[i] in np.argsort(p[i])[-3:] for i in range(len(y))])
    print(m,'n=',len(y),'top1=%.4f top3=%.4f'%((pr==y).mean(),top3))
    print(pd.DataFrame({'w':w,'ok':pr==y}).groupby('w').ok.mean().round(3).to_string())
