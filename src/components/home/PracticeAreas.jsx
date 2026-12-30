import { useState } from 'react';
import { Link } from 'react-router-dom';
import { practiceAreas } from '../../data/practiceAreas';
import { useTranslations } from '../../i18n/LanguageContext';
import rows from '../../i18n/home.json';
import PracticeArt from './PracticeArt';

const GROUPS = [...new Set(practiceAreas.map(({ group }) => group))];

/* id="expertise" is the target of the hero button and of a link on the About page. */
export default function PracticeAreas() {
  const t = useTranslations(rows);
  const [active, setActive] = useState(practiceAreas[0].id);
  const area = practiceAreas.find(({ id }) => id === active);

  function choose(id, button) {
    setActive(id);
    /* On phones the names sit in a row that scrolls sideways. */
    const names = button.closest('ul');
    names.scrollTo({
      left: button.offsetLeft - (names.clientWidth - button.offsetWidth) / 2,
      behavior: 'smooth',
    });
  }

  return (
    <section className={`practice-section practice-${active}`} id="expertise">
      <h2 className="home-heading">{t('Our Practice Areas')}</h2>
      <div className="practice-groups">
        {GROUPS.map((group) => (
          <button
            key={group}
            type="button"
            aria-pressed={group === area.group}
            onClick={() => setActive(practiceAreas.find((item) => item.group === group).id)}
          >
            {t(group)}
          </button>
        ))}
      </div>
      <div className="practice-body">
        {/* Both lists share one place, so the section keeps its height when the group changes. */}
        <div className="practice-lists">
          {GROUPS.map((group) => (
            <ul
              key={group}
              className={group === area.group ? 'practice-names is-active' : 'practice-names'}
              aria-label={t(group)}
            >
              {practiceAreas
                .filter((item) => item.group === group)
                .map(({ id, title }) => (
                  <li key={id}>
                    <button
                      type="button"
                      aria-pressed={id === active}
                      onClick={(e) => choose(id, e.currentTarget)}
                    >
                      {t(title)}
                    </button>
                  </li>
                ))}
            </ul>
          ))}
        </div>
        <div className="practice-view">
          <PracticeArt key={active} area={active} t={t} />
          {/* All texts share one place, so the section keeps its height when another is chosen. */}
          <div className="practice-texts">
            {practiceAreas.map(({ id, to, help }) => (
              <div key={id} className={id === active ? 'practice-text is-active' : 'practice-text'}>
                <h3>{t(help)}</h3>
                <Link to={to} className="home-link">
                  {t('Read about this service')}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
