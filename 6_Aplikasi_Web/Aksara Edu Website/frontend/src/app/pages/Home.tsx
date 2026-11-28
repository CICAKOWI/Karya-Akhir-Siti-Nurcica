import { Link } from 'react-router';
import { Slideshow } from '../components/Slideshow';
import { Maskot } from '../components/Maskot';
import { useBahasa } from '../i18n';

const fitur = [
  {
    path: '/klasifikasi',
    judul: ['Klasifikasi', 'Klasifikasi'],
    isi: ['Unggah foto satu aksara, dan model mengenalinya beserta tingkat keyakinannya.', 'Unggah poto hiji aksara, tuluy model mikawanohna jeung tingkat kayakinanana.'],
  },
  {
    path: '/transliterasi',
    judul: ['Transliterasi', 'Transliterasi'],
    isi: ['Ubah teks Latin menjadi aksara Sunda dan sebaliknya, untuk aksara dasar.', 'Robah téks Latin jadi aksara Sunda jeung sabalikna, pikeun aksara dasar.'],
  },
  {
    path: '/quiz',
    judul: ['Quiz', 'Kuis'],
    isi: ['Sepuluh soal membaca aksara, dengan jawaban yang langsung dijelaskan.', 'Sapuluh soal maca aksara, jawabanana langsung dijelaskeun.'],
  },
  {
    path: '/flashcard',
    judul: ['Flashcard', 'Kartu hapalan'],
    isi: ['Hafalkan 32 aksara satu per satu. Balik kartu untuk melihat bacaannya.', 'Apalkeun 32 aksara hiji-hiji. Balikkeun kartu pikeun ningali bacana.'],
  },
  {
    path: '/audio',
    judul: ['Audio pelafalan', 'Audio lafal'],
    isi: ['Dengarkan cara mengucapkan tiap aksara.', 'Ngadéngékeun cara ngucapkeun unggal aksara.'],
  },
];

const langkah = [
  { judul: ['Unggah gambar', 'Unggah gambar'], isi: ['Pilih foto atau pindaian satu aksara. Latar gelap atau terang sama-sama bisa.', 'Pilih poto atawa hasil scan hiji aksara. Latar poék atawa caang sarua bisa.'] },
  { judul: ['Gambar dirapikan', 'Gambar dirapikeun'], isi: ['Warna disamakan, sisa kosong dipotong, dan ukuran diseragamkan, sama seperti saat model dilatih.', 'Warna disarua-keun, sésa kosong dipotong, jeung ukuranna diseragamkeun, sarua jeung nalika model dilatih.'] },
  { judul: ['Model menebak', 'Model nebak'], isi: ['MobileNetV2 memberi tiga tebakan teratas beserta persentasenya.', 'MobileNetV2 méré tilu tebakan pangluhurna jeung perséntasena.'] },
  { judul: ['Lanjut berlatih', 'Teraskeun latihan'], isi: ['Pakai flashcard atau quiz untuk aksara yang masih sering tertukar.', 'Paké kartu hapalan atawa kuis pikeun aksara nu masih sok pahili.'] },
];

