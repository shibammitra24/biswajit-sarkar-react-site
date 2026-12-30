import { useLayoutEffect } from 'react';
import langSwitcherCss from '../../styles/lang-switcher.css?inline';
import footerCss from '../../styles/site-footer.css?inline';
import useScrollReveal from '../../hooks/useScrollReveal';
import { useTranslations } from '../../i18n/LanguageContext';
import Footer from './Footer';
import Nav from './Nav';
import SiteGrid from './SiteGrid';

const FIRM = 'Biswajit Sarkar, IP Attorneys';
const HOME_TITLE = 'Biswajit Sarkar | IP Law Firm in Kolkata, India'; // the same as in index.html

/**
 * Shell shared by every page: head tags, page styles, navigation and footer.
 *
 * title       name of the page, already translated. The browser tab shows it before the name of
 *             the firm. The home page has none.
 * styles      CSS strings, in cascade order. They live in a <style> element that is
 *             removed with the page, because pages reuse the same class names with
 *             different rules.
 * nav         'overlay' (transparent, turns white on scroll), 'solid' or 'plain'
 * activePath  sidebar link to highlight
 * grid        show the vertical guide lines; 'below-hero' hides them over the hero
 */
export default function Page({
  title,
  description,
  styles,
  bodyClass = '',
  nav = 'plain',
  activePath,
  grid = false,
  children,
}) {
  const t = useTranslations();

  /* The title in index.html is for the time before the first page is ready. */
  useLayoutEffect(() => document.getElementById('first-title')?.remove(), []);

  useLayoutEffect(() => {
    const names = bodyClass.split(' ').filter(Boolean);
    document.body.classList.add(...names);
    return () => document.body.classList.remove(...names);
  }, [bodyClass]);

  useScrollReveal();

  return (
    <>
      <title>{title ? `${title} | ${FIRM}` : t(HOME_TITLE)}</title>
      {description && <meta name="description" content={description} />}
      <style>{[...styles, langSwitcherCss, footerCss].join('\n')}</style>
      {grid && <SiteGrid hideOverHero={grid === 'below-hero'} />}
      <Nav variant={nav} activePath={activePath} />
      {children}
      <Footer />
    </>
  );
}
