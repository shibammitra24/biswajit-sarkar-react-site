import { Link } from 'react-router-dom';
import { clientLogos } from '../../data/clientLogos';
import { useTranslations } from '../../i18n/LanguageContext';
import rows from '../../i18n/home.json';
import ClientNumbers from './ClientNumbers';

export default function HomeClients() {
  const t = useTranslations(rows);

  return (
    <section className="clientele-section">
      <h2 className="home-heading">{t('We represent clients in India and abroad')}</h2>
      <p className="home-text">
        {t(
          'We work with businesses in hospitality, food and beverage, education, pharmaceuticals, technology and manufacturing.',
        )}
      </p>
      <Link to="/clients" className="home-link">
        {t('See our clients')}
      </Link>
      <ClientNumbers />
      <ul className="clientele-logos">
        {clientLogos.map(({ src, alt }) => (
          <li key={src}>
            <img src={src} alt={alt} width="124" height="124" loading="lazy" />
          </li>
        ))}
      </ul>
    </section>
  );
}
