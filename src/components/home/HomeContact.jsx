import { Link } from 'react-router-dom';
import { offices } from '../../data/offices';
import { useTranslations } from '../../i18n/LanguageContext';
import rows from '../../i18n/home.json';

const [headOffice] = offices[0].branches;
const [phone] = headOffice.phones;
const [email] = headOffice.emails;

export default function HomeContact() {
  const t = useTranslations(rows);

  return (
    <section className="contact-section">
      <div>
        <h2 className="home-heading">{t('Contact us about your case')}</h2>
        <p className="home-text">{t('Send us your query and we will get back to you within 24 hours.')}</p>
        <Link to="/contacts#query" className="home-btn">
          {t('Send a query')}
        </Link>
      </div>
      <address>
        <span>{t('Head office, Kolkata')}</span>
        <a href={`tel:${phone.replace(/[^+\d]/g, '')}`}>{phone}</a>
        <a href={`mailto:${email}`}>{email}</a>
      </address>
    </section>
  );
}
