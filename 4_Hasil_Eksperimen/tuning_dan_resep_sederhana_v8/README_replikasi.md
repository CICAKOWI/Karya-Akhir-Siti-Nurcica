# Replikasi eksperimen (v6)

1. Dataset: `dataset_fixed_v5` (7402 citra = 5933 publik + 1469 tulisan tangan, 32 kelas, 46 penulis). Fingerprint SHA-256 daftar (key:md5): `e5492da9b5e2b9927ee452e939a5431b616d634f152a0d473ad4bdaf0de1b4f7`.
2. Pembagian: `manifest_split.csv` (kolom `split`, `grup` = kelompok citra mirip, `fold0..6` = pembagian validasi silang per penulis). Citra publik dibagi per kelompok (dHash <= 4, seed 2026); tulisan tangan per penulis.
3. Pra-pemrosesan: `preprocessing_aksara.py` (identik dengan backend).
4. Konfigurasi dan versi pustaka: `konfigurasi_eksperimen.json`. Hiperparameter fine-tuning dipilih dari validasi v3 dan sama untuk kedua model.
5. Jalankan notebook di Colab (GPU T4), paket `standar`. Tiap percobaan menyimpan `runs/<id>.json` (ringkasan) dan `runs/<id>.npz` (probabilitas per citra uji).
6. Prediksi per citra seluruh percobaan: `prediksi_per_citra.csv`; ringkasan percobaan: `ringkasan_percobaan.csv`.
7. Statistik: selisih berpasangan + bootstrap (n=10000, seed 0), margin ekuivalen 2 poin ditetapkan sebelum melihat hasil.
8. Hasil dapat sedikit berbeda antar-mesin karena nondeterminisme GPU; karena itu dilaporkan rata-rata dan simpangan baku antar seed.