export function Home() {
  const { t, bahasa } = useBahasa();
  const k = bahasa === 'snd' ? 1 : 0;
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10" style={{ background: 'linear-gradient(180deg, #14434e 0%, #0e2a36 50%, #0b1822 100%)' }}>
        <div className="aksara absolute inset-x-0 top-6 text-center text-[9rem] sm:text-[15rem] leading-none text-white/[0.04] select-none pointer-events-none whitespace-nowrap" aria-hidden="true">
          ᮊᮌᮍᮎᮏᮑ
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-[1.1fr_0.9fr] gap-4 lg:gap-8 items-end">
          <div className="text-center lg:text-left pt-14 sm:pt-20 lg:pb-28">
            <p className="text-sm sm:text-base text-white/80">{t('Belajar membaca aksara Sunda', 'Diajar maca aksara Sunda')}</p>
            <h1 className="mt-5 font-display font-bold text-white uppercase tracking-wide leading-[0.98] text-[clamp(2.4rem,9vw,4.2rem)] lg:text-[clamp(2.6rem,4.6vw,4.2rem)]">
              {t('Kenali aksara', 'Kenalkeun aksara')}
              <br />
              {t('dari tulisanmu', 'tina tulisan anjeun')}
            </h1>
            <p className="mt-6 text-white/85 max-w-[52ch] mx-auto lg:mx-0">
              {t(
                'Foto satu aksara yang kamu tulis, lihat apa yang dibaca model, lalu latih ingatanmu dengan flashcard dan quiz.',
                'Poto hiji aksara nu anjeun tulis, tingali naon nu dibaca ku model, tuluy latih émutan anjeun maké kartu hapalan jeung kuis.',
              )}
            </p>
            <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-3">
              <Link to="/klasifikasi" className="tombol tombol-tinta">{t('Coba klasifikasi', 'Cobian klasifikasi')}</Link>
              <Link to="/flashcard" className="tombol tombol-garis">{t('Mulai dari flashcard', 'Mimitian ti kartu hapalan')}</Link>
            </div>
          </div>

          <Maskot />
        </div>
      </section>

      <Slideshow />

      {/* Fitur */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="grid lg:grid-cols-[1fr_1.6fr] gap-8 lg:gap-14">
          <div>
            <h2 className="font-display font-bold text-tarum text-3xl">{t('Yang bisa kamu lakukan', 'Anu tiasa anjeun lakukeun')}</h2>
            <p className="mt-3 text-teks-redup max-w-[40ch]">
              {t('Satu situs untuk mengenali, menerjemahkan, dan menghafal aksara dasar Sunda.', 'Hiji situs pikeun mikawanoh, narjamahkeun, jeung ngapalkeun aksara dasar Sunda.')}
            </p>
          </div>

          <ul className="border-t border-garis">
            {fitur.map((f) => (
              <li key={f.path} className="border-b border-garis">
                <Link
                  to={f.path}
                  className="group grid sm:grid-cols-[11rem_1fr] gap-1 sm:gap-6 py-5 hover:bg-kertas-dalam -mx-3 px-3 rounded-md transition-colors"
                >
                  <span className="font-display font-semibold text-lg text-tarum group-hover:underline decoration-kunyit decoration-2 underline-offset-4">
                    {f.judul[k]}
                  </span>
                  <span className="text-teks-redup">{f.isi[k]}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Cara kerja */}
      <section className="bg-kertas-dalam border-y border-garis">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <h2 className="font-display font-bold text-tarum text-3xl">{t('Cara kerja klasifikasi', 'Cara gawé klasifikasi')}</h2>
          <ol className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
            {langkah.map((l, i) => (
              <li key={l.judul[0]} className="border-t-2 border-tarum pt-4">
                <span className="font-display font-bold text-kunyit-tua text-xl">{i + 1}</span>
                <h3 className="mt-1 font-display font-semibold text-tarum text-lg">{l.judul[k]}</h3>
                <p className="mt-1.5 text-sm text-teks-redup">{l.isi[k]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Tentang penelitian */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="panel p-6 sm:p-8 grid lg:grid-cols-[1.3fr_1fr] gap-8 items-center">
          <div>
            <h2 className="font-display font-bold text-tarum text-2xl">{t('Dibuat untuk penelitian, diuji pada tulisan tangan nyata', 'Dijieun pikeun panalungtikan, diuji dina tulisan leungeun nyata')}</h2>
            <p className="mt-3 text-teks-redup max-w-[60ch]">
              {t(
                'Model dilatih dari citra publik dan tulisan tangan siswa, lalu diuji pada penulis yang tidak pernah muncul di data latih.',
                'Model dilatih tina citra umum jeung tulisan leungeun siswa, tuluy diuji ka panulis nu henteu kungsi mecenghul dina data latihan.',
              )}
            </p>
            <Link to="/klasifikasi" className="tombol tombol-tinta mt-5">
              {t('Coba klasifikasi', 'Cobian klasifikasi')}
            </Link>
          </div>
          <dl className="grid grid-cols-2 gap-6">
            <div>
              <dd className="font-display font-bold text-tarum text-4xl">32</dd>
              <dt className="text-sm text-teks-redup mt-1">{t('aksara Ngalagena dikenali', 'aksara Ngalagena kakenal')}</dt>
            </div>
            <div>
              <dd className="font-display font-bold text-tarum text-4xl">10</dd>
              <dt className="text-sm text-teks-redup mt-1">{t('penulis tulisan tangan', 'panulis tulisan leungeun')}</dt>
            </div>
          </dl>
        </div>
      </section>
    </div>
  );
}
