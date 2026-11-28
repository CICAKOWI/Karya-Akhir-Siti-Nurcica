import { useState } from 'react';
import maskot from '../../assets/maskot-cowok.webp';

const maskPudar: React.CSSProperties = {
  WebkitMaskImage:
    'linear-gradient(to bottom,transparent,#000 10%,#000 62%,transparent), linear-gradient(to right,transparent,#000 22%,#000 78%,transparent)',
  maskImage:
    'linear-gradient(to bottom,transparent,#000 10%,#000 62%,transparent), linear-gradient(to right,transparent,#000 22%,#000 78%,transparent)',
  WebkitMaskComposite: 'source-in',
  maskComposite: 'intersect',
};

/** Maskot halaman klasifikasi. Ucapannya mengikuti keadaan halaman. */
export function MaskotCowok({ pesan }: { pesan: string }) {
  const [aktif, setAktif] = useState(false);
  return (
    <div className="relative hidden md:block w-[17rem] lg:w-[21rem] h-[15rem] lg:h-[18rem] shrink-0">
      <div
        className="absolute inset-0 cursor-pointer mix-blend-screen"
        onMouseEnter={() => setAktif(true)}
        onMouseLeave={() => setAktif(false)}
        onClick={() => setAktif((a) => !a)}
        style={maskPudar}
      >
        <img
          src={maskot}
          alt="Maskot: pemuda Sunda berikat kepala memegang pena dan buku"
          draggable={false}
          className={`h-[135%] w-full object-cover object-top origin-top transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${
            aktif ? 'scale-[1.06] -translate-y-1' : ''
          }`}
        />
      </div>
      <p
        key={pesan}
        aria-live="polite"
        className="gelembung absolute -left-2 lg:-left-10 bottom-6 w-[11rem] rounded-2xl rounded-br-sm bg-[#0f4a55]/75 backdrop-blur-md border border-kunyit/35 text-white px-3.5 py-2.5 text-sm font-medium shadow-[0_8px_28px_rgba(0,0,0,.35),0_0_18px_rgba(63,224,227,.18)]"
      >
        {pesan}
      </p>
    </div>
  );
}
