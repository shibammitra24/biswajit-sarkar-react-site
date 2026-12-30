import { Link } from 'react-router-dom';
import CasesArt from '../components/explore/CasesArt';
import HomeContact from '../components/home/HomeContact';
import Page from '../components/layout/Page';
import { landmarkCases } from '../data/landmarkCases';
import highlightRows from '../i18n/highlights.json';
import homeRows from '../i18n/home.json';
import { useTranslations } from '../i18n/LanguageContext';
import homeSectionsCss from '../styles/home-sections.css?inline';
import mainPagesCss from '../styles/main-pages.css?inline';
import pageBaseCss from '../styles/page-base.css?inline';
import practiceArtCss from '../styles/practice-art.css?inline';
import recordPagesCss from '../styles/record-pages.css?inline';
import siteNavCss from '../styles/site-nav.css?inline';

const TITLE = 'Landmark Cases of Biswajit Sarkar - IP Law Firm Kolkata';
const STYLES = [pageBaseCss, siteNavCss, homeSectionsCss, practiceArtCss, mainPagesCss, recordPagesCss];
const ROWS = [...homeRows, ...highlightRows];

export default function Highlights() {
  const t = useTranslations(ROWS);

  return (
    <Page title={TITLE} styles={STYLES} activePath="/highlights">
      <section className="page-top page-top--peach">
        <div>
          <h1 className="home-heading">{t('Landmark Cases')}</h1>
          <p className="home-text">
            {t('Our best-known cases, in which we secured trademark and copyright protection for our clients.')}
          </p>
          <div className="page-actions">
            <Link to="/contacts#query" className="home-btn">
              {t('Send a query')}
            </Link>
          </div>
        </div>
        <CasesArt />
      </section>
      <main className="case-rows">
        {landmarkCases.map(({ to, image, kind, title, text, wholeImage }) => (
          <article key={to}>
            <Link to={to} className={wholeImage ? 'case-picture is-whole' : 'case-picture'} tabIndex={-1}>
              <img src={image} alt="" loading="lazy" />
            </Link>
            <div>
              <h2 className="home-heading">{t(title)}</h2>
              <p className="case-kind">{t(kind)}</p>
              <p className="home-text">{t(text)}</p>
              <Link to={to} className="home-btn">
                {t('Read the case')}
              </Link>
            </div>
          </article>
        ))}
      </main>
      <HomeContact />
    </Page>
  );
}
