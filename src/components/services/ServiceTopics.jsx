import { Fragment, useEffect, useRef, useState } from 'react';
import { useKeepInPlace } from '../../hooks/useKeepInPlace';
import TopicContent from './TopicContent';

/* One topic is shown at a time and kept in the URL hash, so it can be linked to directly.
   Large screens have the list of topics beside the text; small ones open each text under its name. */
export default function ServiceTopics({ topics, t }) {
  const fromHash = () => topics.find(({ id }) => id === window.location.hash.slice(1))?.id;
  const [active, setActive] = useState(() => fromHash() ?? topics[0].id);
  const section = useRef(null);
  const keepInPlace = useKeepInPlace(active);

  useEffect(() => {
    const onHashChange = () => setActive((current) => fromHash() ?? current);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  });

  function choose(id) {
    setActive(id);
    // Not a router navigation: that would scroll the page.
    window.history.replaceState(window.history.state, '', `#${id}`);
  }
  function chooseFromList(id) {
    choose(id);
    // Start the new text at its beginning.
    const header = document.querySelector('.nav').offsetHeight;
    const top = section.current.getBoundingClientRect().top - header;
    if (top < 0) window.scrollBy({ top, behavior: 'instant' });
  }

  return (
    <section className="service-topics" ref={section}>
      <ul className="topic-list">
        {topics.map(({ id, label, group }, i) => (
          <Fragment key={id}>
            {group && group !== topics[i - 1]?.group && <li className="topic-group">{t(group)}</li>}
            <li>
              <button
                type="button"
                aria-expanded={id === active}
                aria-controls={id}
                onClick={() => chooseFromList(id)}
              >
                {t(label)}
              </button>
            </li>
          </Fragment>
        ))}
      </ul>
      <div className="topic-texts">
        {topics.map(({ id, label, blocks }) => (
          <Fragment key={id}>
            <button
              type="button"
              className="topic-toggle"
              aria-expanded={id === active}
              aria-controls={id}
              onClick={(e) => {
                keepInPlace(e.currentTarget);
                choose(id);
              }}
            >
              {t(label)}
            </button>
            <div className="topic-text" id={id} hidden={id !== active}>
              <TopicContent blocks={blocks} label={label} t={t} />
            </div>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
