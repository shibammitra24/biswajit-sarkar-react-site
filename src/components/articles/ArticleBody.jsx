import { Children, cloneElement } from 'react';
import { Link } from 'react-router-dom';

/* The text of an article or a legal page. The <h2> headings placed directly inside become the list of
   contents beside it, under contentsTitle. A heading keeps its own id if it has one. after: shown
   below the text. */
export default function ArticleBody({ contentsTitle, after, children }) {
  const contents = [];
  const parts = Children.toArray(children).map((part) => {
    if (part.type !== 'h2') return part;
    const id = part.props.id ?? `part-${contents.length + 1}`;
    contents.push({ id, text: part.props.children });
    return cloneElement(part, { id });
  });

  return (
    <div className={contents.length ? 'article-body' : 'article-body article-body--short'}>
      {contents.length > 0 && (
        <nav className="article-contents" aria-labelledby="contents-title">
          <h2 id="contents-title">{contentsTitle}</h2>
          <ol>
            {contents.map(({ id, text }) => (
              <li key={id}>
                <Link to={`#${id}`}>{text}</Link>
              </li>
            ))}
          </ol>
        </nav>
      )}
      <div>
        <div className="article-text">{parts}</div>
        {after}
      </div>
    </div>
  );
}
