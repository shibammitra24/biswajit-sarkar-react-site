import { useState } from 'react';
import { Link } from 'react-router-dom';
import { testimonials } from '../../data/testimonials';
import { useTranslations } from '../../i18n/LanguageContext';
import homeRows from '../../i18n/home.json';
import testimonialRows from '../../i18n/testimonials.json';
import Stamp from './Stamp';

const ROWS = [...testimonialRows, ...homeRows];
const LETTERS = testimonials.filter(({ home }) => home);
const COUNT = LETTERS.length;

/* The testimonials as a stack of airmail letters. Choosing a client brings their letter to the top,
   and the letter that was there slides out and goes under the stack. */
export default function Testimonials() {
  const t = useTranslations(ROWS);
  const [{ top, previous }, setLetters] = useState({ top: 0, previous: null });

  const show = (i) => {
    if (i !== top) setLetters({ top: i, previous: top });
  };

  return (
    <section className="letters-section">
      <div className="letters-intro">
        <h2 className="home-heading">{t('What our clients say')}</h2>
        <Link to="/testimonials" className="home-link">
          {t('Read all testimonials')}
        </Link>
      </div>
      <div className="letters-stack" aria-live="polite">
        {LETTERS.map(({ name, role, quote, stamp }, i) => (
          <figure
            key={name}
            className={i === previous ? 'letter is-leaving' : 'letter'}
            data-place={(i - top + COUNT) % COUNT}
            aria-hidden={i !== top}
            onClick={() => show(i)}
          >
            <div className="letter-paper">
              <Stamp picture={stamp} />
              <blockquote>{t(quote)}</blockquote>
              <figcaption>
                <strong>{name}</strong>
                {t(role)}
              </figcaption>
            </div>
          </figure>
        ))}
      </div>
      <ul className="letters-people">
        {LETTERS.map(({ name }, i) => (
          <li key={name}>
            <button type="button" aria-pressed={i === top} onClick={() => show(i)}>
              {name}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
