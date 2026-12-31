import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';
import { longDate } from '../../utils/dates';
import { coverOf } from '../../utils/images';

/* Pictures, dates and titles of articles from src/data/insights.js. isCopy: the same list is already
   on the page, so this one is skipped by the keyboard and by screen readers. */
export default function ArticleList({ items, t, isCopy = false }) {
  const { lang } = useLanguage();

  return (
    <ul className="articles-list" aria-hidden={isCopy || undefined}>
      {items.map(({ to, date, title }) => (
        <li key={to}>
          <Link to={to} className="article-item" tabIndex={isCopy ? -1 : undefined}>
            <img src={coverOf(to)} alt="" loading="lazy" />
            <div>
              <time dateTime={date}>{longDate(date, lang)}</time>
              <h3>{t(title)}</h3>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
