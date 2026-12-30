import { useState } from 'react';
import { clientLogos } from '../../data/clientLogos';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'national', label: 'National' },
  { id: 'international', label: 'International' },
];

export default function ClientLogos({ t }) {
  const [filter, setFilter] = useState('all');
  const shown = clientLogos.filter(({ region }) => filter === 'all' || filter === region);

  return (
    <>
      <ul className="filter-names logo-filters">
        {FILTERS.map(({ id, label }) => (
          <li key={id}>
            <button type="button" aria-pressed={id === filter} onClick={() => setFilter(id)}>
              {t(label)}
            </button>
          </li>
        ))}
      </ul>
      <ul className="clientele-logos">
        {shown.map(({ src, alt }) => (
          <li key={src}>
            <img src={src} alt={alt} width="124" height="124" loading="lazy" />
          </li>
        ))}
      </ul>
    </>
  );
}
