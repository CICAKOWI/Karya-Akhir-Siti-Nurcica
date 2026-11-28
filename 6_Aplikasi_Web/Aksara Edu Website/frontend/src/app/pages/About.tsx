import { Link } from 'react-router';
import kucing from '../../assets/maskot-kucing.webp';
import { HeaderHalaman } from '../components/Ornamen';
import { MaskotHalaman } from '../components/MaskotHalaman';

const fitur = [
  { judul: 'Klasifikasi', isi: 'Mengenali satu aksara dari gambar dengan model MobileNetV2.' },
  { judul: 'Transliterasi', isi: 'Konversi Latin dan aksara untuk 32 aksara dasar, berbasis aturan.' },
  { judul: 'Quiz dan flashcard', isi: 'Latihan membaca aksara dengan umpan balik langsung.' },
  { judul: 'Audio pelafalan', isi: 'Suara bacaan dari peramban untuk tiap aksara.' },
];

export function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-10 sm:pb-14">
      <HeaderHalaman
        judul="Tentang AksaraEdu Sunda"
        pengantar={
          <>
            Situs belajar untuk mengenali dan membaca Aksara Sunda, dibangun bersama penelitian
          skripsi tentang klasifikasi aksara.
          </>
        }
        maskot={
          <MaskotHalaman
            src={kucing}
            alt="Maskot: kucing berikat kepala batik memegang pena dan buku"
            pesan={[
              'Halo! Aku maskot situs ini. Salam kenal.',
              'Tahukah kamu? Aksara Sunda masuk standar Unicode pada tahun 2008.',
              'Aksara Sunda Kuno bisa dilihat pada Prasasti Kawali.',
              'Aksara Sunda baku diatur dalam Perda Jawa Barat Nomor 5 Tahun 2003.',
            ]}
          />
        }
      />

      <div className="space-y-12">
        <section aria-labelledby="penelitian">
          <h2 id="penelitian" className="font-display font-semibold text-tarum text-2xl">Penelitian</h2>
          <p className="mt-3 text-teks-redup max-w-[65ch]">
            Skripsi ini berjudul <em>Pengembangan Web Edukatif Aksara Sunda Menggunakan Transfer
            Learning dengan Perbandingan EfficientNet-B0 dan MobileNetV2</em>. Dua arsitektur
            dilatih dengan cara yang sama lalu diuji pada citra publik dan pada tulisan tangan
            penulis baru. Model yang lebih ringan, MobileNetV2, dipakai di situs ini.
          </p>
        </section>

        <section aria-labelledby="data" className="border-t border-garis pt-10">
          <h2 id="data" className="font-display font-semibold text-tarum text-2xl">Data</h2>
          <dl className="mt-5 grid sm:grid-cols-3 gap-6">
            <div>
              <dd className="font-display font-bold text-tarum text-4xl">6.079</dd>
              <dt className="text-sm text-teks-redup mt-1">citra untuk 32 aksara Ngalagena</dt>
            </div>
            <div>
              <dd className="font-display font-bold text-tarum text-4xl">5.760</dd>
              <dt className="text-sm text-teks-redup mt-1">citra dari sumber publik</dt>
            </div>
            <div>
              <dd className="font-display font-bold text-tarum text-4xl">319</dd>
              <dt className="text-sm text-teks-redup mt-1">citra tulisan tangan dari 10 siswa</dt>
            </div>
          </dl>
          <p className="mt-5 text-teks-redup max-w-[65ch]">
            Data tulisan tangan dibagi per penulis, jadi penulis pada data uji tidak pernah muncul
            saat pelatihan. Augmentasi hanya dikenakan pada data latih.
          </p>
        </section>

        <section aria-labelledby="fitur" className="border-t border-garis pt-10">
          <h2 id="fitur" className="font-display font-semibold text-tarum text-2xl">Fitur</h2>
          <ul className="mt-4 border-t border-garis">
            {fitur.map((f) => (
              <li key={f.judul} className="grid sm:grid-cols-[13rem_1fr] gap-1 sm:gap-6 py-4 border-b border-garis">
                <span className="font-display font-semibold text-tarum">{f.judul}</span>
                <span className="text-teks-redup">{f.isi}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="batas" className="border-t border-garis pt-10">
          <h2 id="batas" className="font-display font-semibold text-tarum text-2xl">Yang belum tersedia</h2>
          <ul className="mt-4 space-y-2 text-teks-redup max-w-[65ch] list-disc pl-5">
            <li>
              Tanda vokal (rarangkén) seperti panghulu dan panyuku belum dikenali, karena belum ada
              di data latih.
            </li>
            <li>
              Pembacaan kata dari gambar masih prototipe untuk sejumlah kata contoh, belum untuk
              kata bebas.
            </li>
            <li>Audio memakai suara sintetis peramban, bukan rekaman penutur Sunda.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
