import { useRef, useState } from 'react';
import { Link } from 'react-router';
import { Loader2, AlertCircle, ImagePlus, X } from 'lucide-react';
import { MaskotHalaman } from '../components/MaskotHalaman';
import cowok from '../../assets/maskot-cowok.webp';
import { HeaderHalaman } from '../components/Ornamen';
import { useBahasa } from '../i18n';

const API_URL: string =
  ((import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_API_URL) ?? 'http://localhost:8000';
const UKURAN_MAKS = 5 * 1024 * 1024;

type Hasil = {
  aksara: string;
  latin: string;
  confidence: number;
  topPredictions: Array<{ label: string; confidence: number }>;
  aturan?: string;
};

type Mode = 'karakter' | 'kata';

export function Classification() {
  const { t: tr } = useBahasa();
  const [gambar, setGambar] = useState<string | null>(null);
  const [berkas, setBerkas] = useState<File | null>(null);
  const [memproses, setMemproses] = useState(false);
  const [hasil, setHasil] = useState<Hasil | null>(null);
  const [galat, setGalat] = useState<string | null>(null);
  const [mode, setMode] = useState<Mode>('karakter');
  const [sedangSeret, setSedangSeret] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const muatBerkas = (file: File | undefined | null) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setGalat(tr('Berkas harus berupa gambar (JPG, JPEG, atau PNG).', 'Berkasna kudu gambar (JPG, JPEG, atawa PNG).'));
      return;
    }
    if (file.size > UKURAN_MAKS) {
      setGalat(tr('Ukuran gambar melebihi 5 MB. Perkecil gambarnya lalu coba lagi.', 'Ukuran gambar ngaleuwihan 5 MB. Alitkeun gambarna tuluy cobian deui.'));
      return;
    }
    setBerkas(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setGambar(reader.result as string);
      setHasil(null);
      setGalat(null);
    };
    reader.readAsDataURL(file);
  };

  const reset = () => {
    setGambar(null);
    setBerkas(null);
    setHasil(null);
    setGalat(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  const ganti = (m: Mode) => {
    setMode(m);
    setHasil(null);
    setGalat(null);
  };

  const prediksi = async () => {
    if (!berkas) {
      setGalat(tr('Pilih gambar terlebih dahulu.', 'Pilih gambar heula.'));
      return;
    }
    setMemproses(true);
    setGalat(null);
    try {
      const formData = new FormData();
      formData.append('file', berkas);
      const endpoint = mode === 'karakter' ? 'predict' : 'transliterate';
      const respons = await fetch(`${API_URL}/${endpoint}`, { method: 'POST', body: formData });
      if (!respons.ok) throw new Error(tr('Server model tidak merespons. Pastikan backend sudah berjalan.', 'Server model teu ngaréspon. Pastikeun backend geus jalan.'));
      const data = await respons.json();
      if (data.error) throw new Error(data.error);
      setHasil(data);
    } catch (err) {
      setGalat(err instanceof Error ? err.message : tr('Terjadi kesalahan saat memproses gambar.', 'Aya kasalahan nalika ngolah gambar.'));
    } finally {
      setMemproses(false);
    }
  };

  const yakin = hasil ? hasil.confidence : 0;
  const rendah = hasil !== null && yakin < 60;
  const pesanMaskot = galat
    ? tr('Waduh, ada kendala. Cek pesan di bawah gambar, ya.', 'Aduh, aya kendala. Pariksa pesen di handapeun gambar, nya.')
    : memproses
      ? tr('Sebentar, lagi kubaca tulisanmu...', 'Sakedap, keur dibaca tulisan anjeun...')
      : hasil
        ? rendah
          ? tr('Hmm, aku kurang yakin. Coba foto yang lebih jelas.', 'Hmm, abdi kurang yakin. Cobian poto nu leuwih écés.')
          : tr(`Itu aksara ${hasil.latin}! Yakin ${hasil.confidence}%.`, `Éta aksara ${hasil.latin}! Yakin ${hasil.confidence}%.`)
        : gambar
          ? tr('Siap? Tekan Kenali aksara.', 'Siap? Pencét Kenali aksara.')
          : tr('Unggah foto aksaramu, nanti kutebak.', 'Unggah poto aksara anjeun, engké ditebak.');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-10 sm:pb-14">
      <HeaderHalaman
        judul={tr('Klasifikasi aksara', 'Klasifikasi aksara')}
        pengantar={tr('Unggah foto aksara Sunda dan lihat apa yang dibaca model. Hasilnya berupa tiga tebakan teratas beserta tingkat keyakinannya.', 'Unggah poto aksara Sunda tuluy tingali naon nu dibaca ku model. Hasilna tilu tebakan pangluhurna jeung tingkat kayakinanana.')}
        maskot={
          <MaskotHalaman
            src={cowok}
            alt={tr('Maskot: pemuda Sunda berikat kepala memegang pena dan buku', 'Maskot: pamuda Sunda maké iket nyekel pulpén jeung buku')}
            mode="potong"
            pesan={pesanMaskot}
          />
        }
      />

      <div className="segmen mb-6" role="group" aria-label={tr('Mode pengenalan', 'Mode pangenalan')}>
        <button aria-pressed={mode === 'karakter'} onClick={() => ganti('karakter')}>
          {tr('Satu aksara', 'Hiji aksara')}
        </button>
        <button aria-pressed={mode === 'kata'} onClick={() => ganti('kata')}>
          {tr('Kata (prototipe)', 'Kecap (prototipe)')}
        </button>
      </div>

      {mode === 'kata' && (
        <p className="mb-6 max-w-[70ch] text-sm bg-kunyit/15 border border-kunyit/50 rounded-md px-4 py-3 text-teks">
          {tr(
            'Mode kata masih prototipe dan hanya mengenali sejumlah kata contoh. Kata di luar daftar itu akan salah dibaca. Untuk membaca satu aksara, pakai mode Satu aksara.',
            'Mode kecap masih prototipe jeung ukur mikawanoh sababaraha kecap conto. Kecap di luar daptar éta bakal salah dibaca. Pikeun maca hiji aksara, paké mode Hiji aksara.',
          )}
        </p>
      )}

      <div className="grid lg:grid-cols-2 gap-6 items-start">
        {/* Kolom unggah */}
        <section className="panel p-5 sm:p-6" aria-labelledby="judul-unggah">
          <h2 id="judul-unggah" className="font-display font-semibold text-tarum text-xl mb-4">
            {tr('Gambar', 'Gambar')}
          </h2>

          {!gambar ? (
            <label
              htmlFor="berkas-gambar"
              onDragOver={(e) => { e.preventDefault(); setSedangSeret(true); }}
              onDragLeave={() => setSedangSeret(false)}
              onDrop={(e) => {
                e.preventDefault();
                setSedangSeret(false);
                muatBerkas(e.dataTransfer.files?.[0]);
              }}
              className={`flex flex-col items-center justify-center text-center gap-3 rounded-lg border-2 border-dashed px-6 py-9 cursor-pointer transition-colors ${
                sedangSeret ? 'border-tarum bg-tarum-pucat' : 'border-garis hover:border-tarum bg-kertas'
              }`}
            >
              <ImagePlus className="w-9 h-9 text-tarum" aria-hidden="true" />
              <span className="font-semibold text-tarum">{tr('Pilih gambar atau seret ke sini', 'Pilih gambar atawa sered ka dieu')}</span>
              <span className="text-sm text-teks-redup">{tr('JPG, JPEG, atau PNG, maksimal 5 MB', 'JPG, JPEG, atawa PNG, pangmaksimalna 5 MB')}</span>
              <input
                ref={inputRef}
                id="berkas-gambar"
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => muatBerkas(e.target.files?.[0])}
              />
            </label>
          ) : (
            <div className="relative rounded-lg bg-white border border-garis p-4">
              <button
                onClick={reset}
                className="absolute top-2 right-2 p-1.5 rounded-md bg-kertas-dalam border border-garis text-teks hover:bg-bata-pucat"
                aria-label={tr('Hapus gambar', 'Piceun gambar')}
              >
                <X className="w-4 h-4" />
              </button>
              <img src={gambar} alt={tr('Gambar yang akan dikenali', 'Gambar nu bakal dikenalan')} className="max-h-80 w-auto mx-auto" />
            </div>
          )}

          {galat && (
            <div role="alert" className="mt-4 flex items-start gap-3 rounded-md bg-bata-pucat border border-bata/40 px-4 py-3">
              <AlertCircle className="w-5 h-5 text-bata flex-shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm text-bata">{galat}</p>
            </div>
          )}

          {gambar && (
            <button
              onClick={prediksi}
              disabled={memproses}
              className="tombol tombol-tinta w-full mt-5"
            >
              {memproses ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                  {tr('Memproses gambar', 'Ngolah gambar')}
                </>
              ) : hasil ? (
                tr('Kenali ulang', 'Kenalan deui')
              ) : (
                tr('Kenali aksara', 'Kenalan aksara')
              )}
            </button>
          )}

          <p className="mt-5 text-sm text-teks-redup">
            {tr('Hasil terbaik didapat dari satu aksara yang ditulis jelas dan memenuhi bingkai foto.', 'Hasil pangalusna meunang ti hiji aksara nu ditulis écés jeung ngeusi pigura poto.')}
          </p>
        </section>

        {/* Kolom hasil */}
        <section className="panel p-5 sm:p-6 min-h-[18rem]" aria-labelledby="judul-hasil" aria-live="polite">
          <h2 id="judul-hasil" className="font-display font-semibold text-tarum text-xl mb-4">
            {tr('Hasil', 'Hasil')}
          </h2>

          {!hasil ? (
            <p className="text-teks-redup max-w-[40ch]">
              {memproses
                ? tr('Model sedang membaca gambarmu.', 'Model keur maca gambar anjeun.')
                : tr('Hasil akan muncul di sini setelah kamu mengunggah gambar dan menekan Kenali aksara.', 'Hasilna bakal mecenghul di dieu sanggeus anjeun ngunggah gambar tuluy mencét Kenali aksara.')}
            </p>
          ) : (
            <div>
              <div className="flex items-center gap-5 sm:gap-8">
                <div className="aksara grid place-items-center w-32 h-32 sm:w-40 sm:h-40 rounded-lg bg-kaca border border-kunyit/30 text-kunyit text-7xl sm:text-8xl">
                  {hasil.aksara}
                </div>
                <div>
                  <p className="text-sm text-teks-redup">{tr('Dibaca sebagai', 'Dibaca salaku')}</p>
                  <p className="font-display font-bold text-tarum text-4xl sm:text-5xl leading-none mt-1">
                    {hasil.latin}
                  </p>
                  <p className="mt-3 text-sm">
                    {tr('Keyakinan', 'Kayakinan')} <strong className="text-tarum text-lg">{hasil.confidence}%</strong>
                  </p>
                </div>
              </div>

              {rendah && (
                <p className="mt-5 text-sm bg-kunyit/15 border border-kunyit/50 rounded-md px-4 py-3">
                  {tr(
                    'Keyakinan model rendah. Coba foto ulang dengan aksara lebih besar dan kontras lebih jelas, atau cek tebakan lain di bawah.',
                    'Kayakinan model handap. Cobian poto deui maké aksara leuwih badag jeung kontras leuwih écés, atawa pariksa tebakan séjén di handap.',
                  )}
                </p>
              )}

              {hasil.aturan && (
                <p className="mt-5 text-sm text-teks-redup">
                  <strong className="text-teks">{tr('Keterangan', 'Katerangan')}:</strong> {hasil.aturan}
                </p>
              )}

              <h3 className="mt-7 mb-3 font-display font-semibold text-tarum text-base">
                {tr('Tiga tebakan teratas', 'Tilu tebakan pangluhurna')}
              </h3>
              <ol className="space-y-3">
                {hasil.topPredictions.map((p, i) => (
                  <li key={`${p.label}-${i}`}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-teks">{p.label}</span>
                      <span className="tabular-nums text-teks-redup">{p.confidence}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-kertas-dalam overflow-hidden" role="presentation">
                      <div
                        className={`h-full rounded-full ${i === 0 ? 'bg-kunyit' : 'bg-kunyit/35'}`}
                        style={{ width: `${Math.max(0, Math.min(100, p.confidence))}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ol>

              <p className="mt-7 text-sm text-teks-redup">
                {tr('Ingin menghafal', 'Hayang ngapalkeun')} <strong className="text-teks">{hasil.latin}</strong>? {tr('Coba', 'Cobian')}{' '}
                <Link to="/flashcard" className="text-tarum underline decoration-kunyit decoration-2 underline-offset-2">
                  {tr('flashcard', 'kartu hapalan')}
                </Link>{' '}
                {tr('atau', 'atawa')}{' '}
                <Link to="/quiz" className="text-tarum underline decoration-kunyit decoration-2 underline-offset-2">
                  {tr('quiz', 'kuis')}
                </Link>
                .
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
