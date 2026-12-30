import ArticlePage from '../../components/articles/ArticlePage';
import rows from '../../i18n/events/amsterdam-conference.json';
import { useTranslations } from '../../i18n/LanguageContext';

export default function AmsterdamConference() {
  const t = useTranslations(rows);

  return (
    <ArticlePage
      path="/events/amsterdam-conference"
      docTitle="Amsterdam IP Conference 2026 | Biswajit Sarkar"
    >
      <p>
        {t(
          'Leading IP law firm Biswajit Sarkar, Advocates – IP Attorneys, to join global deliberations at the Amsterdam IP Conference 2026.',
        )}
      </p>
    </ArticlePage>
  );
}
