import { Link } from 'react-router-dom';
import HomeClients from '../components/home/HomeClients';
import HomeHero from '../components/home/HomeHero';
import Insights from '../components/home/Insights';
import LandmarkCases from '../components/home/LandmarkCases';
import Page from '../components/layout/Page';
import PracticeAreas from '../components/home/PracticeAreas';
import Testimonials from '../components/home/Testimonials';
import rows from '../i18n/home.json';
import { useTranslations } from '../i18n/LanguageContext';
import { hideBrokenImage } from '../utils/images';
import explorePageCss from '../styles/explore-page.css?inline';
import homeHeroCss from '../styles/home-hero.css?inline';
import homePageCss from '../styles/home-page.css?inline';
import homeSectionsCss from '../styles/home-sections.css?inline';
import pageCss from '../styles/pages/home.css?inline';
import practiceArtCss from '../styles/practice-art.css?inline';
import siteNavCss from '../styles/site-nav.css?inline';

const TITLE = 'Biswajit Sarkar';
const STYLES = [pageCss, siteNavCss, explorePageCss, homePageCss, homeSectionsCss, practiceArtCss, homeHeroCss];

/* Services linked inside the "Who we are" text, in the order they are mentioned. */
const INTRO_LINKS = [
  '/services/trademark',
  '/services/patent',
  '/services/copyright',
  '/services/industrial-design',
];

/* Turns each [phrase in brackets] into a link, so translators can place the links in a sentence. */
const withLinks = (text, links) =>
  text.split(/\[(.+?)\]/).map((part, i) =>
    i % 2 ? (
      <Link key={i} to={links[(i - 1) / 2]}>
        {part}
      </Link>
    ) : (
      part
    ),
  );

export default function Home() {
  const t = useTranslations(rows);

  return (
    <Page title={TITLE} styles={STYLES} bodyClass="nav-hero-gradient" nav="overlay" activePath="/">
      <HomeHero />

      {/* WHO WE ARE */}
      <section className="intro-section">
        <div className="intro-text">
          <h2 className="home-heading">{t('A full-service law firm in India with a global practice')}</h2>
          <p className="home-text">
            {withLinks(
              t(
                'We are a patent and trademark attorney firm, established in Kolkata in 1990, with a record of landmark cases in trademark and copyright law. We handle [trademark registration], [patent registration], [copyright registration] and [design registration] in India, as well as IP litigation.',
              ),
              INTRO_LINKS,
            )}
          </p>
          <p className="home-text">
            {t(
              'To meet the needs of clients around the world, we have grown into a full-service international law firm. Our work also covers corporate law, maritime law, international trade disputes, arbitration and commercial litigation.',
            )}
          </p>
          <Link to="/about" className="home-btn">
            {t('About Us')}
          </Link>
        </div>
        <div className="intro-photo">
          <img
            src="/images/about1.jpg"
            alt="Biswajit Sarkar receiving an award"
            loading="lazy"
            onError={hideBrokenImage}
          />
        </div>
      </section>

      {/* FOUNDER */}
      <section className="intro-section intro-section--founder">
        <div className="intro-photo">
          <img
            src="/images/about-hd.webp"
            alt="Biswajit Sarkar speaking into a microphone"
            loading="lazy"
            onError={hideBrokenImage}
          />
        </div>
        <div className="intro-text">
          <h2 className="home-heading">{t('Led by founder Biswajit Sarkar since 1990')}</h2>
          <p className="home-text">
            {t(
              "Biswajit Sarkar founded the firm in 1990 and has led its intellectual property practice for over three decades. The team has handled landmark matters, including the trademark for the address '6 Ballygunge Place' and copyright protection for the Missionaries of Charity.",
            )}
          </p>
          <Link to="/team" className="home-btn">
            {t('Meet the team')}
          </Link>
        </div>
      </section>

      {/* MIDDLE SECTION */}
      <main className="middle-section">
        <div className="middle-inner">
          <LandmarkCases />
          <PracticeAreas />
        </div>
      </main>

      {/* CLIENTS */}
      <HomeClients />

      {/* TESTIMONIALS */}
      <Testimonials />

      {/* BLOGS */}
      <Insights />
    </Page>
  );
}
