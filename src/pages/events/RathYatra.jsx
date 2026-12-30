import ArticlePage from '../../components/articles/ArticlePage';
import rows from '../../i18n/events/rath-yatra.json';
import { useTranslations } from '../../i18n/LanguageContext';

export default function RathYatra() {
  const t = useTranslations(rows);

  return (
    <ArticlePage
      path="/events/rath-yatra"
      docTitle="Rath Yatra: Indian Legacy | Biswajit Sarkar"
    >
      <p>
        {t(
          'For centuries, the magnificent Rath Yatra has inspired millions with its timeless message of faith, unity and compassion. Rooted in the sacred city of Puri, Odisha, this iconic festival celebrates the grand journey of Lord Jagannath, accompanied by Lord Balabhadra and Goddess Subhadra, as they ride out of the Jagannath Temple on towering wooden chariots to the Gundicha Temple. The procession symbolises that the Divine belongs to everyone, transcending barriers of caste, creed, nationality and social status.',
        )}
      </p>
      <p>
        {t(
          "Today, Rath Yatra has become a global celebration of India's rich spiritual and cultural heritage. From the grand avenue of Puri to vibrant processions across India and in countries around the world, millions gather to pull the beautifully crafted chariots, sing devotional hymns and celebrate the universal values of love, peace, harmony and service. More than a festival, Rath Yatra is a living tradition that welcomes people of every culture and faith to share in the spirit of togetherness, making it one of the world's most inspiring celebrations of humanity.",
        )}
      </p>
    </ArticlePage>
  );
}
