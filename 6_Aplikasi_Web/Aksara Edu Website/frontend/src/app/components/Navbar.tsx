import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X } from 'lucide-react';
import { useBahasa } from '../i18n';

function PilihBahasa() {
  const { bahasa, setBahasa } = useBahasa();
  const btn = (k: 'id' | 'snd', label: string, nama: string) => (
    <button
      type="button"
      onClick={() => setBahasa(k)}
      aria-pressed={bahasa === k}
      aria-label={nama}
      className={`px-2.5 py-1 rounded-full text-xs font-bold tracking-wide transition-colors ${
        bahasa === k ? 'bg-kunyit text-[#06222a]' : 'text-teks-redup hover:text-tarum'
      }`}
    >
      {label}
    </button>
  );
  return (
    <div role="group" aria-label="Bahasa / Basa" className="flex items-center rounded-full border border-white/15 bg-white/5 p-0.5">
      {btn('id', 'ID', 'Bahasa Indonesia')}
      {btn('snd', 'SND', 'Basa Sunda')}
    </div>
  );
}

const navItems = [
  { path: '/klasifikasi', id: 'Klasifikasi', snd: 'Klasifikasi' },
  { path: '/transliterasi', id: 'Transliterasi', snd: 'Transliterasi' },
  { path: '/quiz', id: 'Quiz', snd: 'Kuis' },
  { path: '/flashcard', id: 'Flashcard', snd: 'Kartu hapalan' },
  { path: '/audio', id: 'Audio', snd: 'Audio' },
];

export function Navbar() {
  const [terbuka, setTerbuka] = useState(false);
  const { pathname } = useLocation();
  const { t } = useBahasa();

  const aktif = (path: string) => pathname.startsWith(path);

  return (
    <header className="sticky top-0 z-50 bg-kertas/70 backdrop-blur-md border-b border-white/10">
      <nav
        className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between"
        aria-label={t('Navigasi utama', 'Pamilih utama')}
      >
        <Link to="/" className="flex items-center gap-3" onClick={() => setTerbuka(false)}>
          <span
            className="aksara grid place-items-center w-9 h-9 rounded-full bg-kaca border border-kunyit/50 text-kunyit text-xl shadow-[0_0_14px_rgba(63,224,227,.35)]"
            aria-hidden="true"
          >
            ᮊ
          </span>
          <span className="font-display font-bold text-tarum text-lg tracking-tight">
            AksaraEdu Sunda
          </span>
        </Link>

        <ul className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                aria-current={aktif(item.path) ? 'page' : undefined}
                className={`relative px-3 py-2 text-[0.92rem] font-medium transition-colors ${
                  aktif(item.path) ? 'text-tarum' : 'text-teks-redup hover:text-tarum'
                }`}
              >
                {t(item.id, item.snd)}
                {aktif(item.path) && (
                  <span className="absolute left-3 right-3 -bottom-[13px] h-[2px] bg-kunyit rounded-full shadow-[0_0_8px_rgba(63,224,227,.9)]" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <PilihBahasa />
          <Link to="/klasifikasi" className="hidden xl:inline-flex tombol tombol-garis !py-1.5 !px-4 text-sm">
            {t('Coba klasifikasi', 'Cobian klasifikasi')}
          </Link>
          <button
            onClick={() => setTerbuka(!terbuka)}
            className="lg:hidden p-2 rounded-md text-tarum hover:bg-tarum-pucat"
            aria-label={terbuka ? t('Tutup menu', 'Tutup menu') : t('Buka menu', 'Buka menu')}
            aria-expanded={terbuka}
          >
            {terbuka ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {terbuka && (
        <ul className="lg:hidden border-t border-garis bg-kertas px-4 py-2">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                onClick={() => setTerbuka(false)}
                aria-current={aktif(item.path) ? 'page' : undefined}
                className={`block px-2 py-3 font-medium border-b border-garis/60 last:border-0 ${
                  aktif(item.path) ? 'text-tarum' : 'text-teks-redup'
                }`}
              >
                {t(item.id, item.snd)}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
