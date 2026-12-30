import { Link } from 'react-router-dom';

/* Draws the content of one topic from src/data/services. Each block has one key, its type.
   label: the topic's name, which small screens show right above its heading. */
export default function TopicContent({ blocks, label, t }) {
  const isLabel = (title) => t(title).toLowerCase() === t(label).toLowerCase();
  const text = (value) => value?.split('\n').map((part) => <p key={part}>{t(part)}</p>);

  const card = ({ label, title, text: body, list }) => (
    <div className="topic-card" key={title ?? label}>
      {label && <span>{t(label)}</span>}
      {title && <h3>{t(title)}</h3>}
      {text(body)}
      {list && (
        <ul>
          {list.map((item) => (
            <li key={item}>{t(item)}</li>
          ))}
        </ul>
      )}
    </div>
  );

  const entry = (item) => (
    <li key={item.title}>
      <h3>{t(item.title)}</h3>
      {(item.text || item.list || item.card) && (
        <div>
          {text(item.text)}
          {item.list && (
            <ul>
              {item.list.map((line) => (
                <li key={line}>{t(line)}</li>
              ))}
            </ul>
          )}
          {item.card && card(item.card)}
        </div>
      )}
    </li>
  );

  const draw = {
    head: ({ title, summary, link }) => (
      <header className="topic-head">
        <h2 className={isLabel(title) ? 'is-repeat' : undefined}>{t(title)}</h2>
        <p>
          {t(summary)}
          {link && (
            <>
              {' '}
              <Link to={link.to}>{t(link.text)}</Link> {t(link.after)}
            </>
          )}
        </p>
      </header>
    ),
    subhead: (value) => <h3 className="topic-subhead">{t(value)}</h3>,
    note: (value) => <div className="topic-note">{text(value)}</div>,
    points: (items) => <ul className="topic-entries">{items.map(entry)}</ul>,
    steps: (items) => <ol className="topic-entries topic-steps">{items.map(entry)}</ol>,
    cards: (items) => <div className="topic-cards">{items.map(card)}</div>,
    facts: (items) => (
      <dl className="topic-facts">
        {items.map(({ value, text: meaning }) => (
          <div key={value}>
            <dt className={value.length < 5 ? 'is-short' : undefined}>{t(value)}</dt>
            <dd>{t(meaning)}</dd>
          </div>
        ))}
      </dl>
    ),
  };

  return blocks.map((block, i) => {
    const [[type, value]] = Object.entries(block);
    return <div key={i}>{draw[type](value)}</div>;
  });
}
