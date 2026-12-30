import { Link } from 'react-router-dom';
import ReferencesArt from '../components/explore/ReferencesArt';
import HomeContact from '../components/home/HomeContact';
import Page from '../components/layout/Page';
import rows from '../i18n/references.json';
import { useTranslations } from '../i18n/LanguageContext';
import homeSectionsCss from '../styles/home-sections.css?inline';
import mainPagesCss from '../styles/main-pages.css?inline';
import pageBaseCss from '../styles/page-base.css?inline';
import practiceArtCss from '../styles/practice-art.css?inline';
import recordPagesCss from '../styles/record-pages.css?inline';
import siteNavCss from '../styles/site-nav.css?inline';

const TITLE = 'References | Biswajit Sarkar';
const STYLES = [pageBaseCss, siteNavCss, homeSectionsCss, practiceArtCss, mainPagesCss, recordPagesCss];

const INSTITUTIONS = [
  { name: 'U.S. Consulate', place: 'Kolkata', status: 'Enlisted' },
  { name: 'British Deputy High Commission', place: 'Kolkata', status: 'Enlisted' },
  { name: 'French Trade Commission', place: 'Mumbai', status: 'Enlisted' },
  { name: 'Australian Trade Commission', place: 'New Delhi', status: 'Enlisted' },
  { name: 'State Bank of India', place: 'Eastern Zone', status: 'Enlisted' },
  { name: 'Indo German Chamber of Commerce', place: 'Kolkata', status: 'Member' },
];

export default function References() {
  const t = useTranslations(rows);

  return (
    <Page title={TITLE} styles={STYLES} activePath="/references">
      <section className="page-top page-top--pale">
        <div>
          <h1 className="home-heading">{t('References')}</h1>
          <p className="home-text">
            {t(
              'Diplomatic missions, trade commissions and a bank have enlisted our firm, and we are a member of the Indo German Chamber of Commerce.',
            )}
          </p>
          <div className="page-actions">
            <Link to="/contacts#query" className="home-btn">
              {t('Send a query')}
            </Link>
            <Link to="/about" className="home-link">
              {t('About the firm')}
            </Link>
          </div>
        </div>
        <ReferencesArt />
      </section>
      <main className="reference-section">
        <ul>
          {INSTITUTIONS.map(({ name, place, status }) => (
            <li key={name}>
              <h2>{t(name)}</h2>
              <p>{t(place)}</p>
              <p className="reference-status">{t(status)}</p>
            </li>
          ))}
        </ul>
      </main>
      <HomeContact />
    </Page>
  );
}
