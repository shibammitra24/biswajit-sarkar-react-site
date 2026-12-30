import { Link } from 'react-router-dom';
import OfficeGlobe from '../components/about/OfficeGlobe';
import HomeContact from '../components/home/HomeContact';
import Page from '../components/layout/Page';
import rows from '../i18n/about.json';
import { useTranslations } from '../i18n/LanguageContext';
import homeSectionsCss from '../styles/home-sections.css?inline';
import mainPagesCss from '../styles/main-pages.css?inline';
import pageBaseCss from '../styles/page-base.css?inline';
import practiceArtCss from '../styles/practice-art.css?inline';
import siteNavCss from '../styles/site-nav.css?inline';

const TITLE = 'About Us | Biswajit Sarkar';
const STYLES = [pageBaseCss, siteNavCss, homeSectionsCss, practiceArtCss, mainPagesCss];

const FIGURES = [
  { value: '1990', label: 'Year the firm was founded' },
  { value: '3,000+', label: 'Clients served' },
  { value: '315', label: 'Clients based outside India' },
  { value: '9', label: 'Cities with an office' },
];

const REASONS = [
  {
    title: 'A team for each field',
    text: 'We have separate teams for patents, trademarks, copyright and corporate law, so your case goes to people who know the subject.',
  },
  {
    title: 'Clear timelines',
    text: 'We work to agreed timelines and keep track of the deadlines for your filings and renewals.',
  },
  {
    title: 'Practical advice',
    text: 'We give legal advice that you can act on, aimed at a workable solution for your business.',
  },
  {
    title: 'Teamwork',
    text: 'Our lawyers, patent advisors and managers work together on your case.',
  },
  {
    title: 'International reach',
    text: 'With offices in India, the United States, the United Kingdom, Canada and Italy, we take on cases worldwide.',
  },
];

export default function About() {
  const t = useTranslations(rows);

  return (
    <Page title={TITLE} styles={STYLES} activePath="/about">
      <section className="page-top page-top--blue">
        <div>
          <h1 className="home-heading">{t('An intellectual property law firm since 1990')}</h1>
          <p className="home-text">
            {t(
              'We register and defend patents, trademarks, copyright and designs, and advise businesses on corporate law. Our head office is in Kolkata, and we work for clients in India and abroad.',
            )}
          </p>
          <div className="page-actions">
            <Link to="/team" className="home-btn">
              {t('Meet the team')}
            </Link>
            <Link to="/contacts" className="home-link">
              {t('Contact us')}
            </Link>
          </div>
        </div>
        <OfficeGlobe />
      </section>

      <main>
        <section className="intro-section">
          <div className="intro-photo">
            <img src="/images/about1.jpg" alt="Biswajit Sarkar receiving an award" loading="lazy" />
          </div>
          <div className="intro-text">
            <h2 className="home-heading">{t('Our story')}</h2>
            <p className="home-text">
              {t(
                'Biswajit Sarkar founded the firm in Kolkata in 1990 to practise intellectual property law. Our work has since grown to include corporate affairs, international trade and information technology.',
              )}
            </p>
            <p className="home-text">
              {t(
                'We are empanelled with the U.S. Consulate in Kolkata, the British Deputy High Commission in Kolkata and the French Trade Commission in Mumbai. We also work with national and international chambers of commerce.',
              )}
            </p>
            <div className="page-actions">
              <Link to="/references" className="home-link">
                {t('References')}
              </Link>
              <Link to="/#expertise" className="home-link">
                {t('Our practice areas')}
              </Link>
            </div>
          </div>
        </section>

        <section className="figures-section" aria-labelledby="figures">
          <h2 className="home-heading" id="figures">
            {t('The firm in numbers')}
          </h2>
          <ul className="number-tiles">
            {FIGURES.map(({ value, label }) => (
              <li key={label}>
                <span>{t(label)}</span>
                <strong>{value}</strong>
              </li>
            ))}
          </ul>
        </section>

        <section className="reasons-section">
          <h2 className="home-heading">{t('Why clients choose us')}</h2>
          <ul>
            {REASONS.map(({ title, text }) => (
              <li key={title}>
                <h3>{t(title)}</h3>
                <p className="home-text">{t(text)}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <HomeContact />
    </Page>
  );
}
