import { useCallback, useEffect, useRef, useState } from 'react';
import maskot from '../../assets/maskot.webp';
import { useBahasa } from '../i18n';

const PESAN: [string, string][] = [
  ['Sampurasun! Yuk belajar aksara Sunda bareng aku.', 'Sampurasun! Hayu urang diajar aksara Sunda babarengan.'],
  ['Aksara dasar Sunda ada 32. Hafalkan pelan-pelan ya.', 'Aksara dasar Sunda aya 32. Apalkeun lalaunan nya.'],
  ['Coba foto tulisanmu, nanti kutebak aksaranya.', 'Cobian poto tulisan anjeun, engke ku abdi ditebak aksarana.'],
  ['Mulai dari yang gampang dulu: Ka, Ga, Nga.', 'Mimitian ti nu gampang heula: Ka, Ga, Nga.'],
  ['Tulis yang besar dan jelas, supaya model mudah membacanya.', 'Tulis nu gede jeung écés, ambéh model gampang macana.'],
  ['Bosan menghafal? Main quiz sebentar, seru kok.', 'Bosen ngapalkeun? Maénkeun kuis sakeudeung, pikaresepeun.'],
  ['Hatur nuhun sudah mampir!', 'Hatur nuhun parantos sumping!'],
];
const GLYPH = [
  { g: 'ᮊ', style: { right: '0%', top: '14%' } },
  { g: 'ᮞ', style: { left: '2%', top: '46%' } },
  { g: 'ᮛ', style: { right: '6%', top: '58%' } },
];

/** Maskot di beranda: menyapa, ganti-ganti pesan, dan maju saat disentuh. */
export function Maskot() {
  const { t: tr, bahasa } = useBahasa();
  const [n, setN] = useState(0);
  const [aktif, setAktif] = useState(false);
  const jeda = useRef(0);

  const berikutnya = useCallback(() => {
    const sekarang = Date.now();
    if (sekarang - jeda.current < 1100) return;
    jeda.current = sekarang;
    setN((x) => (x + 1) % PESAN.length);
  }, []);

  // ganti pesan sendiri tiap beberapa detik saat tidak disentuh
  useEffect(() => {
    if (aktif) return;
    const t = setInterval(berikutnya, 6500);
    return () => clearInterval(t);
  }, [aktif, berikutnya]);

  return (
    <div className="group relative h-[26rem] sm:h-[34rem] lg:h-[38rem]">
      <div className="absolute inset-x-0 bottom-0 h-4/5 transition-opacity duration-700 group-hover:opacity-100 opacity-90" style={{ background: 'radial-gradient(ellipse 60% 70% at 50% 100%, rgba(63,224,227,.9), rgba(63,224,227,.25) 55%, transparent 78%)' }} aria-hidden="true" />
      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[85%] h-1.5 rounded-full bg-white shadow-[0_0_50px_20px_rgba(120,245,245,.75)]" aria-hidden="true" />

      {GLYPH.map(({ g, style }, k) => (
        <span
          key={g}
          aria-hidden="true"
          className={`aksara melayang absolute text-4xl sm:text-6xl leading-none transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${aktif ? 'text-white scale-125 opacity-100' : 'text-white/70 scale-100'}`}
          style={{ ...style, animationDelay: `${k * 0.9}s`, textShadow: '0 0 26px rgba(63,224,227,.95)' }}
        >
          {g}
        </span>
      ))}

      {/* area sentuh = badan maskot */}
      <div
        className="absolute bottom-0 left-[60%] sm:left-1/2 -translate-x-1/2 h-[90%] aspect-[760/1013] cursor-pointer"
        onMouseEnter={() => { setAktif(true); berikutnya(); }}
        onMouseLeave={() => setAktif(false)}
        onClick={() => { setAktif(true); berikutnya(); }}
        role="button"
        tabIndex={0}
        aria-label={tr('Maskot. Tekan untuk mendengar pesan lain.', 'Maskot. Pencét pikeun ngadéngé pesen séjén.')}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); berikutnya(); } }}
        onFocus={() => setAktif(true)}
        onBlur={() => setAktif(false)}
      >
        <img
          src={maskot}
          alt={tr('Maskot: perempuan Sunda berkebaya memegang pena dan buku', 'Maskot: awéwé Sunda maké kebaya nyekel pulpén jeung buku')}
          draggable={false}
          className={`h-full w-full object-contain origin-bottom transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${
            aktif
              ? '-translate-y-2 scale-[1.07] drop-shadow-[0_0_46px_rgba(63,224,227,.75)]'
              : 'drop-shadow-[0_0_30px_rgba(63,224,227,.35)]'
          }`}
        />
      </div>

      <p
        key={n}
        aria-live="polite"
        className="gelembung absolute left-0 lg:-left-[16%] top-[3%] sm:top-[6%] w-[9.5rem] sm:w-[12rem] rounded-2xl rounded-br-sm bg-[#0f4a55]/75 backdrop-blur-md border border-kunyit/35 text-white px-3.5 py-2.5 text-[0.8rem] sm:text-sm font-medium shadow-[0_8px_28px_rgba(0,0,0,.35),0_0_18px_rgba(63,224,227,.18)]"
      >
        {PESAN[n][bahasa === 'snd' ? 1 : 0]}
      </p>
    </div>
  );
}
