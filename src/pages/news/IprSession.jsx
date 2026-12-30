import ArticlePage from '../../components/articles/ArticlePage';
import rows from '../../i18n/news/ipr-session.json';
import { useTranslations } from '../../i18n/LanguageContext';

export default function IprSession() {
  const t = useTranslations(rows);

  return (
    <ArticlePage
      path="/news/ipr-session"
      docTitle="Session on Current Challenges in Intellectual Property Rights | Biswajit Sarkar"
    >
      <p>
        {t('We are pleased to announce an Interactive Session on')}{' '}
        <strong>{`"${t('Current Challenges in Intellectual Property Rights (IPR)')}"`}</strong>
        {t(
          ', organised in collaboration with the Department of International Relations, Jadavpur University.',
        )}
      </p>
      <p>
        {t(
          'The session will feature distinguished speakers and legal experts who will delve into emerging paradigms, legal friction points, and operational challenges within the evolving domain of intellectual property law in India and internationally.',
        )}
      </p>
      <h2>{t('Event Overview & Objectives')}</h2>
      <p>
        {t(
          'Rapid technological advancement, cross-border digital commerce, and artificial intelligence have introduced complex questions regarding patentability, copyright ownership, and trademark protection. This interactive forum aims to provide students, researchers, academics, and legal professionals with deep, actionable insights into modern IP management.',
        )}
      </p>
      <h2>{t('Key Discussion Topics')}</h2>
      <ul>
        <li>
          <strong>{t('AI and Intellectual Property:')}</strong>{' '}
          {t(
            'Examining inventorship, authorship, and algorithmic copyright infringement under current legal frameworks.',
          )}
        </li>
        <li>
          <strong>{t('Digital Trade & Cross-Border Enforcement:')}</strong>{' '}
          {t(
            'Navigating global IP protection, Madrid Protocol registrations, and international jurisdiction challenges.',
          )}
        </li>
        <li>
          <strong>{t('Patents in Emerging Technologies:')}</strong>{' '}
          {t(
            'Balancing technological innovation with statutory patentability criteria, novelty standards, and inventive step requirements.',
          )}
        </li>
        <li>
          <strong>{t('Protection of Traditional Knowledge & GI:')}</strong>{' '}
          {t(
            'Strategies for preserving cultural heritage, Geographical Indications, and community IP rights.',
          )}
        </li>
      </ul>
      <h2>{t('Session Details')}</h2>
      <dl className="case-facts">
        <div>
          <dt>{t('Collaborating Institution:')}</dt>
          <dd>{t('Department of International Relations, Jadavpur University')}</dd>
        </div>
        <div>
          <dt>{t('Lead Speaker:')}</dt>
          <dd>{t('Mr. Biswajit Sarkar (Advocate & IP Attorney)')}</dd>
        </div>
        <div>
          <dt>{t('Date:')}</dt>
          <dd>{t('July 23, 2026')}</dd>
        </div>
      </dl>
    </ArticlePage>
  );
}
