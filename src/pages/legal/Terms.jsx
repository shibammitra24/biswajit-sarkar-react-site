import { Link } from 'react-router-dom';
import ArticleBody from '../../components/articles/ArticleBody';
import LegalPage from '../../components/legal/LegalPage';
import rows from '../../i18n/legal.json';
import { useTranslations } from '../../i18n/LanguageContext';

export default function Terms() {
  const t = useTranslations(rows);

  return (
    <LegalPage
      title={t('Terms of Use')}
      lead={t('Conditions for using this website.')}
    >
      <ArticleBody contentsTitle={t('On this page')}>
        <p>
          {t('This website is owned and operated by Biswajit Sarkar, Patent and Trademark Attorneys. By using it, you agree to these terms.')}
        </p>
        <h2>{t('Information only')}</h2>
        <p>
          {t('Content on this website is general information and is not legal advice. It may not reflect the most recent legal developments. See the')}{' '}
          <Link to="/disclaimer">{t('disclaimer')}</Link>.
        </p>
        <h2>{t('Intellectual property')}</h2>
        <p>
          {t('The content, design, text and graphics on this website are the property of the firm or are used with permission.')}
        </p>
        <h2 id="trade-marks">{t('Trade marks and logos of third parties')}</h2>
        <p>
          {t('All trade marks, service marks, logos and brand names displayed on this website are the property of their respective owners. They are reproduced solely for the purpose of identifying clients and organisations with which the firm has been associated, and their display does not imply any endorsement, sponsorship, affiliation or licence, nor any claim of ownership by the firm. No reproduction or use of these marks by third parties is permitted without the consent of the respective owners.')}
        </p>
        <p>
          {t('Any owner who wishes a mark or logo to be removed from this website may write to')}{' '}
          <a href="mailto:mail@biswajitsarkar.com">mail@biswajitsarkar.com</a>{t(', and it will be removed promptly.')}
        </p>
        <h2>{t('Links')}</h2>
        <p>
          {t('Links to third-party websites are provided for convenience. The firm is not responsible for their content.')}
        </p>
        <h2>{t('Governing law')}</h2>
        <p>
          {t('These terms are governed by the laws of India, and the courts at Kolkata have exclusive jurisdiction.')}
        </p>
      </ArticleBody>
    </LegalPage>
  );
}
