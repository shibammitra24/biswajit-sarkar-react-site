import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { expertise } from '../../data/expertise';
import { useTranslations } from '../../i18n/LanguageContext';
import rows from '../../i18n/home.json';
import { cardStep, maxScroll } from '../../utils/carousel';
import { hideBrokenImage } from '../../utils/images';
import { ChevronLeft, ChevronRight } from '../common/Icons';

export default function ExpertiseCarousel() {
  const t = useTranslations(rows);
  const trackRef = useRef(null);

  function previous() {
    const track = trackRef.current;
    track.scrollBy({ left: -cardStep(track), behavior: 'smooth' });
  }
  function next() {
    const track = trackRef.current;
    if (track.scrollLeft >= maxScroll(track) - 4) track.scrollTo({ left: 0, behavior: 'smooth' });
    else track.scrollBy({ left: cardStep(track), behavior: 'smooth' });
  }

  return (
    <div className="expertise-track-wrap">
      <div className="expertise-nav">
        <button type="button" className="expertise-arrow" id="expertisePrev" aria-label="Previous" onClick={previous}>
          <ChevronLeft />
        </button>
        <button type="button" className="expertise-arrow" id="expertiseNext" aria-label="Next" onClick={next}>
          <ChevronRight />
        </button>
      </div>
      <div className="expertise-track" ref={trackRef}>
        {expertise.map(({ to, image, alt, title, text }) => (
          <Link key={to} to={to} className="expertise-item">
            <div className="expertise-img">
              <img src={image} alt={alt} onError={hideBrokenImage} />
            </div>
            <div className="expertise-body">
              <h3>{t(title)}</h3>
              <p>{t(text)}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
