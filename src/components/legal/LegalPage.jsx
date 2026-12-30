import articlePagesCss from '../../styles/article-pages.css?inline';
import homeSectionsCss from '../../styles/home-sections.css?inline';
import legalPagesCss from '../../styles/legal-pages.css?inline';
import mainPagesCss from '../../styles/main-pages.css?inline';
import pageBaseCss from '../../styles/page-base.css?inline';
import siteNavCss from '../../styles/site-nav.css?inline';
import Page from '../layout/Page';

const STYLES = [pageBaseCss, siteNavCss, homeSectionsCss, mainPagesCss, articlePagesCss, legalPagesCss];

/* Layout of the terms, privacy, disclaimer and sitemap pages. */
export default function LegalPage({ title, lead, children }) {
  return (
    <Page title={title} description={lead} styles={STYLES}>
      <header className="page-top page-top--pale page-top--text">
        <div>
          <h1 className="home-heading">{title}</h1>
          <p className="home-text">{lead}</p>
        </div>
      </header>
      <main>{children}</main>
    </Page>
  );
}
