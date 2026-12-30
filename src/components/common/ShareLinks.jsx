import { useState } from 'react';

const COPIED = 'The link has been copied.';
const FAILED = 'The link could not be copied. Please copy it from the address bar.';

/* t must know the texts of this file, which are in common.json. */
export default function ShareLinks({ heading, title, t }) {
  const [message, setMessage] = useState('');
  const pageUrl = window.location.origin + window.location.pathname;
  const url = encodeURIComponent(pageUrl);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setMessage(COPIED);
    } catch {
      setMessage(FAILED);
    }
  }

  return (
    <div className="share-links">
      <h2>{heading}</h2>
      <ul>
        <li>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`}
            target="_blank"
            rel="noopener"
            className="home-link"
          >
            LinkedIn
          </a>
        </li>
        <li>
          <a
            href={`https://twitter.com/intent/tweet?url=${url}&text=${encodeURIComponent(title)}`}
            target="_blank"
            rel="noopener"
            className="home-link"
          >
            X
          </a>
        </li>
        <li>
          <button type="button" className="home-link" onClick={copyLink}>
            {t('Copy link')}
          </button>
        </li>
      </ul>
      <p aria-live="polite">{message && t(message)}</p>
    </div>
  );
}
