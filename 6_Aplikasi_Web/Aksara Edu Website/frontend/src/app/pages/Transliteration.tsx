import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { latinToAksaraMap, aksaraToLatinMap } from '../data/aksara-data';
import cewek from '../../assets/maskot.webp';
import { HeaderHalaman } from '../components/Ornamen';
import { MaskotHalaman } from '../components/MaskotHalaman';
import { useBahasa } from '../i18n';

type Arah = 'aksara-to-latin' | 'latin-to-aksara';

function latinKeAksara(teks: string): string {
  return teks
    .toLowerCase()
    .split(' ')
    .map((kata) => {
      let hasil = '';
      let i = 0;
      while (i < kata.length) {
        let cocok = false;
        for (let len = 3; len >= 1; len--) {
          const potong = kata.substring(i, i + len);
          if (latinToAksaraMap[potong]) {
            hasil += latinToAksaraMap[potong];
            i += len;
            cocok = true;
            break;
          }
        }
        if (!cocok) {
          hasil += kata[i];
          i++;
        }
      }
      return hasil;
    })
    .join(' ');
}

function aksaraKeLatin(teks: string): string {
  return teks
    .split('')
    .map((c) => (c === ' ' ? ' ' : aksaraToLatinMap[c] || c))
    .join(' ')
    .replace(/\s+/g, ' ');
}

const contoh: Record<Arah, string> = {
  'latin-to-aksara': 'ka na ca ra ka',
  'aksara-to-latin': 'ᮊ ᮔ ᮎ ᮛ ᮊ',
};

