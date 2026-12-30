import { offices } from '../../data/offices';
import { useTranslations } from '../../i18n/LanguageContext';
import rows from '../../i18n/contacts.json';

export default function OfficeTabs({ city, onSelect }) {
  const t = useTranslations(rows);
  return (
    <div className="co-tabs" role="tablist">
      {offices.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          role="tab"
          className={id === city ? 'tab active' : 'tab'}
          aria-selected={id === city}
          onClick={() => onSelect(id)}
        >
          {t(label)}
        </button>
      ))}
    </div>
  );
}
