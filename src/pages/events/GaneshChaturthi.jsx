import ArticlePage from '../../components/articles/ArticlePage';
import rows from '../../i18n/events/ganesh-chaturthi.json';
import { useTranslations } from '../../i18n/LanguageContext';

export default function GaneshChaturthi() {
  const t = useTranslations(rows);

  return (
    <ArticlePage
      path="/events/ganesh-chaturthi"
      docTitle="Worshipping God Of Prosperity - Ganesh Chaturthi | Biswajit Sarkar"
      heading={t('Worshipping God Of Prosperity')}
    >
      <p>
        {t(
          'If you watch the vibrant processions and festive energy unfolding across communities today, you might wonder: who is the elephant-headed figure at the centre of it all? This is Lord Ganesha, the son of Lord Shiva and Goddess Parvati in Hindu mythology, revered as the remover of obstacles and the lord of new beginnings. Ganesh Chaturthi is one of the most popular Hindu festivals, celebrated with great enthusiasm and devotion throughout India and abroad.',
        )}
      </p>
      <p>
        {t(
          "The elephant-headed boy was welcomed into Lord Shiva's family, and every feature of his form carries a meaning.",
        )}
      </p>
      <h2>{t('The Symbolism of Lord Ganesha')}</h2>
      <p>
        {t(
          'Lord Ganesha embodies qualities that serve as an inspiration for life and for business leadership:',
        )}
      </p>
      <ul>
        <li>
          <strong>{t('Wisdom & Concentration:')}</strong>{' '}
          {t(
            'The large head represents knowledge and intellect, while the small eyes stand for concentration.',
          )}
        </li>
        <li>
          <strong>{t('Discernment:')}</strong>{' '}
          {t('The single tusk signifies keeping what is good and letting go of what is not.')}
        </li>
        <li>
          <strong>{t('Adaptability & Efficiency:')}</strong>{' '}
          {t('The trunk reflects efficiency and adaptability in every situation.')}
        </li>
        <li>
          <strong>{t("Absorbing Life's Dualities:")}</strong>{' '}
          {t('The large stomach takes in both the good and the bad of life.')}
        </li>
        <li>
          <strong>{t('Prompt Action:')}</strong>{' '}
          {t('The mouse, his vehicle, symbolises quick and nimble action.')}
        </li>
      </ul>
      <h2>{t('Ganesh Chaturthi and the Business Community')}</h2>
      <p>
        {t(
          'Lord Ganesha is worshipped widely by Hindus as a bringer of prosperity, happiness and wealth, and the business community observes his rituals with particular devotion. Before launching a new venture, signing a major contract or entering a new financial arrangement, it is customary to invoke Lord Ganesha for success and prosperity.',
        )}
      </p>
      <h2>{t('How Biswajit Sarkar Law Firm Assists You')}</h2>
      <p>
        {t(
          'Just as Lord Ganesha is invoked to clear obstacles from a new venture, Biswajit Sarkar IP Law Firm protects your brand, inventions and business assets from legal challenges through comprehensive IP management:',
        )}
      </p>
      <ul>
        <li>{t('Securing trademark and brand registrations before market launch.')}</li>
        <li>
          {t(
            'Protecting intellectual property through patents, design registrations and corporate advisory.',
          )}
        </li>
        <li>{t('Resolving business disputes and defending brands against infringement.')}</li>
      </ul>
      <p className="article-note">
        {t('Photo:')}{' '}
        <a
          href="https://www.pexels.com/photo/majestic-ganesh-idol-at-mumbai-festival-celebration-28524447/"
          target="_blank"
          rel="noopener"
        >
          Pexels
        </a>
      </p>
    </ArticlePage>
  );
}
