import { heroCities } from '../../data/heroCities';
import { offices } from '../../data/offices';
import contactRows from '../../i18n/contacts.json';
import rows from '../../i18n/home.json';
import { useTranslations } from '../../i18n/LanguageContext';

const OFFICES = heroCities.map(({ name, office }) => {
  const [main] = offices.find(({ id }) => id === office).branches;
  // Some numbers in the data start with a word, such as "Tel:".
  return { name, ...main, phone: main.phones[0]?.replace(/^[^+\d]*/, ''), email: main.emails[0] };
});

/* Heading and office details shown over the globe once it has unrolled into a map.
   HeroGlobe.jsx measures the two children to place the map between them. */
export default function HeroOffices({ ref, selected, onSelect, onKeyUp }) {
  const t = useTranslations(rows);
  const tContact = useTranslations(contactRows);

  return (
    <div className="hero-offices" ref={ref} onKeyUp={onKeyUp}>
      <h2 className="hero-offices-title">{t('From Kolkata to the world')}</h2>
      <div className="hero-offices-foot">
        <div className="hero-offices-cities">
          {OFFICES.map(({ name }, i) => (
            <button key={name} type="button" aria-pressed={i === selected} onClick={() => onSelect(i)}>
              {t(name)}
            </button>
          ))}
        </div>
        {/* All six share one grid cell, so the tallest sets the height and nothing jumps. */}
        <div className="hero-offices-details" aria-live="polite">
          {OFFICES.map(({ name, type, address, phone, email, mapUrl }, i) => (
            <div key={name} className={i === selected ? 'is-chosen' : undefined}>
              <p>
                <strong>{tContact(type)}</strong> {address}
              </p>
              <p className="hero-offices-links">
                {phone && <a href={`tel:${phone.replace(/[^+\d]/g, '')}`}>{phone}</a>}
                {email && <a href={`mailto:${email}`}>{email}</a>}
                <a href={mapUrl} target="_blank" rel="noopener noreferrer">
                  {tContact('See on map')}
                </a>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
