import { Link } from 'react-router-dom';
import { practiceAreas } from '../../data/practiceAreas';
import homeRows from '../../i18n/home.json';
import { useTranslations } from '../../i18n/LanguageContext';
import homeSectionsCss from '../../styles/home-sections.css?inline';
import pageBaseCss from '../../styles/page-base.css?inline';
import practiceArtCss from '../../styles/practice-art.css?inline';
import servicesCss from '../../styles/services.css?inline';
import siteNavCss from '../../styles/site-nav.css?inline';
import HomeContact from '../home/HomeContact';
import PracticeArt from '../home/PracticeArt';
import Page from '../layout/Page';
import ServiceTopics from './ServiceTopics';

const STYLES = [pageBaseCss, siteNavCss, homeSectionsCss, practiceArtCss, servicesCss];

/* Every service page: the same drawing and text as on the home page, then its topics.
   path: address of the page. content: from src/data/services. rows: its translations. */
export default function ServicePage({ path, content, rows }) {
  const t = useTranslations(rows);
  const tHome = useTranslations(homeRows);
  const area = practiceAreas.find(({ to }) => to === path);
  const others = practiceAreas.filter(({ to }) => to !== path);

  return (
    <Page title={content.docTitle} styles={STYLES} activePath={path}>
      <section className={`service-top practice-${area.id}`}>
        <div>
          <h1 className="home-heading">{t(content.title)}</h1>
          <p className="service-covers">{tHome(area.covers)}</p>
          <p className="home-text">{tHome(area.text)}</p>
          <Link to="/contacts#query" className="home-btn">
            {tHome('Send a query')}
          </Link>
        </div>
        <PracticeArt key={area.id} area={area.id} t={tHome} />
      </section>
      <main>
        <p className="service-about">{t(content.intro)}</p>
        <ServiceTopics topics={content.topics} t={t} />
        <nav className="service-others" aria-labelledby="other-services">
          <h2 className="home-heading" id="other-services">
            {t('Other services')}
          </h2>
          <ul>
            {others.map(({ id, to, title }) => (
              <li key={id}>
                <Link to={to}>{tHome(title)}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>
      <HomeContact />
    </Page>
  );
}
