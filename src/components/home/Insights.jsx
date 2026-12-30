import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { insights } from '../../data/insights';
import useOnScreen from '../../hooks/useOnScreen';
import { useTranslations } from '../../i18n/LanguageContext';
import rows from '../../i18n/home.json';
import ArticleList from '../articles/ArticleList';

const SPEED = 40; // pixels per second
const REST = 3000; // milliseconds the row waits after an arrow or a swipe

/* The row is repeated so that it can go round without an end. The position is kept inside the second
   copy, which leaves cards to show on both sides. */
const COPIES = [0, 1, 2, 3, 4]; // enough for five cards on a very wide screen
const MAIN = 1;

const lessMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function loopLength(el) {
  return el.children[1].offsetLeft - el.children[0].offsetLeft;
}

function insideMain(position, loop) {
  return loop + ((((position - loop) % loop) + loop) % loop);
}

function RoundButton({ label, path, onClick }) {
  return (
    <button type="button" aria-label={label} onClick={onClick}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={path} />
      </svg>
    </button>
  );
}

/* One list, such as the blogs, in a row that moves by itself. It can be dragged, swiped, moved with
   the arrows or stopped, and it waits while the mouse or the keyboard is on it. */
function InsightsRow({ id, label, items, t }) {
  const row = useRef(null);
  const held = useRef(false);
  const restUntil = useRef(0);
  const drag = useRef(null); // { x, from, moved } while the mouse button is down
  const dragged = useRef(false); // true between the end of a drag and the click that follows it
  const target = useRef(0); // where the last arrow press is heading
  const onScreen = useOnScreen(row);
  const [playing, setPlaying] = useState(() => !lessMotion());

  useLayoutEffect(() => {
    row.current.scrollLeft = loopLength(row.current);
  }, []);

  useEffect(() => {
    if (!playing || !onScreen) return undefined;
    const el = row.current;
    let position = el.scrollLeft;
    let last = performance.now();
    let frame;
    function move(now) {
      const step = (SPEED * Math.min(now - last, 100)) / 1000;
      last = now;
      if (held.current || now < restUntil.current) {
        position = el.scrollLeft;
      } else {
        position = insideMain(position + step, loopLength(el));
        el.scrollLeft = position;
      }
      frame = requestAnimationFrame(move);
    }
    frame = requestAnimationFrame(move);
    return () => cancelAnimationFrame(frame);
  }, [playing, onScreen]);

  const rest = () => {
    restUntil.current = performance.now() + REST;
  };

  /* Moves to the next or previous card. Quick presses add up. */
  function go(direction) {
    const el = row.current;
    const loop = loopLength(el);
    const card = loop / items.length;
    const gliding = performance.now() < restUntil.current && target.current;
    const from = gliding || el.scrollLeft;
    const shift = insideMain(from, loop) - from;
    if (shift) el.scrollLeft += shift;
    const place = (from + shift) / card;
    target.current = card * (direction > 0 ? Math.floor(place + 1.02) : Math.ceil(place - 1.02));
    rest();
    el.scrollTo({ left: target.current, behavior: lessMotion() ? 'auto' : 'smooth' });
  }

  function onPointerDown(e) {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    dragged.current = false;
    drag.current = { x: e.clientX, from: row.current.scrollLeft, moved: false };
  }

  function onPointerMove(e) {
    const { current } = drag;
    if (!current) return;
    const distance = e.clientX - current.x;
    if (!current.moved && Math.abs(distance) < 6) return;
    if (!current.moved) {
      current.moved = true;
      row.current.setPointerCapture(e.pointerId);
      row.current.classList.add('is-dragged');
    }
    row.current.scrollLeft = insideMain(current.from - distance, loopLength(row.current));
  }

  function endDrag() {
    if (!drag.current) return;
    dragged.current = drag.current.moved;
    drag.current = null;
    target.current = 0;
    row.current.classList.remove('is-dragged');
  }

  /* Letting go after a drag must not open the card under the mouse. */
  function onClickCapture(e) {
    if (dragged.current) e.preventDefault();
    dragged.current = false;
  }

  return (
    <div className="blogs-group" id={id}>
      <div className="blogs-head">
        <h2 className="home-heading">{t(label)}</h2>
        <div className="blogs-buttons">
          <RoundButton
            label={t(playing ? 'Pause' : 'Play')}
            path={playing ? 'M9 6v12M15 6v12' : 'M9 6l9 6-9 6z'}
            onClick={() => setPlaying(!playing)}
          />
          <RoundButton label={t('Previous')} path="M15 5l-7 7 7 7" onClick={() => go(-1)} />
          <RoundButton label={t('Next')} path="M9 5l7 7-7 7" onClick={() => go(1)} />
        </div>
      </div>
      <div
        className="blogs-row"
        ref={row}
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') held.current = true;
        }}
        onPointerLeave={() => {
          held.current = false;
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
        onTouchMove={() => {
          target.current = 0;
          rest();
        }}
        onTouchEnd={rest}
        onFocus={() => {
          held.current = true;
        }}
        onBlur={() => {
          held.current = false;
        }}
      >
        {COPIES.map((n) => (
          <ArticleList key={n} items={items} t={t} isCopy={n !== MAIN} />
        ))}
      </div>
    </div>
  );
}

/* Blogs, news and events, one below the other. /#news and /#events lead to their rows. */
export default function Insights() {
  const t = useTranslations(rows);

  return (
    <section className="blogs-section" id="articles">
      {insights.map((group) => (
        <InsightsRow key={group.id} {...group} t={t} />
      ))}
    </section>
  );
}
