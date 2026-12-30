import { Link } from 'react-router-dom';
import ClientLogos from '../components/clients/ClientLogos';
import ClientsArt from '../components/explore/ClientsArt';
import ClientNumbers from '../components/home/ClientNumbers';
import HomeContact from '../components/home/HomeContact';
import Page from '../components/layout/Page';
import { sectors } from '../data/sectors';
import clientRows from '../i18n/clients.json';
import homeRows from '../i18n/home.json';
import { useTranslations } from '../i18n/LanguageContext';
import homeSectionsCss from '../styles/home-sections.css?inline';
import mainPagesCss from '../styles/main-pages.css?inline';
import pageBaseCss from '../styles/page-base.css?inline';
import practiceArtCss from '../styles/practice-art.css?inline';
import recordPagesCss from '../styles/record-pages.css?inline';
import siteNavCss from '../styles/site-nav.css?inline';

const TITLE = 'Our Clientele | Biswajit Sarkar';
const STYLES = [pageBaseCss, siteNavCss, homeSectionsCss, practiceArtCss, mainPagesCss, recordPagesCss];
const ROWS = [...homeRows, ...clientRows];

export default function Clients() {
  const t = useTranslations(ROWS);

  return (
    <Page title={TITLE} styles={STYLES} activePath="/clients">
      <section className="page-top page-top--blue">
        <div>
          <h1 className="home-heading">{t('Our clients')}</h1>
          <p className="home-text">
            {t(
              'We work with businesses in hospitality, food and beverage, education, pharmaceuticals, technology and manufacturing.',
            )}
          </p>
          <div className="page-actions">
            <Link to="/contacts#query" className="home-btn">
              {t('Send a query')}
            </Link>
            <Link to="/testimonials" className="home-link">
              {t('What our clients say')}
            </Link>
          </div>
        </div>
        <ClientsArt />
      </section>
      <main>
        <section className="clientele-section">
          <h2 className="home-heading">{t('We represent clients in India and abroad')}</h2>
          <ClientNumbers />
          <ClientLogos t={t} />
        </section>
        <section className="sectors-section">
          <h2 className="home-heading">{t('Clients by sector')}</h2>
          <ul className="sectors-list">
            {sectors.map(({ name, clients }) => (
              <li key={name}>
                <h3>{t(name)}</h3>
                <ul>
                  {clients.map((client) => (
                    <li key={client}>{t(client)}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <HomeContact />
    </Page>
  );
}
