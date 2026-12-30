import ArticlePage from '../../components/articles/ArticlePage';
import rows from '../../i18n/events/janmashtami.json';
import { useTranslations } from '../../i18n/LanguageContext';

export default function Janmashtami() {
  const t = useTranslations(rows);

  return (
    <ArticlePage
      path="/events/janmashtami"
      docTitle="Celebrating the Birth of Lord Krishna | Biswajit Sarkar"
    >
      <p>
        {t(
          "Janmashtami celebrates the birth of Lord Krishna, one of the most beloved and revered figures in Indian tradition. Krishna was born at midnight in Mathura, in the prison where his parents, Devaki and Vasudeva, had been confined by Devaki's brother, King Kansa, whose cruelty had brought fear to the people.",
        )}
      </p>
      <p>
        {t(
          "It was foretold that Devaki's child would bring Kansa's tyranny to an end. When Krishna was born, a divine turn of events allowed Vasudeva to carry the newborn out of the prison to safety in Gokul. Despite the storm and the overflowing Yamuna, Vasudeva reached Gokul and entrusted Krishna to Nanda and Yashoda, where he grew up surrounded by love and affection.",
        )}
      </p>
      <p>
        {t(
          "Krishna's childhood in Gokul, full of innocence, mischief and joy, is remembered through countless traditions and celebrations. Dahi Handi, in particular, recalls his playful love of butter and the joyful spirit of his early years.",
        )}
      </p>
      <p>
        {t(
          "Today, Janmashtami is celebrated with prayers, bhajans, temple decorations and midnight festivities. More than a celebration of his birth, it is a reminder of Krishna's enduring message of courage, compassion, righteousness and faith.",
        )}
      </p>
      <h2>{t('Key Teachings and Significance of Janmashtami')}</h2>
      <p>
        {t(
          'The life and lessons of Lord Krishna inspire timeless principles for society, leadership and governance:',
        )}
      </p>
      <ul>
        <li>
          <strong>{t('Righteousness (Dharma):')}</strong>{' '}
          {t('Upholding duty, truth and moral principle, even in the face of daunting adversity.')}
        </li>
        <li>
          <strong>{t('Courage and Resilience:')}</strong>{' '}
          {t('Overcoming obstacles with patience, intellect and strategic clarity.')}
        </li>
        <li>
          <strong>{t('Detachment from Outcomes:')}</strong>{' '}
          {t(
            "As taught in the Bhagavad Gita, performing one's duty wholeheartedly without being bound by attachment to its results.",
          )}
        </li>
      </ul>
      <p><strong>
        {t(
          'Wishing everyone a very Happy Janmashtami. May Lord Krishna bless every home with happiness, peace, prosperity and hope.',
        )}
      </strong></p>
    </ArticlePage>
  );
}
