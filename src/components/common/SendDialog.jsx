import { useEffect, useRef } from 'react';
import { useTranslations } from '../../i18n/LanguageContext';

const EMAIL = 'mail@biswajitsarkar.com';

/* An envelope: on its way, delivered with a tick, or stopped with a cross.
   The movement is in src/styles/main-pages.css. */
function Envelope({ status }) {
  return (
    <svg viewBox="0 0 240 150" className={`query-envelope is-${status}`} aria-hidden="true">
      {status === 'sending' && (
        <path d="M4 52H40M16 78H40M0 104H40" pathLength="1" className="query-trail" />
      )}
      <g className="query-letter">
        <rect x="56" y="28" width="136" height="96" rx="10" fill="#ff7a30" />
        <path d="M62 38L124 84L186 38" className="query-flap" />
      </g>
      {status !== 'sending' && (
        <g className="query-badge">
          <circle cx="190" cy="118" r="28" fill={status === 'sent' ? '#133c6e' : '#c2410c'} />
          <path
            d={status === 'sent' ? 'M177 119L187 129L204 109' : 'M180 108L200 128M200 108L180 128'}
            pathLength="1"
            className="query-mark"
          />
        </g>
      )}
    </svg>
  );
}

/* Popup of a form that is emailed, see useSendForm.js. status: idle (closed), sending, sent or failed.
   titles: the heading for each status. sentNote: the line below it once the form is sent.
   Both are already translated. */
export default function SendDialog({ status, titles, sentNote, onClose, onRetry }) {
  const t = useTranslations();
  const ref = useRef(null);
  const isOpen = status !== 'idle';
  const isDone = status === 'sent' || status === 'failed';

  useEffect(() => {
    if (isOpen) ref.current.showModal();
    else ref.current.close();
  }, [isOpen]);

  return (
    <dialog
      ref={ref}
      className="query-dialog"
      aria-labelledby="query-dialog-title"
      onCancel={(e) => {
        e.preventDefault(); /* the Escape key closes it only when the answer is known */
        if (isDone) onClose();
      }}
      onClick={(e) => {
        if (isDone && e.target === e.currentTarget) onClose(); /* beside the popup */
      }}
    >
      {isOpen && (
        <div className="query-dialog-card">
          <Envelope key={status} status={status} />
          <div role="status">
            <h2 id="query-dialog-title">{titles[status]}</h2>
            {status === 'sent' && <p>{sentNote}</p>}
            {status === 'failed' && (
              <p>
                {t('What you wrote is still in the form. Please try again or write to')}{' '}
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </p>
            )}
          </div>
          {isDone && (
            <div className="query-dialog-buttons">
              {status === 'failed' && (
                <button className="home-btn" type="button" onClick={onRetry} autoFocus>
                  {t('Try again')}
                </button>
              )}
              <button
                className={status === 'sent' ? 'home-btn' : 'query-dialog-close'}
                type="button"
                onClick={onClose}
                autoFocus={status === 'sent'}
              >
                {t('Close')}
              </button>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
