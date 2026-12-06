# Karya Akhir: Pengenalan Tulisan Tangan Aksara Sunda Berbasis Penulis Independen dengan EfficientNet-B0 dan MobileNetV2

Siti Nurcica (NIM 2023071069), Program Studi Informatika, Universitas Pembangunan Jaya.
Pembimbing: Dr. Ida Nurhaida, M.T.
Artikel: RESWARA: Jurnal Riset Ilmu Teknik, Vol. 5 No. 1, Januari 2027 (LoA No. 0016/LOA/RESWARA/1036/V5.I1/2027).

Repositori ini berisi kode, hasil eksperimen, model, aplikasi web, dan bahan pengujian penelitian. Struktur folder dan urutan menjalankan kode ada di `README_karya_akhir.md`.

## Ringkasan dataset
- Total 7.402 citra, 32 kelas aksara ngalagena, 46 penulis tulisan tangan.
- 5.933 citra publik dan 1.469 citra tulisan tangan.
- Pembagian tulisan tangan berdasarkan penulis (writer-independent); penulis uji tidak muncul di data latih.

## Lisensi
- **Kode** (notebook, skrip, backend FastAPI, frontend React): lisensi MIT, lihat `LICENSE`.
- **Lisensi MIT tidak berlaku untuk dataset.**

## Ketersediaan data
**Dataset tulisan tangan** dikumpulkan sendiri dari 46 penulis (rentang usia **[11 sampai 20]** tahun, lingkungan **[Cianjur dan sekitar peneliti]**). Sebagian penulis berusia di bawah 18 tahun. Karena itu data mentah tidak dipublikasikan secara terbuka. Dataset tersedia untuk keperluan akademik non-komersial atas permintaan ke penulis korespondensi, dengan perjanjian penggunaan. Identitas penulis dianonimkan dengan kode penulis.

Dataset publik berasal dari Dataset Aksara Sunda oleh Ade Iskandar Zulkarnaen (https://github.com/adeiskandarzulkarnaen/dataset-aksarasunda). Cara pembuatan: citra tulisan tangan digital aksara Sunda (swara, ngalagena, dan ngalagena serapan) berukuran 224×224 piksel berlatar belakang putih. Jumlah pembuat: tidak dinyatakan secara spesifik oleh penyedia pada repositori (repositori dikelola oleh 1 kontributor utama, Ade Iskandar Zulkarnaen, dalam tim peneliti bersama Dede Kurniadi dan Asri Mulyani). Lisensi: Apache License 2.0. Citra publik tidak dapat dipisahkan per penulis, sehingga akurasi pada citra publik bukan hasil pada penulis independen.


**Kode dan model**: tersedia di repositori ini (folder `3_Kode_Notebook`, `5_Model`, `6_Aplikasi_Web`).

## Etika pengumpulan data
- Pengumpulan tulisan tangan dilakukan **[dengan persetujuan lisan penulis dan, untuk penulis di bawah 18 tahun, sepengetahuan serta izin pihak sekolah dan orang tua/wali]**.
- Sebanyak 25 penulis dikumpulkan dengan sepengetahuan SMP IT Manbaul Ghufron; surat pernyataan keaslian dataset ada di `2_Dataset/Surat_Pernyataan_Keaslian_Dataset.pdf`.
- Data hanya digunakan untuk kepentingan akademik, dan identitas penulis dirahasiakan dengan kode penulis.
- Penelitian ini tidak melibatkan data pribadi selain citra tulisan tangan karakter tunggal.

## Batasan penelitian
Hasil berlaku untuk populasi yang diteliti: penulis usia **[11 sampai 20]** tahun dari **[Cianjur dan lingkungan peneliti]**, satu citra per karakter, karakter tunggal. Hasil belum dapat digeneralisasi ke kelompok usia atau wilayah lain, maupun ke tulisan bersambung (kata dan kalimat). Fitur transliterasi pada aplikasi web adalah prototipe demonstrasi (57 kata contoh) dan belum dievaluasi.

## Cara menjalankan
Lihat `README_karya_akhir.md` (urutan notebook dan cara menjalankan aplikasi web).

## Sitasi
Nurcica, S. dan Nurhaida, I. (2027). Pengenalan Tulisan Tangan Aksara Sunda Berbasis Penulis Independen dengan EfficientNet-B0 dan MobileNetV2. RESWARA: Jurnal Riset Ilmu Teknik, 5(1).
