Saya sedang mengerjakan skripsi dengan judul:

"Pengembangan Web Edukatif Aksara Sunda Menggunakan Transfer Learning dengan Perbandingan EfficientNet-B0 dan MobileNetV2"

Saya ingin membuat UI/UX website edukatif Aksara Sunda yang modern, responsive, mudah digunakan, dan sesuai dengan proposal penelitian saya.

Tolong buatkan implementasi frontend lengkap menggunakan:

- React.js
- Vite
- Tailwind CSS
- React Router
- Lucide React untuk icon
- Responsive design untuk desktop, tablet, dan mobile

==================================================
A. TUJUAN WEBSITE
==================================================

Website ini bukan hanya untuk klasifikasi aksara, tetapi sebagai web edukatif Aksara Sunda.

Tujuan utama website:

1. Membantu pengguna mengenali Aksara Sunda.
2. Menyediakan fitur klasifikasi citra aksara berbasis AI.
3. Menyediakan fitur transliterasi Aksara Sunda ke huruf Latin.
4. Menyediakan fitur transliterasi huruf Latin ke Aksara Sunda.
5. Menyediakan fitur quiz pembelajaran.
6. Menyediakan fitur flashcard untuk menghafal aksara.
7. Menyediakan fitur audio pelafalan.
8. Menjadi media digitalisasi dan pelestarian Aksara Sunda.

==================================================
B. STYLE UI/UX
==================================================

Gunakan gaya visual modern, clean, edukatif, dan profesional.

Konsep desain:
- Modern educational platform
- Clean interface
- Soft cultural accent
- Responsive layout
- Friendly untuk pelajar dan masyarakat umum
- Tidak terlalu ramai
- Mudah dibaca
- Terlihat akademis tetapi tetap menarik

Palet warna yang disarankan:
- Primary: emerald / teal / green
- Secondary: warm cream / beige
- Accent: gold soft atau amber
- Background: off-white / light cream
- Text: dark slate / neutral dark

Gunakan visual:
- Rounded cards
- Soft shadow
- Smooth hover effect
- Clean spacing
- Large readable typography
- Modern navbar
- Mobile friendly menu
- Hero section yang menarik
- CTA button yang jelas

Gunakan font dari Google Font:
- Poppins atau Inter untuk UI modern
- Jika memungkinkan tambahkan font dekoratif ringan untuk aksen budaya, tetapi jangan berlebihan

==================================================
C. STRUKTUR HALAMAN
==================================================

Buat halaman berikut:

1. Home / Landing Page
2. Klasifikasi Aksara
3. Transliterasi
4. Quiz Aksara
5. Flashcard
6. Audio Pelafalan
7. Tentang Website / About
8. Hasil Evaluasi Model / Model Evaluation
9. Not Found Page

==================================================
D. NAVBAR
==================================================

Buat navbar responsive.

Menu:
- Beranda
- Klasifikasi
- Transliterasi
- Quiz
- Flashcard
- Audio
- Evaluasi Model
- Tentang

Untuk mobile:
- Gunakan hamburger menu
- Menu dropdown full width
- Smooth transition

Logo:
Gunakan nama:
"AksaraEdu Sunda"

Tambahkan icon sederhana seperti book, sparkles, scan, atau leaf.

==================================================
E. HOME / LANDING PAGE
==================================================

Buat landing page dengan section:

1. Hero Section
Judul:
"Belajar dan Kenali Aksara Sunda dengan Teknologi AI"

Subtitle:
"Web edukatif untuk mengenali, mempelajari, dan melestarikan Aksara Sunda melalui klasifikasi citra, transliterasi, quiz, flashcard, dan audio pelafalan."

CTA Button:
- Mulai Belajar
- Coba Klasifikasi

Hero visual:
Buat card mockup yang menampilkan contoh:
- Aksara Sunda
- Hasil prediksi
- Confidence score

2. Feature Section
Tampilkan 6 fitur:
- Klasifikasi Aksara
- Transliterasi
- Quiz Pembelajaran
- Flashcard
- Audio Pelafalan
- Evaluasi Model AI

3. Section Kenapa Website Ini Dibuat
Jelaskan singkat:
- Pelestarian budaya
- Digitalisasi aksara
- Pembelajaran interaktif
- Dukungan AI

4. Section Cara Kerja
Step:
- Upload gambar aksara
- Model AI memproses citra
- Sistem menampilkan hasil prediksi
- Pengguna dapat belajar melalui fitur edukatif

5. Footer

==================================================
F. HALAMAN KLASIFIKASI AKSARA
==================================================

Buat halaman utama untuk upload gambar.

Komponen:
1. Judul halaman:
"Klasifikasi Aksara Sunda"

2. Deskripsi:
"Unggah gambar Aksara Sunda untuk dikenali oleh model AI."

3. Upload area:
- Drag and drop
- Click to upload
- Preview gambar
- Tombol hapus gambar

4. Tombol:
- Prediksi Aksara

