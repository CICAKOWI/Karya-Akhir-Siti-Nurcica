import { useState } from 'react';
import { Play, Square } from 'lucide-react';
import { aksaraSundaData } from '../data/aksara-data';
import cowok from '../../assets/maskot-cowok.webp';
import { HeaderHalaman } from '../components/Ornamen';
import { MaskotHalaman } from '../components/MaskotHalaman';
import { useBahasa } from '../i18n';

export function Audio() {
  const { t: tr } = useBahasa();
  const [diputar, setDiputar] = useState<number | null>(null);
  const [didukung, setDidukung] = useState(true);

  const ucapkan = (teks: string, index: number) => {
    if (!('speechSynthesis' in window)) {
      setDidukung(false);
      return;
    }

    window.speechSynthesis.cancel();
    setDiputar(index);

    const ujaran = new SpeechSynthesisUtterance(teks);
    const suara = window.speechSynthesis
      .getVoices()
      .find((v) => v.lang.toLowerCase().includes('id'));
    if (suara) ujaran.voice = suara;

    ujaran.lang = 'id-ID';
    ujaran.rate = 0.8;
    ujaran.pitch = 1;
    ujaran.onend = () => setDiputar(null);
    ujaran.onerror = () => {
      setDiputar(null);
      setDidukung(false);
    };

    window.speechSynthesis.speak(ujaran);
  };

  const berhenti = () => {
    window.speechSynthesis?.cancel();
    setDiputar(null);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-10 sm:pb-14">
      <HeaderHalaman
        judul={tr('Audio pelafalan', 'Audio lafal')}
        pengantar={
          <>
            {tr(
              'Dengarkan cara mengucapkan tiap aksara. Suara dibuat oleh peramban dengan suara bahasa Indonesia, jadi lafalnya mendekati dan bukan rekaman penutur Sunda.',
              'Ngadéngékeun cara ngucapkeun unggal aksara. Sorana dijieun ku browser maké sora basa Indonésia, jadi lafalna ngan ukur ngadeukeutan, lain rékaman panutur Sunda.',
            )}
          </>
        }
        maskot={
          <MaskotHalaman
            src={cowok}
            alt={tr('Maskot: pemuda Sunda berikat kepala memegang pena dan buku', 'Maskot: pamuda Sunda maké iket nyekel pulpén jeung buku')}
            mode="potong"
            pesan={
              diputar !== null
                ? tr(`Dengarkan baik-baik: "${aksaraSundaData[diputar].latin}"`, `Dengekeun bener-bener: "${aksaraSundaData[diputar].latin}"`)
                : [tr('Klik kartu aksara untuk mendengar lafalnya.', 'Klik kartu aksara pikeun ngadéngé lafalna.'), tr('Suaranya dari peramban, jadi hanya mendekati ya.', 'Sorana ti browser, jadi ukur ngadeukeutan nya.'), tr('Ulangi beberapa kali sampai hafal.', 'Ulangan sababaraha kali nepi ka apal.')]
            }
          />
        }
      />

      {!didukung && (
        <div role="alert" className="mb-6 max-w-[70ch] rounded-md bg-bata-pucat border border-bata/40 px-4 py-3 text-sm text-bata">
          {tr(
            'Audio tidak bisa diputar. Peramban ini mungkin tidak mendukung suara bacaan. Coba Chrome, Edge, atau Safari versi terbaru, dan pastikan volume menyala.',
            'Audio teu bisa diputer. Browser ieu meureun teu ngarojong sora bacaan. Cobian Chrome, Edge, atawa Safari versi pangbarunana, tur pastikeun volumena hurung.',
          )}
        </div>
      )}

      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {aksaraSundaData.map((item, index) => {
          const aktif = diputar === index;
          return (
            <li key={item.latin}>
              <button
                onClick={() => (aktif ? berhenti() : ucapkan(item.latin, index))}
                aria-label={aktif ? `${tr('Hentikan', 'Eureunkeun')} ${item.latin}` : `${tr('Dengarkan', 'Dengekeun')} ${item.latin}`}
                className={`w-full panel flex flex-col items-center gap-1 py-5 transition-colors ${
                  aktif ? 'bg-kaca border-kunyit' : 'hover:border-kunyit'
                }`}
              >
                <span className={`aksara text-5xl leading-none ${aktif ? 'text-kunyit' : 'text-tarum'}`}>
                  {item.aksara}
                </span>
                <span className={`mt-2 font-display font-semibold text-lg ${aktif ? 'text-white' : 'text-teks'}`}>
                  {item.latin}
                </span>
                <span className={`inline-flex items-center gap-1.5 text-xs ${aktif ? 'text-white/80' : 'text-teks-redup'}`}>
                  {aktif ? (
                    <>
                      <Square className="w-3 h-3 fill-current" aria-hidden="true" />
                      {tr('Memutar', 'Keur diputer')}
                    </>
                  ) : (
                    <>
                      <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                      {tr('Dengarkan', 'Dengekeun')}
                    </>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <p className="mt-8 max-w-[70ch] text-sm text-teks-redup">
        {tr('Dengarkan beberapa kali, lalu ucapkan sendiri sebelum lanjut ke aksara berikutnya.', 'Dengekeun sababaraha kali, tuluy ucapkeun sorangan samemeh nuluykeun ka aksara satuluyna.')}
      </p>
    </div>
  );
}
