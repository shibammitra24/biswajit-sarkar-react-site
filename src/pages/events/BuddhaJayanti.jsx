import ArticlePage from '../../components/articles/ArticlePage';
import rows from '../../i18n/events/buddha-jayanti.json';
import { useTranslations } from '../../i18n/LanguageContext';

export default function BuddhaJayanti() {
  const t = useTranslations(rows);

  return (
    <ArticlePage
      path="/events/buddha-jayanti"
      docTitle="Lord Buddha Jayanti | Biswajit Sarkar"
    >
      <p>
        {t(
          'Gautama Buddha was born Siddhartha Gautama in Lumbini, in present-day Nepal. A prince, he left his royal life to seek the truth about human suffering. After years of meditation, he attained enlightenment under the Bodhi Tree at Bodh Gaya and became known as the Buddha, "the Enlightened One".',
        )}
      </p>
      <p>
        {t(
          'Buddha Jayanti, also known as Buddha Purnima or Vesak, commemorates his birth, his enlightenment and his passing into parinirvana. It reminds us to live with peace, kindness and wisdom, and to follow a path of compassion and harmony.',
        )}
      </p>
    </ArticlePage>
  );
}
