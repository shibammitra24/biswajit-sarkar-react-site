import { Link } from 'react-router-dom';
import LetterArt from '../components/explore/LetterArt';
import HomeContact from '../components/home/HomeContact';
import Stamp from '../components/home/Stamp';
import Page from '../components/layout/Page';
import { testimonials } from '../data/testimonials';
import homeRows from '../i18n/home.json';
import { useTranslations } from '../i18n/LanguageContext';
import testimonialRows from '../i18n/testimonials.json';
import homeSectionsCss from '../styles/home-sections.css?inline';
import mainPagesCss from '../styles/main-pages.css?inline';
import pageBaseCss from '../styles/page-base.css?inline';
import practiceArtCss from '../styles/practice-art.css?inline';
import recordPagesCss from '../styles/record-pages.css?inline';
import siteNavCss from '../styles/site-nav.css?inline';

const TITLE = 'Testimonials By Our Trusted Clientele | Biswajit Sarkar';
const STYLES = [pageBaseCss, siteNavCss, homeSectionsCss, practiceArtCss, mainPagesCss, recordPagesCss];
const ROWS = [...homeRows, ...testimonialRows];

export default function Testimonials() {
  const t = useTranslations(ROWS);

  return (
    <Page title={TITLE} styles={STYLES} activePath="/testimonials">
      <section className="page-top page-top--blue">
        <div>
          <h1 className="home-heading">{t('What our clients say')}</h1>
          <p className="home-text">
            {t(
              'We have worked for more than 3,000 clients in 15 countries, including companies, individuals, NGOs and diplomatic missions.',
            )}
          </p>
          <div className="page-actions">
            <Link to="/contacts#query" className="home-btn">
              {t('Send a query')}
            </Link>
            <Link to="/clients" className="home-link">
              {t('See our clients')}
            </Link>
          </div>
        </div>
        <LetterArt />
      </section>
      <main className="notes-section">
        {testimonials.map(({ name, role, quote, stamp }) => (
          <figure key={name}>
            <Stamp picture={stamp} />
            <blockquote>{t(quote)}</blockquote>
            <figcaption>
              <strong>{name}</strong>
              {t(role)}
            </figcaption>
          </figure>
        ))}
      </main>
      <HomeContact />
    </Page>
  );
}
