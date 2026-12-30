import useSendForm from '../../hooks/useSendForm';
import { useTranslations } from '../../i18n/LanguageContext';
import rows from '../../i18n/career.json';
import FormField from '../common/FormField';
import SendDialog from '../common/SendDialog';

const TYPES = ['Internship', 'Job'];
const LEVELS = ['Law student', 'Graduate', 'Postgraduate', 'Other'];

const LARGEST_CV = 4 * 1024 * 1024; /* also in api/career.js */

/* The application is emailed to the firm, with the CV, by api/career.js. */

/* type is controlled by the page: the buttons at the top choose it. */
export default function ApplicationForm({ type, onTypeChange }) {
  const t = useTranslations(rows);
  const { formProps, dialogProps } = useSendForm('/api/career');

  function checkCv(e) {
    const [file] = e.currentTarget.files;
    const isFine = !file || (/\.pdf$/i.test(file.name) && file.size <= LARGEST_CV);
    e.currentTarget.setCustomValidity(isFine ? '' : t('Please choose a PDF of up to 4 MB.'));
    if (!isFine) e.currentTarget.reportValidity();
  }

  return (
    <>
      <form {...formProps} className="query-panel">
        <fieldset className="apply-types">
          <legend>{t('I am applying for')}</legend>
          {TYPES.map((value) => (
            <label key={value}>
              <input
                type="radio"
                name="type"
                value={value}
                checked={value === type}
                onChange={() => onTypeChange(value)}
              />
              <span>{t(value === 'Job' ? 'A job' : 'An internship')}</span>
            </label>
          ))}
        </fieldset>
        <FormField label={t('First name')}>
          <input name="first_name" type="text" autoComplete="given-name" required />
        </FormField>
        <FormField label={t('Last name')}>
          <input name="last_name" type="text" autoComplete="family-name" required />
        </FormField>
        <FormField label={t('Email address')}>
          <input name="email" type="email" autoComplete="email" required />
        </FormField>
        <FormField label={t('Mobile number with country code')}>
          <input name="mobile" type="tel" autoComplete="tel" placeholder="+91" required />
        </FormField>
        <FormField label={t('You are a')} wide>
          <select name="category" required defaultValue="">
            <option value="" disabled>
              {t('Choose one')}
            </option>
            {LEVELS.map((level) => (
              <option key={level} value={level}>
                {t(level)}
              </option>
            ))}
          </select>
        </FormField>
        <FormField label={t('Cover letter')} wide>
          <textarea name="cover" rows="5" required />
        </FormField>
        <FormField label={t('CV')} note={t('PDF, up to 4 MB')} wide>
          <input name="cv" type="file" accept=".pdf,application/pdf" onChange={checkCv} required />
        </FormField>
        {/* Hidden from visitors; automated spam fills it in and is refused. */}
        <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" hidden />
        <div className="query-send">
          <button className="home-btn" type="submit">
            {t('Send application')}
          </button>
        </div>
      </form>
      <SendDialog
        {...dialogProps}
        titles={{
          sending: t('Sending your application'),
          sent: t('Your application has been sent'),
          failed: t('Your application could not be sent'),
        }}
        sentNote={t('Thank you for applying.')}
      />
    </>
  );
}
