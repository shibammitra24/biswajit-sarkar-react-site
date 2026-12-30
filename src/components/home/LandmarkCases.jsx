import { Link } from 'react-router-dom';
import { landmarkCases } from '../../data/landmarkCases';
import { useTranslations } from '../../i18n/LanguageContext';
import rows from '../../i18n/home.json';

export default function LandmarkCases() {
  const t = useTranslations(rows);

  return (
    <section className="cases-section">
      <div className="cases-head">
        <h2 className="home-heading">{t('Landmark Cases')}</h2>
        <Link to="/highlights" className="home-link">
          {t('All landmark cases')}
        </Link>
      </div>
      <ul className="cases-list">
        {landmarkCases.map(({ to, image, title, text, wholeImage }) => (
          <li key={to}>
            <Link to={to} className="case-item">
              <span className={wholeImage ? 'case-photo is-whole' : 'case-photo'}>
                <img src={image} alt="" loading="lazy" />
              </span>
              <h3>{t(title)}</h3>
              <p className="home-text">{t(text)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
