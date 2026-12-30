import { useState } from 'react';
import { Link } from 'react-router-dom';
import ApplicationForm from '../components/career/ApplicationForm';
import CareerArt from '../components/explore/CareerArt';
import Page from '../components/layout/Page';
import { interns } from '../data/interns';
import rows from '../i18n/career.json';
import { useTranslations } from '../i18n/LanguageContext';
import homeSectionsCss from '../styles/home-sections.css?inline';
import mainPagesCss from '../styles/main-pages.css?inline';
import pageBaseCss from '../styles/page-base.css?inline';
import practiceArtCss from '../styles/practice-art.css?inline';
import recordPagesCss from '../styles/record-pages.css?inline';
import siteNavCss from '../styles/site-nav.css?inline';

const TITLE = 'Internship in IP Law Firm in India | Career Opportunities at Biswajit Sarkar';
const STYLES = [pageBaseCss, siteNavCss, homeSectionsCss, practiceArtCss, mainPagesCss, recordPagesCss];
const GUIDE = 'https://www.icsi.edu/media/webmodules/FINAL_IPR&LP_BOOK_10022020.pdf';

const initials = (name) => name.split(' ').map((word) => word[0]).filter((_, i, all) => i === 0 || i === all.length - 1).join('');

export default function Career() {
  const t = useTranslations(rows);
  const [type, setType] = useState('Internship');

  return (
    <Page
      title={TITLE}
      description="Explore exciting career opportunities with an internship in an IP law firm in India at Biswajit Sarkar. Gain valuable experience in intellectual property law and advance your legal career."
      styles={STYLES}
      activePath="/career"
    >
      <section className="page-top page-top--pale">
        <div>
          <h1 className="home-heading">{t('Jobs and internships')}</h1>
          <p className="home-text">
            {t('We train and hire students, graduates and young professionals in intellectual property law.')}
          </p>
          <div className="page-actions">
            <Link to="#apply" className="home-btn" onClick={() => setType('Internship')}>
              {t('Apply for an internship')}
            </Link>
            <Link to="#apply" className="home-link" onClick={() => setType('Job')}>
              {t('Apply for a job')}
            </Link>
          </div>
        </div>
        <CareerArt t={t} />
      </section>

      <main>
        <section className="internship-section">
          <h2 className="home-heading">{t('What interns do')}</h2>
          <div>
            <p className="home-text">
              {t(
                'Interns work on real cases with our attorneys. They learn how patents, trademarks and copyright are registered and defended in India, and how legal procedures work.',
              )}
            </p>
            <p className="home-text">
              {t('Our team guides every intern throughout the internship.')}
            </p>
            <div className="page-actions">
              <Link to="/team" className="home-link">
                {t('Meet the team')}
              </Link>
              <a href={GUIDE} target="_blank" rel="noopener" className="home-link">
                {t('Study guide to IP law in India (ICSI, PDF)')}
              </a>
            </div>
          </div>
        </section>

        <section className="interns-section">
          <h2 className="home-heading">{t('Some of our interns')}</h2>
          <ul className="people-list">
            {interns.map(({ name, degree, university }) => (
              <li key={name}>
                <span className="person-initials" aria-hidden="true">
                  {initials(name)}
                </span>
                <h3>{name}</h3>
                <p className="person-role">
                  {degree}
                  <span>{university}</span>
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="apply-section" id="apply">
          <div>
            <h2 className="home-heading">{t('Apply to join us')}</h2>
            <p className="home-text">
              {t(
                'Fill in the form and add your CV as a PDF.',
              )}
            </p>
          </div>
          <ApplicationForm type={type} onTypeChange={setType} />
        </section>
      </main>
    </Page>
  );
}
