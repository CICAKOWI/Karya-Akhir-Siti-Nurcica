import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCw } from 'lucide-react';
import { aksaraSundaData } from '../data/aksara-data';
import kucing from '../../assets/maskot-kucing.webp';
import { HeaderHalaman } from '../components/Ornamen';
import { MaskotHalaman } from '../components/MaskotHalaman';
import { useBahasa } from '../i18n';

export function Flashcard() {
  const { t: tr } = useBahasa();
  const [kartu, setKartu] = useState(0);
  const [terbalik, setTerbalik] = useState(false);
  const total = aksaraSundaData.length;

  const sebelumnya = useCallback(() => {
    setTerbalik(false);
    setKartu((k) => (k > 0 ? k - 1 : total - 1));
  }, [total]);

  const berikutnya = useCallback(() => {
    setTerbalik(false);
    setKartu((k) => (k < total - 1 ? k + 1 : 0));
  }, [total]);

  // navigasi papan ketik: panah kiri/kanan untuk pindah, spasi untuk membalik
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'BUTTON' && e.key === ' ') return; // biarkan tombol bekerja normal
      if (e.key === 'ArrowLeft') sebelumnya();
      else if (e.key === 'ArrowRight') berikutnya();
      else if (e.key === ' ') {
        e.preventDefault();
        setTerbalik((t) => !t);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sebelumnya, berikutnya]);

  const data = aksaraSundaData[kartu];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-10 sm:pb-14">
      <HeaderHalaman
        judul={tr('Flashcard', 'Kartu hapalan')}
        pengantar={
          <>
            {tr(
              'Tebak bacaan aksara sebelum membalik kartu. Pakai panah kiri dan kanan untuk pindah kartu, dan spasi untuk membalik.',
              'Tebak bacaan aksara samemeh ngabalikkeun kartu. Paké panah kénca jeung katuhu pikeun pindah kartu, jeung spasi pikeun ngabalikkeun.',
            )}
          </>
        }
        maskot={
          <MaskotHalaman
            src={kucing}
            alt={tr('Maskot: kucing berikat kepala batik memegang pena dan buku', 'Maskot: ucing maké iket batik nyekel pulpén jeung buku')}
            pesan={
              terbalik
                ? tr(`Itu dibaca "${data.latin}". Sudah benar tebakanmu?`, `Éta dibaca "${data.latin}". Geus bener tebakan anjeun?`)
                : [tr('Tebak dulu bacaannya sebelum membalik kartu.', 'Tebak heula bacaanana samemeh ngabalikkeun kartu.'), tr('Pakai ← → dan spasi biar lebih cepat, meong!', 'Paké ← → jeung spasi ambéh leuwih gancang, ngeong!'), tr('Ulangi kartu yang sering salah ya.', 'Ulangan kartu nu sok salah nya.')]
            }
          />
        }
      />

      <div className="grid lg:grid-cols-[minmax(0,1fr)_20rem] gap-8 items-start">
        <div>
          <p className="text-sm text-teks-redup mb-2" aria-live="polite">
            {tr('Kartu', 'Kartu')} {kartu + 1} {tr('dari', 'tina')} {total}
          </p>

          <button
            onClick={() => setTerbalik((t) => !t)}
            className="block w-full h-64 sm:h-[16.5rem] text-left"
            style={{ perspective: '1200px' }}
            aria-label={terbalik ? tr(`Bacaan: ${data.latin}. Balik ke aksara.`, `Bacaan: ${data.latin}. Balikkeun ka aksara.`) : tr('Balik kartu untuk melihat bacaan', 'Balikkeun kartu pikeun ningali bacaan')}
          >
            <span
              className="relative block w-full h-full"
              style={{
                transformStyle: 'preserve-3d',
                transition: 'transform 0.5s',
                transform: terbalik ? 'rotateY(180deg)' : 'rotateY(0deg)',
              }}
            >
              <span
                className="absolute inset-0 grid place-items-center rounded-xl bg-putih border-2 border-tarum"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <span className="aksara text-tarum leading-none text-[7rem] sm:text-[8.5rem]">{data.aksara}</span>
                <span className="absolute bottom-4 inline-flex items-center gap-2 text-sm text-teks-redup">
                  <RotateCw className="w-4 h-4" aria-hidden="true" />
                  {tr('Klik untuk membalik', 'Klik pikeun ngabalikkeun')}
                </span>
              </span>
              <span
                className="absolute inset-0 grid place-items-center rounded-xl bg-kaca border border-kunyit/30 text-white"
                style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
              >
                <span className="text-center">
                  <span className="block font-display font-bold text-7xl text-kunyit">{data.latin}</span>
                  <span className="block mt-3 text-white/75">{tr('Aksara', 'Aksara')} {data.category}</span>
                </span>
              </span>
            </span>
          </button>

          <div className="mt-4 flex items-center gap-3">
            <button onClick={sebelumnya} className="tombol tombol-garis">
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              {tr('Sebelumnya', 'Samemehna')}
            </button>
            <button onClick={() => setTerbalik((t) => !t)} className="tombol tombol-tinta">
              {tr('Balik kartu', 'Balikkeun kartu')}
            </button>
            <button onClick={berikutnya} className="tombol tombol-garis">
              {tr('Berikutnya', 'Satuluyna')}
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <aside aria-label={tr('Semua kartu', 'Sadaya kartu')}>
          <h2 className="font-display font-semibold text-tarum text-lg mb-3">{tr('Semua aksara', 'Sadaya aksara')}</h2>
          <div className="grid grid-cols-8 gap-1.5">
            {aksaraSundaData.map((item, i) => (
              <button
                key={item.latin}
                onClick={() => {
                  setTerbalik(false);
                  setKartu(i);
                }}
                aria-label={`${tr('Kartu', 'Kartu')} ${i + 1}`}
                aria-current={i === kartu}
                className={`aksara aspect-square grid place-items-center rounded text-lg transition-colors ${
                  i === kartu ? 'bg-kaca border border-kunyit text-kunyit' : 'bg-putih border border-garis text-tarum hover:border-tarum'
                }`}
              >
                {item.aksara}
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm text-teks-redup">
            {tr(
              'Belajar lima sampai sepuluh aksara per hari lebih awet daripada menghafal semuanya sekaligus. Ulangi kartu yang sering salah.',
              'Diajar lima nepi ka sapuluh aksara sapoé leuwih awét tibatan ngapalkeun sadayana sakaligus. Ulangan kartu nu sok salah.',
            )}
          </p>
        </aside>
      </div>
    </div>
  );
}
