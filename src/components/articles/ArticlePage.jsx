import { Children, cloneElement } from 'react';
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
import ShareLinks from '../common/ShareLinks';
import HomeContact from '../home/HomeContact';
import Page from '../layout/Page';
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
   2. save a wide picture as public/images/<address>.webp, such as public/images/blogs/fifa.webp,
      and the picture for the lists in public/images/insights;
   3. write its page like the ones in src/pages/blogs, news or events. The <h2> headings placed
      directly inside ArticlePage become the list of contents. The page shows the title from the
      list, unless it has its own `heading`. */
export default function ArticlePage({ path, docTitle, description, heading, lead, children }) {
  const t = useTranslations(LABELS);
  const { lang } = useLanguage();
  const { id: list, items } = insights.find((group) => group.items.some(({ to }) => to === path));
  const { title, date } = items.find(({ to }) => to === path);
  const others = items.filter(({ to }) => to !== path).slice(0, 3);

  const contents = [];
  const parts = Children.toArray(children).map((part) => {
    if (part.type !== 'h2') return part;
    const id = `part-${contents.length + 1}`;
    contents.push({ id, text: part.props.children });
    return cloneElement(part, { id });
  });

  return (
    <Page title={docTitle} description={description ?? lead} styles={STYLES}>
      <article>
        <header className="page-top page-top--photo page-top--pale">
          <div>
            <h1 className="home-heading">{heading ?? t(title)}</h1>
            {lead && <p className="home-text">{lead}</p>}
            <time dateTime={date}>{longDate(date, lang)}</time>
          </div>
          <div className="top-photo is-wide">
            <img src={`/images${path}.webp`} alt="" />
          </div>
        </header>
        <div className={contents.length ? 'article-body' : 'article-body article-body--short'}>
          {contents.length > 0 && (
            <nav className="article-contents" aria-labelledby="contents-title">
              <h2 id="contents-title">{t('In this article')}</h2>
              <ol>
                {contents.map(({ id, text }) => (
                  <li key={id}>
                    <Link to={`#${id}`}>{text}</Link>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div>
            <div className="article-text">{parts}</div>
            <ShareLinks heading={t('Share this article')} title={docTitle} t={t} />
          </div>
        </div>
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
