import { Link } from 'react-router-dom';
import { teamMembers } from '../../data/team';
import { useTranslations } from '../../i18n/LanguageContext';
import rows from '../../i18n/team.json';
import LinkedInLink from '../common/LinkedInLink';

const GROUPS = [
  { id: 'fulltime', label: 'Full-time associates' },
  { id: 'overseas', label: 'Overseas associates' },
];

export default function TeamDirectory() {
  const t = useTranslations(rows);

  return (
    <section className="people-section">
      <h2 className="home-heading">{t('The people you will work with')}</h2>
      {GROUPS.map(({ id, label }) => (
        <div key={id} className="people-group">
          <h3>{t(label)}</h3>
          <ul className="people-list">
            {teamMembers
              .filter(({ group }) => group === id)
              .map(({ name, photo, role, bio, office, link, linkedin }) => (
                <li key={name}>
                  <div className="person-photo">
                    <img src={photo} alt={name} width="640" height="752" loading="lazy" />
                  </div>
                  <h4>{name}</h4>
                  <p className="person-role">
                    {t(role)}
                    {office && <span>{t(office)}</span>}
                  </p>
                  {bio && <p className="home-text">{t(bio)}</p>}
                  {(link || linkedin) && (
                    <div className="person-links">
                      {link && (
                        <Link to={link.to} className="home-link">
                          {t(link.label)}
                        </Link>
                      )}
                      {linkedin && <LinkedInLink href={linkedin} name={name} />}
                    </div>
                  )}
                </li>
              ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
