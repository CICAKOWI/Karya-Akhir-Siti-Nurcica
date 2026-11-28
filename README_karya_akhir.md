# Karya Akhir - Siti Nurcica (2023071069)
Pengenalan Tulisan Tangan Aksara Sunda Berbasis Penulis Independen dengan EfficientNet-B0 dan MobileNetV2
(RESWARA: Jurnal Riset Ilmu Teknik, LoA dikeluarkan 11 Nov 2026)

## 1_Naskah_Jurnal
- Naskah RESWARA versi revisi reviewer (10.11.2026) dan LoA.

## 2_Dataset  (dataset final: 7.402 citra = 5.933 publik + 1.469 tulisan tangan, 32 kelas, 46 penulis)
- dataset_fixed_v5_train.zip + dataset_fixed_v5_val_test_dll.zip : dataset yang dipakai eksperimen akhir
- distribusi_dataset_v5.csv : jumlah citra per kelas dan subset
- dataset_25_penulis_baru_per_karakter.zip : citra 25 penulis tahap perluasan (sudah dipotong per karakter)

## 3_Kode_Notebook  (urutan jalan)
1. klasifikasi_aksara_sunda_v7_0_siapkan_dataset.ipynb : menyiapkan dataset
2. klasifikasi_aksara_sunda_v8_1_tahapA_utama.ipynb : pelatihan utama, 3 seed
3. kaggle_..._v8_2_tahapB_ablasi.ipynb (+ v8_2b seed 43/44, + versi SUDAH_DIJALANKAN) : studi ablasi
4. kaggle_..._v8_3_tahapC_cv_penulis.ipynb dan v8_3b : validasi silang 6 lipatan per penulis
5. kaggle_..._v8_4_tuning_adil.ipynb : tuning adil + resep sederhana
- preprocessing_aksara.py : pra-pemrosesan (identik dengan backend web)

## 4_Hasil_Eksperimen
- tuning_dan_resep_sederhana_v8 : tuning, resep sederhana, manifest split, prediksi per citra, cek citra mirip (dHash)
- ablasi_v8 : studi ablasi komponen
- gambar_di_naskah : 7 gambar yang tertanam di naskah (diambil dari file docx)
- visualisasi_v8_seed42 : confusion matrix dan akurasi per kelas (seed 42, 46 penulis), dibuat ulang dari prediksi_per_citra.csv; akurasinya cocok dengan paper (99,37/99,53 publik; 96,14/96,39 tulisan tangan)

## 5_Model
- efficientnet_b0_s42.keras, mobilenet_v2_s42.keras : model dataset 46 penulis (v8, seed 42)

## 6_Aplikasi_Web
- Aksara Edu Website (backend FastAPI + frontend React/Vite). Jalankan dengan start.bat.
  Jalankan "npm install" di folder frontend dulu (node_modules tidak disalin).

## 7_Pengujian
- black_box : bahan uji black box aplikasi web
- robustness_kalibrasi : hasil uji ketahanan dan kalibrasi (seed 42)
- uji_eksternal_ponsel : lembar tulis, skrip potong/evaluasi, scan 8 penulis baru (U01-U08)

## Catatan penting (belum lengkap / perlu dicek)
- Model di aplikasi web (mobilenet_v2_aksara_sunda_final.keras) identik dengan MobileNetV2 seed 44 dari tahap v6
  (dataset 21 penulis, 6.431 citra), BUKAN dari dataset 46 penulis di naskah.
- Folder hasil Tahap A (hasil utama 3 seed) dan Tahap C (validasi silang) untuk dataset 46 penulis tidak ditemukan
  di komputer ini (kemungkinan masih di output Kaggle). Hanya notebook-nya yang ada.
- Hasil uji eksternal 8 penulis (tabel/CSV) belum ada di folder ini; yang ada skrip dan scan aslinya.
- Hasil lama tahap v6 (21 penulis) ada di folder hasil_v6 di luar "karya akhir".
