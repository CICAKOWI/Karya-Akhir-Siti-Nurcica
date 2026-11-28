import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { aksaraSundaData } from '../data/aksara-data';
import latar from '../../assets/latar-maskot.webp';
import { useBahasa } from '../i18n';

const N = aksaraSundaData.length;
const KALIMAT_ID = ['ᮃ AKSARA SUNDA', 'ᮊ NGALAGENA', 'ᮌ 32 AKSARA DASAR', 'ᮍ KENALI · BACA · HAFALKAN', 'ᮎ MOBILENETV2'];
const KALIMAT_SND = ['ᮃ AKSARA SUNDA', 'ᮊ NGALAGENA', 'ᮌ 32 AKSARA DASAR', 'ᮍ KAWANOHAN · BACA · APALKEUN', 'ᮎ MOBILENETV2'];

function Pita({ balik = false }: { balik?: boolean }) {
  const { bahasa } = useBahasa();
  const KALIMAT = bahasa === 'snd' ? KALIMAT_SND : KALIMAT_ID;
  const baris = [...KALIMAT, ...KALIMAT, ...KALIMAT, ...KALIMAT];
  const jalur = useRef<HTMLDivElement>(null);
  const kursorDiAtas = useRef(false);

  // Digerakkan lewat JavaScript (bukan animasi CSS) supaya selalu berjalan,
  // dan melambat halus saat kursor di atas pita.
  useEffect(() => {
    const el = jalur.current;
    if (!el) return;
    let x = 0;
    let v = 1;
    let terakhir = performance.now();
    let id = 0;
    const KECEPATAN = 55; // piksel per detik

    const langkah = (now: number) => {
      const dt = Math.min(0.05, (now - terakhir) / 1000);
      terakhir = now;
      const target = kursorDiAtas.current ? 0 : 1;
      v += (target - v) * Math.min(1, dt * 5);
      const setengah = el.scrollWidth / 2;
      if (setengah > 0) {
        x += (balik ? 1 : -1) * KECEPATAN * v * dt;
        if (x <= -setengah) x += setengah;
        if (x > 0) x -= setengah;
        el.style.transform = `translate3d(${x}px,0,0)`;
      }
      id = requestAnimationFrame(langkah);
    };
    id = requestAnimationFrame(langkah);
    return () => cancelAnimationFrame(id);
  }, [balik]);

  return (
    <div
      className="overflow-hidden bg-[#134650] border-y border-white/10 py-3"
      aria-hidden="true"
      onMouseEnter={() => { kursorDiAtas.current = true; }}
      onMouseLeave={() => { kursorDiAtas.current = false; }}
    >
      <div ref={jalur} className="flex w-max will-change-transform">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0">
            {baris.map((t, i) => (
              <span key={`${k}-${i}`} className="px-8 text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap text-white/90">
                <span className="aksara text-kunyit mr-2">{t[0]}</span>
                {t.slice(2)}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Slideshow() {
  const { t: tr, bahasa } = useBahasa();
  const [i, setI] = useState(1);
  const [tahan, setTahan] = useState(false);
  const [sempit, setSempit] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)');
    const f = () => setSempit(mq.matches);
    f();
    mq.addEventListener('change', f);
    return () => mq.removeEventListener('change', f);
  }, []);

  useEffect(() => {
    if (tahan || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % N), 3200);
    return () => clearInterval(t);
  }, [tahan]);

  const geser = (d: number) => setI((n) => (n + d + N) % N);
  const jarak = sempit ? 118 : 215;
  const dipilih = aksaraSundaData[i];

  return (
    <>
      <Pita />

      {/* Karusel aksara */}
      <section
        className="relative overflow-hidden"
        aria-roledescription="carousel"
        aria-label={tr('Daftar aksara', 'Daptar aksara')}
        onMouseEnter={() => setTahan(true)}
        onMouseLeave={() => setTahan(false)}
        onFocusCapture={() => setTahan(true)}
        onBlurCapture={() => setTahan(false)}
      >
        <img
          src={latar}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-[50%_18%] opacity-[0.22] blur-[1.5px] scale-105 pointer-events-none select-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b1822] via-transparent to-[#0b1822] pointer-events-none" aria-hidden="true" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <h2 className="text-center font-display text-3xl sm:text-5xl font-semibold text-white tracking-wide">{tr('Aksara untuk dipelajari', 'Aksara pikeun diajar')}</h2>

          <div className="relative mt-10 h-[22rem] sm:h-[26rem]" style={{ perspective: "1100px" }}>
            {aksaraSundaData.map((a, n) => {
              let off = n - i;
              if (off > N / 2) off -= N;
              if (off < -N / 2) off += N;
              const tampil = Math.abs(off) <= 2;
              const tengah = off === 0;
              return (
                <button
                  key={a.latin}
                  onClick={() => setI(n)}
                  aria-label={`${tr('Aksara', 'Aksara')} ${a.latin}`}
                  aria-current={tengah}
                  tabIndex={tampil ? 0 : -1}
                  className="group absolute left-1/2 top-1/2 cursor-pointer outline-offset-4 transition-[transform,opacity] duration-700 ease-[cubic-bezier(.2,.9,.2,1)] motion-reduce:transition-none"
                  style={{
                    width: sempit ? '9.5rem' : '12.5rem',
                    height: sempit ? '12.5rem' : '16.5rem',
                    transform: `translate(calc(-50% + ${off * jarak}px), -50%) rotateY(${-off * 9}deg) scale(${tengah ? 1.22 : 1 - Math.abs(off) * 0.08})`,
                    opacity: tampil ? (tengah ? 1 : 0.88 - Math.abs(off) * 0.15) : 0,
                    pointerEvents: tampil ? 'auto' : 'none',
                    zIndex: 10 - Math.abs(off),
                  }}
                >
                  <span
                    className={`relative block w-full h-full rounded-2xl overflow-hidden text-left border transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-3 group-hover:scale-[1.04] group-hover:border-white/70 group-hover:shadow-[0_0_38px_rgba(63,224,227,.75)] group-hover:brightness-110 group-active:scale-95 ${
                      tengah ? 'border-white/60 shadow-[0_0_34px_rgba(63,224,227,.45)] kartu-pop' : 'border-white/20 shadow-[0_18px_40px_rgba(0,0,0,.45)]'
                    }`}
                    style={{ background: 'linear-gradient(160deg, #54d6d9 0%, #2aa3ad 55%, #1b7a86 100%)' }}
                  >
                    {/* kilau yang lewat saat kursor di atas kartu */}
                    <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/30 blur-md -translate-x-full opacity-0 group-hover:opacity-100 group-hover:translate-x-[460%] transition-all duration-1000 ease-out" aria-hidden="true" />
                    <span
                      className="aksara absolute inset-x-0 top-0 bottom-12 grid place-items-center leading-none text-[#06303a] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110"
                      style={{ fontSize: sempit ? '4.6rem' : '6.4rem' }}
                      aria-hidden="true"
                    >
                      {a.aksara}
                    </span>
                    <span className="absolute inset-x-0 bottom-0 bg-[#0b2f38]/55 backdrop-blur-sm text-center text-white py-2.5 px-2">
                      <span className="block font-semibold">{a.latin}</span>
                      {tengah && <span className="block text-xs text-white/75">{tr('aksara', 'aksara')} {a.category.toLowerCase()}</span>}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex justify-center gap-3 mt-2">
            <button onClick={() => geser(-1)} aria-label={tr('Aksara sebelumnya', 'Aksara samemehna')} className="p-2.5 rounded-full border border-white/30 hover:bg-white/10">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={() => geser(1)} aria-label={tr('Aksara berikutnya', 'Aksara satuluyna')} className="p-2.5 rounded-full border border-white/30 hover:bg-white/10">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      <Pita balik />

      {/* Aksara terpilih */}
      <section className="relative overflow-hidden" aria-labelledby="terpilih">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 grid lg:grid-cols-[1fr_1.2fr_1fr] gap-10 items-center">
          <div className="order-1">
            <h2 id="terpilih" className="font-display font-bold text-white text-4xl sm:text-5xl leading-[1.02] uppercase tracking-wide">
              {tr('Aksara', 'Aksara')}
              <br />
              {tr('terpilih', 'pilihan')}
            </h2>
            <div className="mt-6 h-px w-40 bg-gradient-to-r from-kunyit to-transparent" />
            <p className="mt-6 text-white/85 max-w-[36ch] leading-relaxed">
              <strong className="text-kunyit">{dipilih.latin}</strong>{' '}
              {bahasa === 'snd' ? (
                <>kaasup kana 32 aksara dasar Sunda (Ngalagena). Aksara ieu nangtung nyalira minangka hiji engang, tur dibaca <em>{dipilih.latin.toLowerCase()}</em>. Poto tulisan anjeun pikeun ningali naha model mikawanohna, tuluy apalkeun maké kartu hapalan.</>
              ) : (
                <>termasuk 32 aksara dasar Sunda (Ngalagena). Aksara ini berdiri sendiri sebagai satu suku kata, dan dibaca <em>{dipilih.latin.toLowerCase()}</em>. Foto tulisanmu untuk melihat apakah model mengenalinya, lalu hafalkan lewat flashcard.</>
              )}
            </p>
            <Link to="/flashcard" className="mt-6 inline-flex items-center gap-3 text-white font-medium group">
              <span className="h-px w-12 bg-white/70 group-hover:w-20 transition-all" />
              {tr('Latih aksara ini', 'Latih aksara ieu')}
            </Link>
          </div>

          <div className="order-3 lg:order-2 relative grid place-items-center min-h-[22rem]">
            <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-kunyit/20 blur-3xl napas" aria-hidden="true" />
            <div className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-kunyit/30" aria-hidden="true" />
            <div className="absolute w-80 h-80 sm:w-[26rem] sm:h-[26rem] rounded-full border border-dashed border-white/15" aria-hidden="true" />
            <div className="relative flex flex-col items-center justify-center w-64 h-64 sm:w-80 sm:h-80">
              <div
                key={dipilih.latin}
                className="aksara melayang flex items-center justify-center h-[7rem] sm:h-[9rem] text-[6.5rem] sm:text-[8.5rem] leading-none text-kunyit"
                style={{ textShadow: '0 0 28px rgba(63,224,227,.55), 0 0 60px rgba(63,224,227,.28)' }}
                aria-hidden="true"
              >
                {dipilih.aksara}
              </div>
              <p className="mt-3 font-display font-bold text-2xl sm:text-3xl text-white uppercase tracking-widest">{dipilih.latin}</p>
            </div>
          </div>

          <ul className="order-2 lg:order-3 space-y-10 text-white">
            {[
              [tr('Bacaan', 'Bacaan'), tr(`Dibaca “${dipilih.latin.toLowerCase()}”. Dengarkan lafalnya di halaman Audio.`, `Dibaca “${dipilih.latin.toLowerCase()}”. Dengekeun lafalna di kaca Audio.`)],
              [tr('Jenis', 'Jenis'), tr('Aksara Ngalagena, yaitu aksara dasar yang berdiri sendiri.', 'Aksara Ngalagena, nyaéta aksara dasar nu nangtung nyalira.')],
              [tr('Urutan', 'Urutan'), tr(`Nomor ${i + 1} dari ${N} pada daftar di situs ini.`, `Nomer ${i + 1} tina ${N} dina daptar di situs ieu.`)],
            ].map(([j, t]) => (
              <li key={j} className="flex items-start gap-4">
                <span className="mt-3 h-px w-10 sm:w-14 bg-white/70 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-display font-semibold text-xl">{j}</p>
                  <p className="text-sm text-white/75 mt-1 max-w-[28ch]">{t}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
