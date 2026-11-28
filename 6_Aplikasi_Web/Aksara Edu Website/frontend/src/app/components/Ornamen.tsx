import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';

import awan from '../../assets/awan-satu.webp';

// Selang-seling: awan megamendung, lalu aksara dalam medali, dan seterusnya.
const URUTAN: Array<{ t: 'awan'; cermin?: boolean; kecil?: boolean } | { t: 'aksara'; g: string }> = [
  { t: 'awan' },
  { t: 'aksara', g: 'ᮊ' },
  { t: 'awan', cermin: true, kecil: true },
  { t: 'aksara', g: 'ᮞ' },
  { t: 'awan', kecil: true },
  { t: 'aksara', g: 'ᮛ' },
  { t: 'awan', cermin: true },
  { t: 'aksara', g: 'ᮘ' },
  { t: 'awan' },
  { t: 'aksara', g: 'ᮃ' },
  { t: 'awan', cermin: true, kecil: true },
  { t: 'aksara', g: 'ᮎ' },
];

function Baris() {
  return (
    <div className="flex shrink-0 items-center gap-6 pr-6">
      {URUTAN.map((x, i) =>
        x.t === 'awan' ? (
          <img
            key={i}
            src={awan}
            alt=""
            draggable={false}
            className={`w-auto object-contain ${x.kecil ? 'h-6' : 'h-9'} ${x.cermin ? '-scale-x-100' : ''}`}
          />
        ) : (
          <span
            key={i}
            className="aksara grid place-items-center w-9 h-9 rounded-full border border-kunyit/50 bg-kaca text-kunyit text-lg leading-none shadow-[0_0_16px_rgba(63,224,227,.35)]"
          >
            {x.g}
          </span>
        ),
      )}
    </div>
  );
}

/** Pita ornamen: awan megamendung berselang-seling dengan aksara Sunda, bergeser pelan. */
export function Ornamen({ className = '' }: { className?: string }) {
  const jalur = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = jalur.current;
    if (!el) return;
    let x = 0;
    let terakhir = performance.now();
    let id = 0;
    const langkah = (now: number) => {
      const dt = Math.min(0.05, (now - terakhir) / 1000);
      terakhir = now;
      const setengah = el.scrollWidth / 2;
      if (setengah > 0) {
        x -= 22 * dt;
        if (x <= -setengah) x += setengah;
        el.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
      }
      id = requestAnimationFrame(langkah);
    };
    id = requestAnimationFrame(langkah);
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden py-1 ${className}`}
      style={{
        WebkitMaskImage: 'linear-gradient(to right,transparent,#000 10%,#000 90%,transparent)',
        maskImage: 'linear-gradient(to right,transparent,#000 10%,#000 90%,transparent)',
      }}
    >
      <div ref={jalur} className="flex w-max will-change-transform">
        <Baris />
        <Baris />
      </div>
    </div>
  );
}

/** Judul halaman dengan maskot di kanan dan ornamen di bawahnya. */
export function HeaderHalaman({ judul, pengantar, maskot }: { judul: string; pengantar: ReactNode; maskot?: ReactNode }) {
  return (
    <header className="mb-5">
      <div className="flex items-center justify-between gap-6">
        <div>
          <h1 className="judul-halaman">{judul}</h1>
          <p className="pengantar mt-3">{pengantar}</p>
        </div>
        {maskot}
      </div>
      <Ornamen className="mt-3" />
    </header>
  );
}
