import { Link } from 'react-router-dom';
import { insights } from '../../data/insights';
import homeRows from '../../i18n/home.json';
import labelRows from '../../i18n/articles.json';
import { useLanguage, useTranslations } from '../../i18n/LanguageContext';
import articlePagesCss from '../../styles/article-pages.css?inline';
import homeSectionsCss from '../../styles/home-sections.css?inline';
import mainPagesCss from '../../styles/main-pages.css?inline';
import pageBaseCss from '../../styles/page-base.css?inline';
import siteNavCss from '../../styles/site-nav.css?inline';
import { longDate } from '../../utils/dates';
import { coverOf } from '../../utils/images';
import ShareLinks from '../common/ShareLinks';
import HomeContact from '../home/HomeContact';
import Page from '../layout/Page';
import ArticleBody from './ArticleBody';
import ArticleList from './ArticleList';

const STYLES = [pageBaseCss, siteNavCss, homeSectionsCss, mainPagesCss, articlePagesCss];
const LABELS = [...homeRows, ...labelRows];

/* Heading and link of the list below the text, for each list in src/data/insights.js. */
const MORE = {
  blog: { heading: 'More articles', all: 'All articles', to: '/#articles' },
  news: { heading: 'More news', all: 'All news', to: '/#news' },
  events: { heading: 'More events', all: 'All events', to: '/#events' },
};

/* Layout of an article. To add one:
   1. add its address, date and title to src/data/insights.js, and its address to src/routes.js;
   2. save its picture as public/images/covers/<last part of the address>.svg, 1200 x 800, in the
      colours of the other covers;
   3. write its page like the ones in src/pages/blogs, news or events. The <h2> headings placed
      directly inside ArticlePage become the list of contents. The page shows the title from the
      list, unless it has its own `heading`. */
export default function ArticlePage({ path, description, heading, lead, children }) {
  const t = useTranslations(LABELS);
  const { lang } = useLanguage();
  const { id: list, items } = insights.find((group) => group.items.some(({ to }) => to === path));
  const { title, date } = items.find(({ to }) => to === path);
  const others = items.filter(({ to }) => to !== path).slice(0, 3);

  return (
    <Page title={t(title)} description={description ?? lead} styles={STYLES}>
      <article>
        <header className="page-top page-top--photo page-top--pale">
          <div>
            <h1 className="home-heading">{heading ?? t(title)}</h1>
            {lead && <p className="home-text">{lead}</p>}
            <time dateTime={date}>{longDate(date, lang)}</time>
          </div>
          <div className="top-photo is-wide">
            <img src={coverOf(path)} alt="" />
          </div>
        </header>
        <ArticleBody
          contentsTitle={t('In this article')}
          after={<ShareLinks heading={t('Share this article')} title={t(title)} t={t} />}
        >
          {children}
        </ArticleBody>
      </article>
      <section className="cases-section more-articles">
        <div className="cases-head">
          <h2 className="home-heading">{t(MORE[list].heading)}</h2>
          <Link to={MORE[list].to} className="home-link">
            {t(MORE[list].all)}
          </Link>
        </div>
        <ArticleList items={others} t={t} />
      </section>
      <HomeContact />
    </Page>
  );
}
