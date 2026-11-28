import { useState } from 'react';
import { Link } from 'react-router';
import { Check, X } from 'lucide-react';
import { quizData } from '../data/aksara-data';
import kucing from '../../assets/maskot-kucing.webp';
import { HeaderHalaman } from '../components/Ornamen';
import { MaskotHalaman } from '../components/MaskotHalaman';
import { useBahasa } from '../i18n';

type Tahap = 'intro' | 'main' | 'hasil';

export function Quiz() {
  const { t: tr } = useBahasa();
  const [tahap, setTahap] = useState<Tahap>('intro');
  const [nomor, setNomor] = useState(0);
  const [skor, setSkor] = useState(0);
  const [jawaban, setJawaban] = useState<string | null>(null);

  const total = quizData.length;
  const soal = quizData[nomor];
  const sudahMenjawab = jawaban !== null;
  const benar = jawaban === soal?.correctAnswer;
  const persen = Math.round((skor / total) * 100);

  const mulai = () => {
    setTahap('main');
    setNomor(0);
    setSkor(0);
    setJawaban(null);
  };

  const pilih = (opsi: string) => {
    if (sudahMenjawab) return;
    setJawaban(opsi);
    if (opsi === soal.correctAnswer) setSkor((s) => s + 1);
  };

  const lanjut = () => {
    if (nomor < total - 1) {
      setNomor(nomor + 1);
      setJawaban(null);
    } else {
      setTahap('hasil');
    }
  };

  if (tahap === 'intro') {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-10 sm:pb-14">
        <HeaderHalaman
          judul={tr('Quiz aksara', 'Kuis aksara')}
          pengantar={tr('Sepuluh soal membaca aksara Sunda. Tiap soal punya empat pilihan, dan jawabannya langsung dibahas.', 'Sapuluh soal maca aksara Sunda. Unggal soal boga opat pilihan, jeung jawabanana langsung dibahas.')}
          maskot={
            <MaskotHalaman
            src={kucing}
            alt={tr('Maskot: kucing berikat kepala batik memegang pena dan buku', 'Maskot: ucing maké iket batik nyekel pulpén jeung buku')}
            pesan={[tr('Siap menguji ingatanmu? Ada sepuluh soal.', 'Siap nguji émutan anjeun? Aya sapuluh soal.'), tr('Santai, salah menjawab tidak mengurangi poin.', 'Sutra, salah ngajawab teu ngurangan poin.'), tr('Tahukah kamu? Aksara Sunda ditulis dari kiri ke kanan.', 'Terang henteu? Aksara Sunda ditulis ti kénca ka katuhu.')]}
          />
          }
        />

        <div className="panel mt-8 p-6 grid sm:grid-cols-[auto_1fr] gap-6 items-center">
          <div className="aksara text-8xl text-tarum leading-none" aria-hidden="true">ᮊ</div>
          <ul className="space-y-2 text-teks-redup">
            <li>{tr('Pilih satu bacaan yang benar dari empat pilihan.', 'Pilih hiji bacaan nu bener tina opat pilihan.')}</li>
            <li>{tr('Tiap jawaban benar bernilai satu poin.', 'Unggal jawaban nu bener hargana hiji poin.')}</li>
            <li>{tr('Salah menjawab tidak mengurangi poin.', 'Salah ngajawab teu ngurangan poin.')}</li>
          </ul>
        </div>

        <button onClick={mulai} className="tombol tombol-utama mt-6">
          {tr('Mulai quiz', 'Mimitian kuis')}
        </button>
      </div>
    );
  }

  if (tahap === 'hasil') {
    const pesan =
      persen >= 80
        ? tr('Bacaanmu sudah kuat. Coba tambah kesulitan dengan mengulang dari awal.', 'Bacaan anjeun geus kuat. Cobian tambahan kasusah ku cara ngulang ti mimiti.')
        : persen >= 60
        ? tr('Sudah cukup baik. Beberapa aksara masih tertukar, ulangi flashcard untuk memantapkan.', 'Geus lumayan alus. Sababaraha aksara masih pahili, ulangan kartu hapalan pikeun nguatkeun.')
        : tr('Aksara dasar masih perlu dilatih. Mulai dari flashcard, lalu ulangi quiz ini.', 'Aksara dasar masih kudu dilatih. Mimitian ti kartu hapalan, tuluy ulangan kuis ieu.');
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-10 sm:pb-14">
        <HeaderHalaman
          judul={tr('Hasil quiz', 'Hasil kuis')}
          pengantar={tr(`Kamu menjawab ${skor} dari ${total} soal dengan benar.`, `Anjeun ngajawab ${skor} tina ${total} soal kalayan bener.`)}
          maskot={
            <MaskotHalaman
            src={kucing}
            alt={tr('Maskot: kucing berikat kepala batik memegang pena dan buku', 'Maskot: ucing maké iket batik nyekel pulpén jeung buku')}
            pesan={persen >= 80 ? tr('Hebat! Bacaanmu sudah kuat.', 'Hebat! Bacaan anjeun geus kuat.') : persen >= 60 ? tr('Lumayan! Sedikit lagi lancar.', 'Lumayan! Saeutik deui lancar.') : tr('Tidak apa-apa, ulangi flashcard lalu coba lagi.', 'Teu nanaon, ulangan kartu hapalan tuluy cobian deui.')}
          />
          }
        />
        <div className="panel mt-8 p-6 sm:p-8">
          <p className="font-display font-bold text-tarum text-6xl tabular-nums">
            {skor}<span className="text-teks-redup text-4xl">/{total}</span>
          </p>
          <p className="mt-2 text-teks-redup">{persen}% {tr('jawaban benar', 'jawaban bener')}</p>
          <p className="mt-5 max-w-[55ch]">{pesan}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={mulai} className="tombol tombol-utama">{tr('Ulangi quiz', 'Ulangan kuis')}</button>
            <Link to="/flashcard" className="tombol tombol-garis">{tr('Belajar dengan flashcard', 'Diajar jeung kartu hapalan')}</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-10 sm:pb-14">
      <div className="absolute left-full ml-4 top-14 hidden xl:block">
        <MaskotHalaman
          src={kucing}
          alt={tr('Maskot: kucing berikat kepala batik memegang pena dan buku', 'Maskot: ucing maké iket batik nyekel pulpén jeung buku')}
          ukuran="w-[11rem] h-[13rem]"
          pesan={
            !sudahMenjawab
              ? [tr(`Soal ${nomor + 1} dari ${total}. Tebak pelan-pelan!`, `Soal ${nomor + 1} tina ${total}. Tebak lalaunan!`), tr('Pilih satu dari empat bacaan.', 'Pilih hiji tina opat bacaan.')]
              : benar
                ? tr('Betul! Pintar sekali.', 'Bener! Pinter pisan.')
                : tr('Hampir! Baca pembahasannya ya.', 'Ampir! Baca pedaranana nya.')
          }
        />
      </div>
      <div className="flex items-baseline justify-between mb-2 text-sm text-teks-redup">
        <span>{tr('Soal', 'Soal')} {nomor + 1} {tr('dari', 'tina')} {total}</span>
        <span>{tr('Skor', 'Skor')} {skor}</span>
      </div>
      <div
        className="h-2 rounded-full bg-kertas-dalam overflow-hidden mb-8"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={nomor + 1}
        aria-label={tr('Kemajuan quiz', 'Kamajuan kuis')}
      >
        <div className="h-full bg-kunyit transition-[width] duration-300" style={{ width: `${((nomor + 1) / total) * 100}%` }} />
      </div>

      <section className="panel p-6 sm:p-8">
        <h1 className="font-display font-semibold text-tarum text-xl">{tr('Aksara ini dibaca apa?', 'Aksara ieu dibaca naon?')}</h1>
        <div className="aksara mt-5 grid place-items-center rounded-lg bg-kaca border border-kunyit/30 text-kunyit py-8 text-[7rem] sm:text-[9rem] leading-none">
          {soal.aksara}
        </div>

        <div className="mt-6 grid sm:grid-cols-2 gap-3" role="group" aria-label={tr('Pilihan jawaban', 'Pilihan jawaban')}>
          {soal.options.map((opsi) => {
            const terpilih = jawaban === opsi;
            const kunci = opsi === soal.correctAnswer;
            let gaya = 'bg-putih border-garis hover:border-tarum';
            if (sudahMenjawab) {
              if (kunci) gaya = 'bg-daun-pucat border-daun';
              else if (terpilih) gaya = 'bg-bata-pucat border-bata';
              else gaya = 'bg-putih border-garis opacity-60';
            }
            return (
              <button
                key={opsi}
                onClick={() => pilih(opsi)}
                disabled={sudahMenjawab}
                className={`flex items-center justify-between rounded-lg border-2 px-5 py-4 text-left transition-colors disabled:cursor-default ${gaya}`}
              >
                <span className="font-display font-semibold text-xl text-teks">{opsi}</span>
                {sudahMenjawab && kunci && <Check className="w-5 h-5 text-daun" aria-label={tr('Jawaban benar', 'Jawaban bener')} />}
                {sudahMenjawab && terpilih && !kunci && <X className="w-5 h-5 text-bata" aria-label={tr('Jawaban salah', 'Jawaban lepat')} />}
              </button>
            );
          })}
        </div>

        {sudahMenjawab && (
          <div
            role="status"
            className={`mt-5 rounded-md px-4 py-3 border ${
              benar ? 'bg-daun-pucat border-daun/50 text-daun' : 'bg-bata-pucat border-bata/50 text-bata'
            }`}
          >
            <p className="font-semibold">{benar ? tr('Tepat.', 'Pas.') : tr('Belum tepat.', 'Can pas.')}</p>
            <p className="text-sm text-teks">
              {benar
                ? tr(`Aksara ${soal.aksara} dibaca "${soal.correctAnswer}".`, `Aksara ${soal.aksara} dibaca "${soal.correctAnswer}".`)
                : tr(`Aksara ${soal.aksara} dibaca "${soal.correctAnswer}", bukan "${jawaban}".`, `Aksara ${soal.aksara} dibaca "${soal.correctAnswer}", lain "${jawaban}".`)}
            </p>
          </div>
        )}

        {sudahMenjawab && (
          <button onClick={lanjut} className="tombol tombol-tinta w-full mt-5">
            {nomor < total - 1 ? tr('Soal berikutnya', 'Soal satuluyna') : tr('Lihat hasil', 'Tingali hasil')}
          </button>
        )}
      </section>
    </div>
  );
}
