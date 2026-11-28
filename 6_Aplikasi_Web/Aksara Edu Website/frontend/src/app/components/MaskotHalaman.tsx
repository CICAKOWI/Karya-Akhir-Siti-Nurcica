import { useCallback, useEffect, useRef, useState } from 'react';

type Props = {
  src: string;
  alt: string;
  /** satu kalimat tetap, atau beberapa kalimat yang bergantian */
  pesan: string | string[];
  /** 'penuh' = seluruh badan; 'potong' = setengah badan dengan tepi memudar */
  mode?: 'penuh' | 'potong';
  /** untuk gambar berlatar hitam */
  campur?: boolean;
  /** kelas ukuran wadah */
  ukuran?: string;
};

const pudarLembut = 'radial-gradient(ellipse 62% 70% at 55% 38%, #000 45%, transparent 100%)';
const pudar: React.CSSProperties = {
  WebkitMaskImage:
    'linear-gradient(to bottom,transparent,#000 10%,#000 62%,transparent), linear-gradient(to right,transparent,#000 22%,#000 78%,transparent)',
  maskImage:
    'linear-gradient(to bottom,transparent,#000 10%,#000 62%,transparent), linear-gradient(to right,transparent,#000 22%,#000 78%,transparent)',
  WebkitMaskComposite: 'source-in',
  maskComposite: 'intersect',
};

/** Untuk gambar dengan cahaya bawaan: gelapkan sedikit dan pudarkan tepinya supaya tidak menyilaukan. */
const redam: React.CSSProperties = {
  filter: 'brightness(.78) saturate(.8) contrast(1.08)',
  opacity: 0.9,
  WebkitMaskImage:
    'linear-gradient(to bottom,transparent,#000 10%,#000 62%,transparent), linear-gradient(to right,transparent,#000 22%,#000 78%,transparent), ' + pudarLembut,
  maskImage:
    'linear-gradient(to bottom,transparent,#000 10%,#000 62%,transparent), linear-gradient(to right,transparent,#000 22%,#000 78%,transparent), ' + pudarLembut,
};

/** Maskot halaman: melayang pelan, maju saat disentuh, dan pesannya bergantian. */
export function MaskotHalaman({ src, alt, pesan, mode = 'penuh', campur = false, ukuran = 'w-[11rem] lg:w-[13.5rem] h-[10.5rem] lg:h-[12rem]' }: Props) {
  const daftar = Array.isArray(pesan) ? pesan : [pesan];
  const [n, setN] = useState(0);
  const [aktif, setAktif] = useState(false);
  const badan = useRef<HTMLDivElement>(null);
  const sentuh = useRef(false);
  const jeda = useRef(0);

  const berikutnya = useCallback(() => {
    if (daftar.length < 2) return;
    const sekarang = Date.now();
    if (sekarang - jeda.current < 1100) return;
    jeda.current = sekarang;
    setN((x) => (x + 1) % daftar.length);
  }, [daftar.length]);

  // pesan baru dari halaman: tampilkan dari awal
  const kunciPesan = daftar.join('|');
  useEffect(() => setN(0), [kunciPesan]);

  useEffect(() => {
    if (aktif || daftar.length < 2) return;
    const t = setInterval(berikutnya, 6500);
    return () => clearInterval(t);
  }, [aktif, berikutnya, daftar.length]);

  // gerak melayang + maju saat disentuh, lewat JavaScript supaya selalu jalan
  useEffect(() => {
    const el = badan.current;
    if (!el) return;
    let h = 0;
    let id = 0;
    let terakhir = performance.now();
    const langkah = (now: number) => {
      const dt = Math.min(0.05, (now - terakhir) / 1000);
      terakhir = now;
      h += ((sentuh.current ? 1 : 0) - h) * Math.min(1, dt * 6);
      const naik = Math.sin(now / 900) * 5;
      el.style.transform = `translateY(${(naik - 12 * h).toFixed(2)}px) scale(${(1 + 0.08 * h).toFixed(3)})`;
      id = requestAnimationFrame(langkah);
    };
    id = requestAnimationFrame(langkah);
    return () => cancelAnimationFrame(id);
  }, []);

  const potong = mode === 'potong';

  return (
    <div className={`relative hidden md:block shrink-0 ${ukuran}`}>
      {!potong && <div className="absolute -inset-4 rounded-full bg-kunyit/10 blur-2xl" aria-hidden="true" />}
      <div
        className={`absolute inset-0 cursor-pointer ${campur ? 'mix-blend-screen' : ''}`}
        style={potong ? pudar : undefined}
        onMouseEnter={() => { sentuh.current = true; setAktif(true); berikutnya(); }}
        onMouseLeave={() => { sentuh.current = false; setAktif(false); }}
        onClick={() => { sentuh.current = true; berikutnya(); }}
      >
        <div ref={badan} className="h-full w-full origin-bottom will-change-transform">
          <img
            src={src}
            alt={alt}
            draggable={false}
            className={
              potong
                ? 'h-[135%] w-full object-cover object-top'
                : 'h-full w-full object-contain object-bottom drop-shadow-[0_0_24px_rgba(63,224,227,.35)]'
            }
          />
        </div>
      </div>
      <p
        key={`${kunciPesan}-${n}`}
        aria-live="polite"
        className="gelembung absolute -left-2 lg:-left-12 bottom-3 w-[11rem] rounded-2xl rounded-br-sm bg-[#0f4a55]/75 backdrop-blur-md border border-kunyit/35 text-white px-3.5 py-2.5 text-sm font-medium shadow-[0_8px_28px_rgba(0,0,0,.35),0_0_18px_rgba(63,224,227,.18)] z-10"
      >
        {daftar[n % daftar.length]}
      </p>
    </div>
  );
}
