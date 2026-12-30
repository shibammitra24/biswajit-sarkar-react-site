import { useState } from 'react';
import { sectorColumns } from '../../data/sectors';
import { useTranslations } from '../../i18n/LanguageContext';
import rows from '../../i18n/clients.json';

/* One sector open at a time per column. */
function SectorColumn({ sectors, column }) {
  const t = useTranslations(rows);
  const [openName, setOpenName] = useState(null);

  return (
    <div className="sec-col">
      {sectors.map(({ name, count, clients, note, twoColumns }, i) => {
        const open = name === openName;
        const id = `sector-${column}-${i}`;
        return (
          <div key={name} className={open ? 'sec-item open' : 'sec-item'}>
            <button
              type="button"
              className="sec-btn"
              id={`${id}-button`}
              aria-expanded={open}
              aria-controls={`${id}-panel`}
              onClick={() => setOpenName(open ? null : name)}
            >
              <span className="sec-name">{t(name)}</span>
              <span className="sec-count">{t(count)}</span>
              <span className="sec-icon" aria-hidden="true" />
            </button>
            <div className="sec-panel" id={`${id}-panel`} role="region" aria-labelledby={`${id}-button`}>
              <div className="sec-panel-inner">
                <ul className={twoColumns ? 'sec-clients two' : 'sec-clients'}>
                  {clients.map((client) => (
                    <li key={client}>{t(client)}</li>
                  ))}
                  {note && <li className="sec-empty">{t(note)}</li>}
                </ul>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function SectorAccordion() {
  return (
    <div className="sec-cols">
      {sectorColumns.map((sectors, column) => (
        <SectorColumn key={column} sectors={sectors} column={column} />
      ))}
    </div>
  );
}
