import { useTranslations } from '../../i18n/LanguageContext';
import rows from '../../i18n/contacts.json';

/* A fax number starts with "Fax:" in the data and is not a link. */
function Phone({ value }) {
  if (value.startsWith('Fax:')) return <span>{value}</span>;
  return <a href={`tel:${value.replace(/[^\d+]/g, '')}`}>{value}</a>;
}

/* Each city can be linked to by its id, such as /contacts#Toronto. */
export default function OfficeList({ title, offices }) {
  const t = useTranslations(rows);
  return (
    <div className="office-group">
      <h3>{title}</h3>
      <ul>
        {offices.flatMap(({ id, label, branches }) =>
          branches.map(({ type, address, emails, phones, mapUrl }, i) => (
            <li key={address} id={i ? undefined : id}>
              <h4>{t(label)}</h4>
              <p className="office-type">{t(type)}</p>
              <p>{address}</p>
              <p className="office-lines">
                {phones.map((phone) => (
                  <Phone key={phone} value={phone} />
                ))}
                {emails.map((email) => (
                  <a key={email} href={`mailto:${email}`}>
                    {/* A long address may only break after the @. */}
                    {email.split('@')[0]}@<wbr />
                    {email.split('@')[1]}
                  </a>
                ))}
              </p>
              <a className="home-link" href={mapUrl} target="_blank" rel="noopener">
                {t('See on map')}
              </a>
            </li>
          )),
        )}
      </ul>
    </div>
  );
}
