import { useState } from 'react';
import { aksaraSundaData } from '../data/aksara-data';

/**
 * Papan 32 aksara Ngalagena. Pilih satu aksara untuk melihat bacaannya.
 * Dipakai di beranda sebagai pengganti contoh hasil prediksi.
 */
export function PapanAksara() {
  const [terpilih, setTerpilih] = useState(1); // ᮊ (Ka)
  const dipilih = aksaraSundaData[terpilih];

  return (
    <div className="bg-tarum rounded-xl p-4 sm:p-6 text-white">
      <div className="flex items-end justify-between gap-4 mb-4 min-h-[5.5rem]">
        <div
          className="aksara text-kunyit leading-none"
          style={{ fontSize: 'clamp(3.5rem, 8vw, 5.5rem)' }}
          aria-hidden="true"
        >
          {dipilih.aksara}
        </div>
        <div className="text-right" aria-live="polite">
          <p className="text-sm text-white/70">Dibaca</p>
          <p className="font-display font-bold text-3xl sm:text-4xl leading-none">{dipilih.latin}</p>
        </div>
      </div>

      <div
        className="grid grid-cols-8 gap-1.5"
        role="group"
        aria-label="Daftar 32 aksara Ngalagena. Pilih untuk melihat bacaan."
      >
        {aksaraSundaData.map((item, i) => (
          <button
            key={item.latin}
            onClick={() => setTerpilih(i)}
            onMouseEnter={() => setTerpilih(i)}
            aria-label={`${item.latin}`}
            aria-pressed={i === terpilih}
            className={`aksara aspect-square grid place-items-center rounded text-xl sm:text-2xl transition-colors ${
              i === terpilih
                ? 'bg-kunyit text-tarum'
                : 'bg-tarum-lembut text-white/90 hover:bg-white/15'
            }`}
          >
            {item.aksara}
          </button>
        ))}
      </div>
    </div>
  );
}
