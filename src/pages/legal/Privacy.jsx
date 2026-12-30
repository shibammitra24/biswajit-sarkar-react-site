import ArticleBody from '../../components/articles/ArticleBody';
import LegalPage from '../../components/legal/LegalPage';
import rows from '../../i18n/legal.json';
import { useTranslations } from '../../i18n/LanguageContext';

export default function Privacy() {
  const t = useTranslations(rows);

  return (
    <LegalPage
      title={t('Privacy Policy')}
      lead={t('How the firm collects and uses personal data submitted through this website.')}
    >
      <ArticleBody contentsTitle={t('On this page')}>
        <h2>{t('What we collect')}</h2>
        <p>
          {t('When you submit an enquiry, subscribe to updates or apply for a role, we collect the information you provide, such as your name, contact details, the content of your message and any documents you attach.')}
        </p>
        <h2>{t('How we use it')}</h2>
        <p>
          {t('We use this information only to respond to your enquiry, send you updates you have requested, or consider your application. We do not sell personal data.')}
        </p>
        <h2>{t('Where it is processed')}</h2>
        <p>
          {t('Form submissions are processed by our website hosting provider on our behalf and sent to the firm by email. We keep personal data only for as long as needed for the purpose for which it was collected, or as required by law.')}
        </p>
        <h2>{t('Job applications')}</h2>
        <p>
          {t('CVs, cover letters and other details submitted through the careers form are used only to assess the application. They are kept for no longer than twelve months unless the applicant joins the firm or asks for them to be deleted sooner.')}
        </p>
        <h2>{t('Your rights')}</h2>
        <p>
          {t('Subject to the Digital Personal Data Protection Act, 2023, you may ask to access, correct or erase your personal data, or withdraw your consent, by writing to')}{' '}
          <a href="mailto:mail@biswajitsarkar.com">mail@biswajitsarkar.com</a>.
        </p>
        <h2 id="cookies">{t('Cookies')}</h2>
        <p>
          {t('This website does not use advertising, analytics or tracking cookies. It uses only essential browser storage: a setting that remembers the language you have chosen.')}
        </p>
      </ArticleBody>
    </LegalPage>
  );
}
