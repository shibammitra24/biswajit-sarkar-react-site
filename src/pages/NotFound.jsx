import { Link } from 'react-router-dom';
import AnimatedArt from '../components/common/AnimatedArt';
import Page from '../components/layout/Page';
import rows from '../i18n/not-found.json';
import { useTranslations } from '../i18n/LanguageContext';
import homeSectionsCss from '../styles/home-sections.css?inline';
import mainPagesCss from '../styles/main-pages.css?inline';
import notFoundCss from '../styles/not-found.css?inline';
import pageBaseCss from '../styles/page-base.css?inline';
import practiceArtCss from '../styles/practice-art.css?inline';
import siteNavCss from '../styles/site-nav.css?inline';

const STYLES = [pageBaseCss, siteNavCss, homeSectionsCss, practiceArtCss, mainPagesCss, notFoundCss];

export default function NotFound() {
  const t = useTranslations(rows);

  return (
    <Page title="Page not found | Biswajit Sarkar" styles={STYLES}>
      <section className="page-top page-top--peach">
        <div>
          <h1 className="home-heading">{t('Page not found')}</h1>
          <p className="home-text">
            {t('The page you were looking for has moved or no longer exists.')}
          </p>
          <div className="page-actions">
            <Link to="/" className="home-btn">
              {t('Back to home')}
            </Link>
          </div>
        </div>
        {/* A magnifying glass looks over an empty page. */}
        <AnimatedArt>
          <path d="M170 40H400L470 110V420H170Z" fill="#fff" />
          <path d="M400 40V110H470Z" fill="#cfe3fd" />
          <text x="320" y="262" className="not-found-number">
            404
          </text>
          <g className="not-found-glass">
            <path d="M471 351L545 425" stroke="#ff7a30" strokeWidth="30" strokeLinecap="round" />
            <circle cx="410" cy="290" r="82" fill="#cfe3fd" fillOpacity="0.55" stroke="#133c6e" strokeWidth="18" />
          </g>
        </AnimatedArt>
      </section>
    </Page>
  );
}