export function Transliteration() {
  const { t: tr } = useBahasa();
  const [arah, setArah] = useState<Arah>('latin-to-aksara');
  const [masukan, setMasukan] = useState('');
  const [keluaran, setKeluaran] = useState('');
  const [tersalin, setTersalin] = useState(false);

  const proses = (teks: string, a: Arah = arah) => {
    if (!teks.trim()) {
      setKeluaran('');
      return;
    }
    setKeluaran(a === 'latin-to-aksara' ? latinKeAksara(teks) : aksaraKeLatin(teks));
  };

  const ubahArah = (a: Arah) => {
    setArah(a);
    setMasukan('');
    setKeluaran('');
  };

  const salin = async () => {
    if (!keluaran) return;
    await navigator.clipboard.writeText(keluaran);
    setTersalin(true);
    setTimeout(() => setTersalin(false), 2000);
  };

  const keAksara = arah === 'latin-to-aksara';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-10 sm:pb-14">
      <HeaderHalaman
        judul="Transliterasi"
        pengantar={
          <>
            {tr(
              'Ubah teks Latin menjadi aksara Sunda, atau sebaliknya. Pemetaannya berbasis aturan dan mencakup 32 aksara dasar.',
              'Robah téks Latin jadi aksara Sunda, atawa sabalikna. Pamétaanana basis aturan jeung ngawengku 32 aksara dasar.',
            )}
          </>
        }
        maskot={
          <MaskotHalaman
            src={cewek}
            alt={tr('Maskot: perempuan Sunda berkebaya memegang pena dan buku', 'Maskot: awéwé Sunda maké kebaya nyekel pulpén jeung buku')}
            mode="potong"
            pesan={
              masukan.trim()
                ? [tr('Lihat, langsung berubah saat kamu mengetik!', 'Tingali, langsung robah waktu anjeun ngetik!'), tr('Coba ketik namamu sendiri.', 'Cobian ketik ngaran anjeun sorangan.'), tr('Tanda vokal seperti panghulu belum didukung, ya.', 'Tanda vokal saperti panghulu can dirojong, nya.')]
                : [tr('Ketik kata Latin, nanti kuubah jadi aksara Sunda.', 'Ketik kecap Latin, engké dirobah jadi aksara Sunda.'), tr('Aksara Sunda ditulis dari kiri ke kanan, seperti huruf Latin.', 'Aksara Sunda ditulis ti kénca ka katuhu, sarua jeung aksara Latin.')]
            }
          />
        }
      />

      <div className="segmen mb-6" role="group" aria-label={tr('Arah transliterasi', 'Arah transliterasi')}>
        <button aria-pressed={keAksara} onClick={() => ubahArah('latin-to-aksara')}>
          {tr('Latin ke aksara', 'Latin ka aksara')}
        </button>
        <button aria-pressed={!keAksara} onClick={() => ubahArah('aksara-to-latin')}>
          {tr('Aksara ke Latin', 'Aksara ka Latin')}
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <section className="panel p-5">
          <label htmlFor="masukan" className="font-display font-semibold text-tarum text-lg">
            {keAksara ? tr('Teks Latin', 'Téks Latin') : tr('Teks aksara Sunda', 'Téks aksara Sunda')}
          </label>
          <textarea
            id="masukan"
            value={masukan}
            onChange={(e) => {
              setMasukan(e.target.value);
              proses(e.target.value);
            }}
            placeholder={keAksara ? tr('Contoh: ka na ca ra ka', 'Conto: ka na ca ra ka') : tr('Contoh: ᮊ ᮔ ᮎ ᮛ ᮊ', 'Conto: ᮊ ᮔ ᮎ ᮛ ᮊ')}
            rows={4}
            className={`mt-3 w-full p-3 rounded-md border border-garis bg-putih resize-none focus:border-tarum ${
              keAksara ? 'text-lg' : 'aksara text-3xl'
            }`}
          />
          <div className="mt-3 flex flex-wrap gap-3">
            <button
              className="tombol tombol-pucat"
              onClick={() => {
                setMasukan(contoh[arah]);
                proses(contoh[arah]);
              }}
            >
              {tr('Pakai contoh', 'Paké conto')}
            </button>
            <button
              className="tombol tombol-pucat"
              onClick={() => {
                setMasukan('');
                setKeluaran('');
              }}
            >
              {tr('Hapus', 'Piceun')}
            </button>
          </div>
        </section>

        <section className="panel p-5" aria-live="polite">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-semibold text-tarum text-lg">{tr('Hasil', 'Hasil')}</h2>
            <button
              onClick={salin}
              disabled={!keluaran}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-tarum disabled:opacity-40 hover:underline"
            >
              {tersalin ? <Check className="w-4 h-4" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
              {tersalin ? tr('Tersalin', 'Geus disalin') : tr('Salin', 'Salin')}
            </button>
          </div>
          <div
            className={`mt-3 min-h-[7.5rem] p-3 rounded-md bg-kaca text-white break-words ${
              keAksara ? 'aksara text-4xl text-kunyit' : 'text-2xl font-display'
            }`}
          >
            {keluaran || (
              <span className="text-base text-white/60 font-body">{tr('Hasil muncul di sini saat kamu mengetik.', 'Hasilna mecenghul di dieu waktu anjeun ngetik.')}</span>
            )}
          </div>
        </section>
      </div>

      <p className="mt-5 max-w-[75ch] text-sm text-teks-redup">
        {tr(
          'Pisahkan tiap suku kata dengan spasi, misalnya "ka na ca" dan bukan "kanaca". Tanda vokal (rarangkén) seperti panghulu dan panyuku belum didukung, jadi "ki" atau "ku" belum bisa ditulis.',
          'Pisahkeun unggal engang ku spasi, upamana "ka na ca" lain "kanaca". Tanda vokal (rarangkén) saperti panghulu jeung panyuku can dirojong, jadi "ki" atawa "ku" can bisa ditulis.',
        )}
      </p>

      <section className="mt-10" aria-labelledby="panduan">
        <h2 id="panduan" className="font-display font-semibold text-tarum text-2xl mb-4">
          {tr('Panduan aksara dasar', 'Pituduh aksara dasar')}
        </h2>
        <ul className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
          {Object.entries(latinToAksaraMap).map(([latin, aksara]) => (
            <li key={latin} className="panel text-center py-3">
              <div className="aksara text-3xl text-tarum">{aksara}</div>
              <div className="text-sm text-teks-redup capitalize mt-1">{latin}</div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
