import { Link } from 'react-router';
import kucing from '../../assets/maskot-kucing.webp';
import { MaskotHalaman } from '../components/MaskotHalaman';
import { useBahasa } from '../i18n';

export function NotFound() {
  const { t } = useBahasa();
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <p className="aksara text-tarum/25 text-6xl sm:text-7xl" aria-hidden="true">
        ᮊ ᮔ ᮎ ᮛ ᮊ
      </p>
      <div className="mt-6 flex items-end justify-between gap-6">
        <div>
          <h1 className="judul-halaman">{t('Halaman tidak ditemukan', 'Kaca teu kapanggih')}</h1>
          <p className="pengantar mt-3">
            {t(
              'Alamat yang kamu buka tidak ada atau sudah dipindahkan. Kembali ke beranda, atau langsung pilih salah satu fitur.',
              'Alamat nu anjeun buka teu aya atawa geus dipindahkeun. Balik ka beranda, atawa langsung pilih salah sahiji fitur.',
            )}
          </p>
        </div>
        <MaskotHalaman
          src={kucing}
          alt={t('Maskot: kucing berikat kepala batik memegang pena dan buku', 'Maskot: ucing maké iket batik nyekel pulpén jeung buku')}
          pesan={[t('Meong, kita nyasar!', 'Ngeong, urang nyasab!'), t('Tenang, beranda tidak jauh dari sini.', 'Tenang, beranda teu jauh ti dieu.')]}
        />
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/" className="tombol tombol-utama">{t('Kembali ke beranda', 'Balik ka beranda')}</Link>
        <Link to="/klasifikasi" className="tombol tombol-garis">{t('Coba klasifikasi', 'Cobian klasifikasi')}</Link>
      </div>
      <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        {[
          ['/transliterasi', 'Transliterasi'],
          ['/quiz', t('Quiz', 'Kuis')],
          ['/flashcard', t('Flashcard', 'Kartu hapalan')],
          ['/audio', 'Audio'],
        ].map(([path, label]) => (
          <li key={path}>
            <Link to={path} className="text-tarum underline decoration-kunyit decoration-2 underline-offset-2">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