5. Loading state:
- Spinner
- Text: "Model sedang memproses gambar..."

6. Result Card:
Tampilkan:
- Hasil prediksi aksara
- Latin
- Confidence score
- Top 3 prediction
- Saran pembelajaran

Contoh dummy:
Prediksi: ᮊ
Latin: Ka
Confidence: 98.4%

Top 3:
- Ka: 98.4%
- Ga: 1.1%
- Na: 0.5%

7. Error State:
Jika belum upload gambar, tampilkan alert lembut.

Catatan:
Untuk sementara gunakan dummy result.
Siapkan fungsi API call ke backend FastAPI:
POST /predict

==================================================
G. HALAMAN TRANSLITERASI
==================================================

Buat dua tab:

1. Aksara Sunda ke Latin
2. Latin ke Aksara Sunda

Komponen:
- Textarea input
- Tombol transliterasi
- Output card
- Tombol copy hasil
- Contoh input
- Reset button

Contoh:
Input Latin:
ka na ca ra ka

Output Aksara:
ᮊ ᮔ ᮎ ᮛ ᮊ

Gunakan mapping dictionary dummy untuk 32 aksara Ngalagena.

Pastikan kode mudah dikembangkan.

==================================================
H. HALAMAN QUIZ AKSARA
==================================================

Buat fitur quiz sederhana.

Komponen:
- Card soal
- Tampilkan aksara Sunda besar
- 4 pilihan jawaban Latin
- Progress bar
- Skor
- Feedback benar/salah
- Tombol next
- Halaman hasil akhir

Contoh:
Aksara: ᮊ
Pilihan:
- Ka
- Ga
- Na
- Ra

Jika benar:
"Tepat! Aksara tersebut dibaca Ka."

Jika salah:
"Belum tepat. Jawaban yang benar adalah Ka."

Gunakan dummy data minimal 10 soal.

==================================================
I. HALAMAN FLASHCARD
==================================================

Buat fitur flashcard untuk belajar aksara.

Komponen:
- Card besar
- Front: aksara Sunda
- Back: latin dan keterangan
- Tombol flip
- Tombol sebelumnya
- Tombol berikutnya
- Progress jumlah kartu
- Grid kecil daftar aksara

Contoh:
Front:
ᮊ

Back:
Ka
Aksara Ngalagena

Tambahkan animasi flip jika memungkinkan.

==================================================
J. HALAMAN AUDIO PELAFALAN
==================================================

Buat halaman audio pelafalan.

Komponen:
- Grid daftar aksara
- Setiap card berisi:
  - Aksara
  - Latin
  - Tombol dengarkan
- Gunakan Web Speech API sementara untuk membaca teks Latin
- Jika browser tidak support, tampilkan fallback message

Contoh:
Card:
ᮊ
Ka
Button: Dengarkan

==================================================
K. HALAMAN EVALUASI MODEL
==================================================

Buat halaman untuk menampilkan hasil evaluasi model sementara/pilot experiment.

Isi:
1. Ringkasan:
"Hasil ini merupakan pilot experiment dan bukan hasil akhir penelitian."

2. Tabel hasil pilot:
MobileNetV2:
- Train Accuracy: 87.7%
- Validation Accuracy: 79.6%
- Train Loss: 0.612
- Validation Loss: 0.875

EfficientNet-B0:
- Train Accuracy: 89.4%
- Validation Accuracy: 80.7%
- Train Loss: 0.588
- Validation Loss: 0.844

3. Card perbandingan model:
- MobileNetV2
- EfficientNet-B0

4. Grafik sederhana menggunakan CSS/HTML atau Recharts:
- Accuracy comparison
- Loss comparison

5. Catatan:
"Model terbaik sementara adalah EfficientNet-B0 berdasarkan validation accuracy dan validation loss pada pilot experiment."

==================================================
L. HALAMAN TENTANG
==================================================

Isi:
- Tentang website
- Tujuan penelitian
- Dataset
- Model yang digunakan
- Fitur utama
- Keterangan bahwa website dikembangkan untuk mendukung pembelajaran dan pelestarian Aksara Sunda

Tampilkan informasi:
- Dataset total rencana: 6400 citra
- 32 kelas Aksara Sunda Ngalagena
- Dataset publik: 3200 citra
- Dataset tulisan tangan: 3200 citra
- Model: EfficientNet-B0 dan MobileNetV2
- Metode: Transfer Learning

==================================================
M. RESPONSIVE DESIGN
==================================================

Pastikan seluruh halaman responsif:

Desktop:
- Navbar horizontal
- Grid 3 kolom
- Hero 2 kolom

Tablet:
- Grid 2 kolom
- Hero stacked jika perlu

Mobile:
- Hamburger menu
- Grid 1 kolom
- Button full width
- Upload area tetap nyaman
- Text tidak terlalu kecil
- Card tidak overflow

Gunakan breakpoint Tailwind:
- sm
- md
- lg
- xl