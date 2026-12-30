import useSendForm from '../../hooks/useSendForm';
import { useTranslations } from '../../i18n/LanguageContext';
import rows from '../../i18n/contacts.json';
import FormField from '../common/FormField';
import SendDialog from '../common/SendDialog';

const COUNTRIES = ['India', 'United States', 'United Kingdom', 'Canada', 'Italy', 'Other'];

/* The query is emailed to the firm by api/contact.js. */
const toJson = (data) => JSON.stringify(Object.fromEntries(data));

export default function QueryForm() {
  const t = useTranslations(rows);
  const { formProps, dialogProps } = useSendForm('/api/contact', toJson);

  return (
    <>
      <form {...formProps} className="query-panel" id="query">
        <FormField label={t('First name')}>
          <input name="first_name" type="text" autoComplete="given-name" required />
        </FormField>
        <FormField label={t('Last name')} note={t('optional')}>
          <input name="last_name" type="text" autoComplete="family-name" />
        </FormField>
        <FormField label={t('Email address')}>
          <input name="email" type="email" autoComplete="email" required />
        </FormField>
        <FormField label={t('Mobile number')} note={t('optional')}>
          <input name="mobile" type="tel" autoComplete="tel" />
        </FormField>
        <FormField label={t('Landline number')} note={t('optional')}>
          <input name="landline" type="tel" />
        </FormField>
        <FormField label={t('Country')} note={t('optional')}>
          <select name="country">
            <option value="">{t('Choose a country')}</option>
            {COUNTRIES.map((country) => (
              <option key={country} value={country}>
                {t(country)}
              </option>
            ))}
          </select>
        </FormField>
        <FormField label={t('Subject')} note={t('optional')} wide>
          <input name="subject" type="text" />
        </FormField>
        <FormField label={t('Message')} wide>
          <textarea name="message" rows="4" required />
        </FormField>
        {/* Hidden from visitors; automated spam fills it in and is refused. */}
        <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" hidden />
        <div className="query-send">
          <button className="home-btn" type="submit">
            {t('Send query')}
          </button>
        </div>
      </form>
      <SendDialog
        {...dialogProps}
        titles={{
          sending: t('Sending your query'),
          sent: t('Your query has been sent'),
          failed: t('Your query could not be sent'),
        }}
        sentNote={t('We will reply by email.')}
      />
    </>
  );
}
