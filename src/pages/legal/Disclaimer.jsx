import ArticleBody from '../../components/articles/ArticleBody';
import LegalPage from '../../components/legal/LegalPage';
import rows from '../../i18n/legal.json';
import { useTranslations } from '../../i18n/LanguageContext';

export default function Disclaimer() {
  const t = useTranslations(rows);

  return (
    <LegalPage
      title={t('Disclaimer')}
      lead={t('Required under the rules of the Bar Council of India.')}
    >
      <ArticleBody contentsTitle={t('On this page')}>
        <p>
          {t('The Bar Council of India does not permit advocates to solicit work or advertise in any manner. By accessing this website, the user acknowledges that:')}
        </p>
        <ul>
          <li>{t('The user wishes to gain more information about Biswajit Sarkar for their own information and use.')}</li>
          <li>{t('There has been no advertisement, personal communication, solicitation, invitation or inducement of any sort from the firm or any of its members to solicit work through this website.')}</li>
          <li>{t("The information on this website is provided only on the request of the user, and any information obtained or material downloaded from it is entirely at the user's volition. Its transmission, receipt or use does not create a lawyer-client relationship.")}</li>
          <li>{t('The information on this website is not legal advice. The firm is not liable for any consequence of action taken by the user relying on material or information provided on this website.')}</li>
        </ul>
        <p>
          {t('Users should seek specific legal advice for their circumstances. Where a user has any legal issue, they must seek independent legal advice.')}
        </p>
      </ArticleBody>
    </LegalPage>
  );
}
