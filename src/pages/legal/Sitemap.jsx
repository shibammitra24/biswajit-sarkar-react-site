import { Link } from 'react-router-dom';
import LegalPage from '../../components/legal/LegalPage';
import { insights } from '../../data/insights';
import { landmarkCases } from '../../data/landmarkCases';
import { exploreLinks, legalLinks, mainLinks, serviceLinks } from '../../data/navigation';
import homeRows from '../../i18n/home.json';
import legalRows from '../../i18n/legal.json';
import { useTranslations } from '../../i18n/LanguageContext';

const ROWS = [...homeRows, ...legalRows];
const withLabel = ({ to, title }) => ({ to, label: title });

/* The lists come from src/data, so new pages appear here by themselves. */
const GROUPS = [
  { title: 'Main pages', links: [...mainLinks, ...exploreLinks] },
  { title: 'Services', links: serviceLinks },
  { title: 'Landmark Cases', links: landmarkCases.map(withLabel) },
  ...insights.map(({ label, items }) => ({ title: label, links: items.map(withLabel) })),
  { title: 'Legal', links: legalLinks.filter(({ to }) => to !== '/sitemap') },
];

export default function Sitemap() {
  const t = useTranslations(ROWS);

  return (
    <LegalPage title={t('Sitemap')} lead={t('Every section of the website in one place.')}>
      <div className="sitemap">
        {GROUPS.map(({ title, links }) => (
          <section key={title}>
            <h2>{t(title)}</h2>
            <ul>
              {links.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to}>{t(label)}</Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </LegalPage>
  );
}
