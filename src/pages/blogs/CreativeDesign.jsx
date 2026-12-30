import ArticlePage from '../../components/articles/ArticlePage';
import rows from '../../i18n/blogs/creative-design.json';
import { useTranslations } from '../../i18n/LanguageContext';

export default function CreativeDesign() {
  const t = useTranslations(rows);

  return (
    <ArticlePage
      path="/blogs/creative-design"
      docTitle="Creative Design Protection in India | Biswajit Sarkar"
    >
      <p>
        {t(
          "In today's competitive marketplace, the appearance of a product matters. It creates demand. Before buying, customers are generally drawn to a product's design first: a unique shape, an attractive pattern, elegant packaging or a stylised appearance catches the eye and influences the buying decision. That is why businesses invest heavily in creating aesthetic designs that give their products a competitive edge.",
        )}
      </p>
      <p>
        {t(
          'Without proper legal protection, however, competitors can easily copy these creative elements, diluting brand value and taking market share. In India, design protection is governed by the Designs Act, 2000 and the Designs Rules, 2001, which give creators and companies exclusive legal rights over their original visual creations.',
        )}
      </p>
      <h2>{t('What is Design Protection under Indian IP Law?')}</h2>
      <p>
        {t(
          'Under Section 2(d) of the Designs Act, 2000, a "design" means only the features of shape, configuration, pattern, ornament or composition of lines or colours applied to an article, in two-dimensional or three-dimensional form (or both), by any industrial process or means, which in the finished article appeal to and are judged solely by the eye. The definition expressly excludes any mode or principle of construction, anything that is in substance a mere mechanical device, trademarks, property marks and artistic works.',
        )}
      </p>
      <p>
        {t(
          'Design protection therefore covers only the visual features of an article. It does not extend to functional features, mechanical mechanisms or methods of construction, which may instead be protected under patent law.',
        )}
      </p>
      <h2>{t('Key Requirements for Design Registration in India')}</h2>
      <p>
        {t(
          'To be registered by the Controller General of Patents, Designs and Trade Marks, a design must satisfy the following statutory conditions:',
        )}
      </p>
      <ul>
        <li>
          <strong>{t('Novelty and Originality:')}</strong>{' '}
          {t(
            'The design must be new or original. It must not have been published or disclosed in India or anywhere else in the world before the filing date (or the priority date, where priority is claimed).',
          )}
        </li>
        <li>
          <strong>{t('Significantly Distinguishable:')}</strong>{' '}
          {t(
            'It must be significantly distinguishable from known designs or combinations of known designs.',
          )}
        </li>
        <li>
          <strong>{t('Applied to an Article:')}</strong>{' '}
          {t(
            'The design must be capable of being applied to a physical article by an industrial process.',
          )}
        </li>
        <li>
          <strong>{t('No Scandalous or Obscene Matter:')}</strong>{' '}
          {t('The design must not contain scandalous or obscene matter.')}
        </li>
      </ul>
      <h2>{t('Difference Between Design Protection and Copyright / Trademarks')}</h2>
      <p>
        {t(
          'Creators often confuse design registration with copyright and trademark protection. Here is how they differ in practice:',
        )}
      </p>
      <ul>
        <li>
          <strong>{t('Designs vs Copyright:')}</strong>{' '}
          {t(
            'Copyright protects artistic, literary, musical and other works. Under Section 15 of the Copyright Act, 1957, no copyright subsists in a design registered under the Designs Act. And where a design is capable of registration but has not been registered, copyright in it ceases as soon as any article to which it has been applied is reproduced more than 50 times by an industrial process. For products made at scale, design registration is therefore essential.',
          )}
        </li>
        <li>
          <strong>{t('Designs vs Trademarks:')}</strong>{' '}
          {t(
            'A trademark protects brand identifiers (logos, brand names, slogans) that indicate the source of goods and prevent consumer confusion, whereas a design protects the aesthetic shape, surface pattern or configuration of the product itself.',
          )}
        </li>
      </ul>
      <h2>{t('Duration and Renewal of Design Protection')}</h2>
      <p>
        {t(
          'Once a design is registered in India, the rights in it (called "copyright in the design" under the Act) last for an initial period of',
        )}{' '}
        <strong>{t('10 years')}</strong>{' '}
        {t(
          'from the date of registration, which is ordinarily the filing date. The proprietor can extend this by a further',
        )}{' '}
        <strong>{t('5 years')}</strong>{' '}
        {t(
          'by applying, with the prescribed fee, before the initial term expires, giving a maximum protection period of',
        )}{' '}
        <strong>{t('15 years')}</strong>.
      </p>
      <h2>{t('Infringement and Legal Enforcement of Designs')}</h2>
      <p>
        {t(
          "Applying a registered design, or a fraudulent or obvious imitation of it, to an article for sale, or importing or selling such articles without the registered proprietor's consent, constitutes piracy under Section 22 of the Designs Act, 2000. The registered proprietor may:",
        )}
      </p>
      <ul>
        <li>
          {t(
            'Claim a fixed sum for each contravention, subject to the statutory cap per design, recoverable as a contract debt.',
          )}
        </li>
        <li>
          {t(
            'Alternatively, file a suit for damages and an injunction, which may be temporary or permanent, to stop further manufacture and sale.',
          )}
        </li>
        <li>
          {t("Seek delivery-up or destruction of infringing articles, at the court's discretion.")}
        </li>
      </ul>
      <p>
        {t(
          'Where the defendant challenges the validity of the registration as a defence, the suit is transferred to the High Court for decision.',
        )}
      </p>
      <h2>{t('How Biswajit Sarkar Law Firm Assists Clients')}</h2>
      <p>
        {t(
          'Protecting design rights requires thorough novelty searches, accurate classification under the Locarno Classification and structured filing with the Indian Patent Office. Biswajit Sarkar IP Law Firm offers a full range of services, including:',
        )}
      </p>
      <ul>
        <li>{t('Comprehensive design novelty searches and registrability analysis.')}</li>
        <li>{t('Preparing accurate multi-view representations of articles.')}</li>
        <li>
          {t('Handling examination reports and responding to objections raised by the Design Office.')}
        </li>
        <li>
          {t('Prosecuting design piracy suits and defending clients against infringement claims.')}
        </li>
      </ul>
    </ArticlePage>
  );
}
