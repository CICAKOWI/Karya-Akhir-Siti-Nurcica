import { Link } from 'react-router';
import { useBahasa } from '../i18n';

export function Footer() {
  const { t } = useBahasa();
  return (
    <footer className="bg-[#07121a] border-t border-garis text-white mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display font-bold text-lg">AksaraEdu Sunda</p>
          <p className="mt-2 text-sm text-white/70 max-w-sm">
            {t(
              'Situs belajar untuk mengenali dan membaca Aksara Sunda. Dibuat sebagai bagian dari skripsi di Universitas Pembangunan Jaya.',
              'Situs diajar pikeun mikawanoh jeung maca Aksara Sunda. Dijieun minangka bagian tina skripsi di Universitas Pembangunan Jaya.',
            )}
          </p>
        </div>

        <div>
          <p className="font-semibold text-sm text-kunyit">{t('Fitur', 'Fitur')}</p>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li><Link className="hover:text-white" to="/klasifikasi">Klasifikasi</Link></li>
            <li><Link className="hover:text-white" to="/transliterasi">Transliterasi</Link></li>
            <li><Link className="hover:text-white" to="/quiz">{t('Quiz', 'Kuis')}</Link></li>
            <li><Link className="hover:text-white" to="/flashcard">{t('Flashcard', 'Kartu hapalan')}</Link></li>
          </ul>
        </div>

        <div>
          <p className="font-semibold text-sm text-kunyit">{t('Penelitian', 'Panalungtikan')}</p>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li>{t('Model klasifikasi', 'Model klasifikasi')}: MobileNetV2</li>
            <li>{t('Pembanding', 'Pamadanan')}: EfficientNet-B0</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="max-w-6xl mx-auto px-4 sm:px-6 py-4 text-xs text-white/60">
          {t('Untuk keperluan akademik dan pembelajaran.', 'Pikeun kaperluan akademik jeung diajar.')}
        </p>
      </div>
    </footer>
  );
}
