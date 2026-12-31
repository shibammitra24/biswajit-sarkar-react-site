import LinkedInLink from '../components/common/LinkedInLink';
import OfficeList from '../components/contacts/OfficeList';
import QueryForm from '../components/contacts/QueryForm';
import Page from '../components/layout/Page';
import { FIRM_LINKEDIN } from '../data/linkedin';
import { offices } from '../data/offices';
import rows from '../i18n/contacts.json';
import { useTranslations } from '../i18n/LanguageContext';
import homeSectionsCss from '../styles/home-sections.css?inline';
import mainPagesCss from '../styles/main-pages.css?inline';
import pageBaseCss from '../styles/page-base.css?inline';
import siteNavCss from '../styles/site-nav.css?inline';

const STYLES = [pageBaseCss, siteNavCss, homeSectionsCss, mainPagesCss];

const [headOffice] = offices[0].branches;

export default function Contacts() {
  const t = useTranslations(rows);

  return (
    <Page title={t('Contact us')} styles={STYLES} activePath="/contacts">
      <section className="contact-top">
        <div className="contact-top-text">
          <h1 className="home-heading">{t('Contact us')}</h1>
          <p className="home-text">
            {t('Send us your query and we will get back to you within 24 hours.')}
          </p>
          <address>
            <span>{t('Head office, Kolkata')}</span>
            {headOffice.phones.map((phone) => (
              <a key={phone} href={`tel:${phone.replace(/[^+\d]/g, '')}`}>
                {phone}
              </a>
            ))}
            {headOffice.emails.map((email) => (
              <a key={email} href={`mailto:${email}`}>
                {email}
              </a>
            ))}
            <LinkedInLink href={FIRM_LINKEDIN} name="Biswajit Sarkar, IP Attorneys" className="" />
          </address>
        </div>
        <QueryForm />
      </section>
      <main>
        <section className="offices-section">
          <h2 className="home-heading">{t('Our offices')}</h2>
          <OfficeList title={t('In India')} offices={offices.filter(({ abroad }) => !abroad)} />
          <OfficeList title={t('Abroad')} offices={offices.filter(({ abroad }) => abroad)} />
        </section>
      </main>
    </Page>
  );
}
