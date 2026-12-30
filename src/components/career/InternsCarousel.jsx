import { useRef } from 'react';
import { interns } from '../../data/interns';
import { useTranslations } from '../../i18n/LanguageContext';
import rows from '../../i18n/career.json';
import { cardStep, maxScroll } from '../../utils/carousel';
import { hideBrokenImage } from '../../utils/images';
import { ChevronLeft, ChevronRight, PersonIcon } from '../common/Icons';

export default function InternsCarousel() {
  const t = useTranslations(rows);
  const trackRef = useRef(null);

  /* Both arrows wrap around at the ends. */
  function previous() {
    const track = trackRef.current;
    if (track.scrollLeft <= 4) track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
    else track.scrollBy({ left: -cardStep(track), behavior: 'smooth' });
  }
  function next() {
    const track = trackRef.current;
    if (track.scrollLeft >= maxScroll(track) - 4) track.scrollTo({ left: 0, behavior: 'smooth' });
    else track.scrollBy({ left: cardStep(track), behavior: 'smooth' });
  }

  return (
    <>
      <div className="interns-track" ref={trackRef}>
        {interns.map(({ names, photo, degree, university }) => (
          <div key={names[0]} className="intern-card">
            <div className="intern-avatar">
              <PersonIcon />
              {photo && <img src={photo.src} alt={photo.alt} onError={hideBrokenImage} />}
            </div>
            {names.map((name) => (
              <div key={name} className="intern-name">
                {t(name)}
              </div>
            ))}
            <div className="intern-degree">{t(degree)}</div>
            <div className="intern-uni">{t(university)}</div>
          </div>
        ))}
      </div>
      <div className="interns-nav">
        <button type="button" className="interns-arrow" aria-label="Previous" onClick={previous}>
          <ChevronLeft />
        </button>
        <button type="button" className="interns-arrow" aria-label="Next" onClick={next}>
          <ChevronRight />
        </button>
      </div>
    </>
  );
}
