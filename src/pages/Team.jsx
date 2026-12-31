import { Link } from 'react-router-dom';
import LinkedInLink from '../components/common/LinkedInLink';
import HomeContact from '../components/home/HomeContact';
import Page from '../components/layout/Page';
import TeamArt from '../components/team/TeamArt';
import TeamDirectory from '../components/team/TeamDirectory';
import { FOUNDER_LINKEDIN } from '../data/linkedin';
import rows from '../i18n/team.json';
import { useTranslations } from '../i18n/LanguageContext';
import homeSectionsCss from '../styles/home-sections.css?inline';
import mainPagesCss from '../styles/main-pages.css?inline';
import pageBaseCss from '../styles/page-base.css?inline';
import practiceArtCss from '../styles/practice-art.css?inline';
import siteNavCss from '../styles/site-nav.css?inline';

const STYLES = [pageBaseCss, siteNavCss, homeSectionsCss, practiceArtCss, mainPagesCss];

export default function Team() {
  const t = useTranslations(rows);

  return (
    <Page title={t('Our team')} styles={STYLES} activePath="/team">
      <section className="page-top page-top--peach page-top--floor">
        <div>
          <h1 className="home-heading">{t('Our team')}</h1>
          <p className="home-text">
            {t(
              'Our patent, legal and management team works from Kolkata, London and New York. The firm is led by its founder, Biswajit Sarkar.',
            )}
          </p>
          <div className="page-actions">
            <Link to="/contacts" className="home-btn">
              {t('Contact us')}
            </Link>
            <Link to="/career" className="home-link">
              {t('Join our team')}
            </Link>
          </div>
        </div>
        <TeamArt />
      </section>

      <main>
        <section className="intro-section intro-section--founder">
          <div className="intro-photo">
            <img src="/images/about-hd.webp" alt="Biswajit Sarkar speaking into a microphone" />
          </div>
          <div className="intro-text">
            <h2 className="home-heading">Biswajit Sarkar</h2>
            <p className="founder-role">{t('Founder and Principal')}</p>
            <p className="home-text">
              {t(
                "Biswajit Sarkar founded the firm in 1990 and has led it for over three decades, with a practice covering patents, trademarks, copyright and designs. The team has handled landmark cases such as the trademark for the address '6 Ballygunge Place' and the copyright of the Missionaries of Charity.",
              )}
            </p>
            <div className="page-actions">
              <Link to="/about" className="home-btn">
                {t('About the firm')}
              </Link>
              <LinkedInLink href={FOUNDER_LINKEDIN} name="Biswajit Sarkar" />
            </div>
          </div>
        </section>
        <TeamDirectory />
      </main>
      <HomeContact />
    </Page>
  );
}
