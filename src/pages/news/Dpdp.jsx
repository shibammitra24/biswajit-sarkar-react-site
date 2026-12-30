import ArticlePage from '../../components/articles/ArticlePage';
import rows from '../../i18n/news/dpdp.json';
import { useTranslations } from '../../i18n/LanguageContext';

export default function Dpdp() {
  const t = useTranslations(rows);

  return (
    <ArticlePage
      path="/news/dpdp"
      docTitle="DPDP: The Clock Starts Ticking | Biswajit Sarkar"
    >
      <p>
        {t(
          "India's regulatory landscape for data protection has entered a crucial phase with the implementation roadmap of the Digital Personal Data Protection (DPDP) framework. With notified timelines kicking in, businesses operating in India must gear up to align their data architecture, user consent practices, and operational policies with the new statutory requirements.",
        )}
      </p>
      <p>
        {t(
          'The Digital Personal Data Protection Act, 2023 establishes a comprehensive legal structure designed to safeguard digital personal data while balancing the needs of processing for lawful purposes. It imposes stringent obligations on "Data Fiduciaries" (entities that decide why and how data is processed) and enshrines key rights for "Data Principals" (the individuals the data relates to).',
        )}
      </p>
      <h2>{t('Key Pillars of the DPDP Framework')}</h2>
      <p>
        {t(
          'Organisations must immediately address critical compliance mandates to avoid heavy financial exposure:',
        )}
      </p>
      <ul>
        <li>
          <strong>{t('Free, Informed, and Clear Consent:')}</strong>{' '}
          {t(
            'Pre-ticked boxes and bundled consent terms are no longer valid. Users must be given clear, itemised notices, available in English or any of the 22 languages listed in the Eighth Schedule to the Constitution.',
          )}
        </li>
        <li>
          <strong>{t('Data Minimisation & Purpose Limitation:')}</strong>{' '}
          {t(
            'Data must strictly be processed for the specific purpose disclosed at the time of collection, and erased once that purpose is no longer being served. Holding user data indefinitely without legal basis is prohibited.',
          )}
        </li>
        <li>
          <strong>{t('Rights of Data Principals:')}</strong>{' '}
          {t(
            'Individuals have the right to access information about their personal data, to correct, complete and update it, to have it erased, to grievance redressal, and to nominate another person to exercise these rights.',
          )}
        </li>
        <li>
          <strong>{t('Reasonable Security Safeguards & Breach Reporting:')}</strong>{' '}
          {t(
            'Entities must take reasonable security safeguards to prevent personal data breaches, and must report any breach to the Data Protection Board and to each affected individual. Failure on either count can trigger severe financial penalties.',
          )}
        </li>
      </ul>
      <h2>{t('Financial Penalties for Non-Compliance')}</h2>
      <p>
        {t(
          'Under the Schedule to the DPDP Act, the Data Protection Board can impose penalties of up to the following amounts:',
        )}
      </p>
      <ul>
        <li>
          {t('Failure to take reasonable security safeguards to prevent a personal data breach: up to')}{' '}
          <strong>₹250 crore</strong>.
        </li>
        <li>
          {t(
            'Failure to notify the Data Protection Board or affected individuals of a data breach: up to',
          )}{' '}
          <strong>₹200 crore</strong>.
        </li>
        <li>
          {t("Non-compliance with the additional obligations for processing children's data: up to")}{' '}
          <strong>₹200 crore</strong>.
        </li>
        <li>
          {t('Breach of any other provision of the Act or the Rules: up to')} <strong>₹50 crore</strong>
          .
        </li>
      </ul>
      <h2>{t('Immediate Action Plan for Organisations')}</h2>
      <p>
        {t(
          'The DPDP Rules, 2025 phase the obligations in, with most Data Fiduciary duties taking effect 18 months after notification. Businesses should not treat this transition period as a grace period. Immediate steps include carrying out comprehensive data mapping across systems, revising Data Processing Agreements (DPAs) with third-party vendors, re-engineering user consent workflows, and training internal governance teams.',
        )}
      </p>
    </ArticlePage>
  );
}
