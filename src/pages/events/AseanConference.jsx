import ArticlePage from '../../components/articles/ArticlePage';
import rows from '../../i18n/events/asean-conference.json';
import { useTranslations } from '../../i18n/LanguageContext';

export default function AseanConference() {
  const t = useTranslations(rows);

  return (
    <ArticlePage
      path="/events/asean-conference"
      docTitle="ASEAN IPA Conference 2026 | Biswajit Sarkar"
    >
      <p>
        {t(
          'In another milestone for the firm, Biswajit Sarkar, Advocates – IP Attorneys, has received a prestigious invitation from the ASEAN Intellectual Property Association (Thailand Group) to take part in the 2026 ASEAN IPA Annual General Meeting & Conference, to be held on 27–28 March 2026 in Phuket, Thailand.',
        )}
      </p>
      <p>
        {t(
          'Mr. Biswajit Sarkar, Senior IP Attorney, will represent the firm, bringing his depth of expertise to engage with leading intellectual property professionals from across the ASEAN region and beyond.',
        )}
      </p>
      <p>
        {t(
          "The invitation reflects the firm's growing standing in the global intellectual property community and opens valuable opportunities for collaboration, knowledge exchange and the strengthening of cross-border legal networks.",
        )}
      </p>
      <dl className="case-facts">
        <div>
          <dt>{t('Event:')}</dt>
          <dd>{t('2026 ASEAN IPA Annual General Meeting & Conference')}</dd>
        </div>
        <div>
          <dt>{t('Organiser:')}</dt>
          <dd>{t('ASEAN Intellectual Property Association (Thailand Group)')}</dd>
        </div>
        <div>
          <dt>{t('Dates:')}</dt>
          <dd>{t('27–28 March 2026')}</dd>
        </div>
        <div>
          <dt>{t('Venue:')}</dt>
          <dd>{t('Phuket, Thailand')}</dd>
        </div>
        <div>
          <dt>{t('Representing the firm:')}</dt>
          <dd>{t('Mr. Biswajit Sarkar, Senior IP Attorney')}</dd>
        </div>
      </dl>
    </ArticlePage>
  );
}
