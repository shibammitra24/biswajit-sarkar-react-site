import { Link } from 'react-router-dom';
import { landmarkCases } from '../../data/landmarkCases';
import homeRows from '../../i18n/home.json';
import labelRows from '../../i18n/landmark-cases/labels.json';
import { useTranslations } from '../../i18n/LanguageContext';
import articlePagesCss from '../../styles/article-pages.css?inline';
import homeSectionsCss from '../../styles/home-sections.css?inline';
import mainPagesCss from '../../styles/main-pages.css?inline';
import pageBaseCss from '../../styles/page-base.css?inline';
import siteNavCss from '../../styles/site-nav.css?inline';
import ShareLinks from '../common/ShareLinks';
import HomeContact from '../home/HomeContact';
import Page from '../layout/Page';

const STYLES = [pageBaseCss, siteNavCss, homeSectionsCss, mainPagesCss, articlePagesCss];
const LABELS = [...homeRows, ...labelRows];

/* Layout of a landmark case. To add one:
   1. add its address, picture, title and short text to src/data/landmarkCases.js, and its address
      to src/routes.js;
   2. write its page like the ones in src/pages/landmark-cases.
   content: { docTitle, colour, lead, service, imageAlt, facts, sections }. colour: peach, blue or
   pale. rows: translations of the content. */
export default function CasePage({ path, content, rows }) {
  const t = useTranslations(rows);
  const tLabel = useTranslations(LABELS);
  const { title, image, wholeImage } = landmarkCases.find(({ to }) => to === path);
  const others = landmarkCases.filter(({ to }) => to !== path).slice(0, 2);

  return (
    <Page title={tLabel(content.docTitle)} description={content.lead} styles={STYLES} activePath="/highlights">
      <section className={`page-top page-top--photo page-top--${content.colour}`}>
        <div>
          <h1 className="home-heading">{tLabel(title)}</h1>
          <p className="home-text">{t(content.lead)}</p>
          <div className="page-actions">
            <Link to="/contacts#query" className="home-btn">
              {tLabel('Send a query')}
            </Link>
            <Link to={content.service.to} className="home-link">
              {tLabel(content.service.label)}
            </Link>
          </div>
        </div>
        <div className={wholeImage ? 'top-photo is-whole' : 'top-photo'}>
          <img src={image} alt={t(content.imageAlt)} />
        </div>
      </section>
      <main>
        <div className="case-detail">
          <dl className="case-facts">
            {content.facts.map(([label, value]) => (
              <div key={label}>
                <dt>{tLabel(label)}</dt>
                <dd>{t(value)}</dd>
              </div>
            ))}
          </dl>
          <div className="case-story">
            {content.sections.map(({ heading, text }) => (
              <section key={heading}>
                <h2>{t(heading)}</h2>
                <p className="home-text">{t(text)}</p>
              </section>
            ))}
            <ShareLinks heading={tLabel('Share this case')} title={tLabel(content.docTitle)} t={tLabel} />
          </div>
        </div>
        <section className="cases-section other-cases">
          <div className="cases-head">
            <h2 className="home-heading">{tLabel('Other landmark cases')}</h2>
            <Link to="/highlights" className="home-link">
              {tLabel('All landmark cases')}
            </Link>
          </div>
          <ul className="cases-list">
            {others.map((other) => (
              <li key={other.to}>
                <Link to={other.to} className="case-item">
                  <span className={other.wholeImage ? 'case-photo is-whole' : 'case-photo'}>
                    <img src={other.image} alt="" loading="lazy" />
                  </span>
                  <h3>{tLabel(other.title)}</h3>
                  <p className="home-text">{tLabel(other.text)}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <HomeContact />
    </Page>
  );
}
