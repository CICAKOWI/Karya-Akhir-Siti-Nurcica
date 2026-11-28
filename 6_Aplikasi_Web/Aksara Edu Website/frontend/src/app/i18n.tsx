import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Bahasa = 'id' | 'snd';

type Konteks = {
  bahasa: Bahasa;
  setBahasa: (b: Bahasa) => void;
  /** t('teks Indonesia', 'teks Sunda') */
  t: (id: string, snd: string) => string;
};

const KUNCI = 'aksaraedu-bahasa';
const Ctx = createContext<Konteks>({ bahasa: 'id', setBahasa: () => {}, t: (id) => id });

function bacaAwal(): Bahasa {
  try {
    const v = localStorage.getItem(KUNCI);
    return v === 'snd' ? 'snd' : 'id';
  } catch {
    return 'id';
  }
}

export function BahasaProvider({ children }: { children: ReactNode }) {
  const [bahasa, setB] = useState<Bahasa>(bacaAwal);

  const setBahasa = (b: Bahasa) => {
    setB(b);
    try {
      localStorage.setItem(KUNCI, b);
    } catch {
      /* penyimpanan bisa diblokir; abaikan */
    }
  };

  useEffect(() => {
    document.documentElement.lang = bahasa === 'snd' ? 'su' : 'id';
  }, [bahasa]);

  const t = (id: string, snd: string) => (bahasa === 'snd' ? snd : id);
  return <Ctx.Provider value={{ bahasa, setBahasa, t }}>{children}</Ctx.Provider>;
}

export const useBahasa = () => useContext(Ctx);
