import ArticlePage from '../../components/articles/ArticlePage';
import rows from '../../i18n/blogs/who-pays-for-ai.json';
import { useTranslations } from '../../i18n/LanguageContext';

export default function WhoPaysForAi() {
  const t = useTranslations(rows);

  return (
    <ArticlePage
      path="/blogs/who-pays-for-ai"
      docTitle="Who Pays For AI? | Biswajit Sarkar"
    >
      <div className="article-summary">
        <ul>
          <li>
            <strong>{t('The Fair Use Ruling:')}</strong>{' '}
            {t(
              'The court held that using books to train an AI model was "exceedingly transformative" and a fair use.',
            )}
          </li>
          <li>
            <strong>{t('The Limit:')}</strong>{' '}
            {t(
              'Downloading millions of pirated books to build a permanent central library was not excused by that ruling, and that issue was headed for trial when the parties settled.',
            )}
          </li>
        </ul>
      </div>
      <p>
        {t(
          'When three authors sued Anthropic in August 2024, few expected the case to become the largest publicly reported copyright recovery in American history. In 2025 the parties agreed a $1.5 billion class settlement, which received final court approval in July 2026.',
        )}
      </p>
      <p>
        {t(
          'Bartz v. Anthropic set a marker for the fast-moving AI industry. It offered an early judicial answer to a pressing question: can AI companies lawfully train their models on copyrighted books?',
        )}
      </p>
      <p>
        {t("The court's answer was, in essence:")}{' '}
        <strong>{t('yes, but how you acquire the books still matters.')}</strong>
      </p>
      <h2>{t('How the Dispute Began')}</h2>
      <p>
        {t(
          'Authors Andrea Bartz, Charles Graeber and Kirk Wallace Johnson alleged that Anthropic had trained its Claude models using copies of their books, including pirated copies downloaded from shadow libraries such as LibGen. Anthropic had also bought print books and scanned them. Anthropic relied on the fair use defence, arguing that using text to teach a model language is a highly transformative purpose that does not substitute for the original books in the market.',
        )}
      </p>
      <h2>{t('A Split Decision')}</h2>
      <p>
        {t(
          'In June 2025, Judge William Alsup of the US District Court for the Northern District of California delivered a ruling that both sides could point to:',
        )}
      </p>
      <ul>
        <li>
          <strong>{t('Training Is Fair Use:')}</strong>{' '}
          {t(
            'The court agreed with Anthropic that using books to train a model, learning patterns, concepts and linguistic structures, was transformative and a fair use. Scanning lawfully purchased print books into digital form was also held to be fair use.',
          )}
        </li>
        <li>
          <strong>{t('Pirated Copies Are a Different Matter:')}</strong>{' '}
          {t(
            'The court refused to extend fair use to downloading millions of pirated books to build a permanent central library, holding that a transformative later use does not excuse how the copies were obtained. That question was sent to trial, and the case settled before trial.',
          )}
        </li>
      </ul>
      <h2>{t('The Settlement')}</h2>
      <ul>
        <li>
          <strong>{t('Payment per Work:')}</strong>{' '}
          {t('The $1.5 billion fund covers roughly 500,000 works, about $3,000 per work.')}
        </li>
        <li>
          <strong>{t('Destruction of Pirated Files:')}</strong>{' '}
          {t('Anthropic agreed to destroy the pirated datasets.')}
        </li>
        <li>
          <strong>{t('A Narrow Release:')}</strong>{' '}
          {t(
            'The settlement releases only past conduct. Authors keep their right to sue over future conduct and over AI-generated outputs.',
          )}
        </li>
      </ul>
      <p>
        {t(
          "When the court granted final approval in July 2026, more than 91% of eligible works had been claimed. The court also reduced the attorneys' fees from the $300 million requested to $101.5 million.",
        )}
      </p>
      <h2>{t('Why This Matters')}</h2>
      <p>
        {t(
          'Bartz v. Anthropic sends a clear message to the AI industry: data provenance matters. A transformative use does not cure an unlawful acquisition. While the ruling supports training models on copyrighted works, those works must be obtained legitimately.',
        )}
      </p>
      <p>
        {t(
          'The ruling is a decision of a single US district court and is not binding on other courts. In a parallel case decided the same month, Kadrey v. Meta, another judge in the same district also found fair use, but on narrower reasoning, and warned that AI outputs that dilute the market for original works could weigh against it in future cases.',
        )}
      </p>
      <p>
        {t(
          'For creators, the case shows that class actions can secure substantial recoveries from large technology companies. With the door left open for future claims over AI-generated outputs, the copyright debate is far from over, but the rules of engagement are becoming clearer.',
        )}
      </p>
      <h2>{t('Case Details')}</h2>
      <ul className="article-sources">
        <li>Bartz v. Anthropic PBC, No. 3:24-cv-05417 (N.D. Cal.)</li>
        <li>{t('Fair use ruling: 23 June 2025 (Judge William Alsup)')}</li>
        <li>{t('Settlement: $1.5 billion, class of approximately 500,000 works')}</li>
      </ul>
    </ArticlePage>
  );
}
