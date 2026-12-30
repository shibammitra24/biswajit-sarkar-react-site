import { useState } from 'react';
import { Link } from 'react-router-dom';
import { footerCompanyLinks, serviceLinks } from '../../data/navigation';
import { useTranslations } from '../../i18n/LanguageContext';

function FooterLinks({ title, links, className }) {
  const t = useTranslations();
  return (
    <nav className={className} aria-label={t(title)}>
      <h2>{t(title)}</h2>
      <ul>
        {links.map(({ to, label }) => (
          <li key={to}>
            <Link to={to}>{t(label)}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function SubscribeForm() {
  const t = useTranslations();
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    // TODO: send the address to your mailing-list service here.
    e.currentTarget.reset();
    setSubscribed(true);
  }

  return (
    <form className="sf-subscribe" onSubmit={handleSubmit}>
      <label htmlFor="footerEmail">{t('Get our articles, case updates and news by email')}</label>
      <div>
        <input
          type="email"
          id="footerEmail"
          name="email"
          autoComplete="email"
          placeholder={t('Your email address')}
          required
        />
        <button type="submit">{t('Subscribe')}</button>
      </div>
      <p aria-live="polite">{subscribed && t('Thank you for subscribing!')}</p>
    </form>
  );
}

export default function Footer() {
  const t = useTranslations();
  return (
    <footer className="site-footer" id="subscribe">
      <div className="sf-top">
        <div className="sf-firm">
          <Link className="sf-logo" to="/">
            <img src="/images/bs_logo.png" alt="Biswajit Sarkar" width="4188" height="1085" />
          </Link>
          <p>
            {t(
              'We are an intellectual property law firm based in Kolkata. Since 1990 we have handled patents, trademarks, copyrights and designs for clients in India and abroad.',
            )}
          </p>
          <SubscribeForm />
        </div>
        <FooterLinks className="sf-services" title="Services" links={serviceLinks} />
        <FooterLinks title="Company" links={footerCompanyLinks} />
      </div>
      <picture className="sf-globe">
        <source media="(max-width: 700px)" srcSet="/images/footer/globe-phone.svg" width="390" height="410" />
        <img src="/images/footer/globe-wide.svg" alt="" width="1440" height="620" loading="lazy" />
      </picture>
      <div className="sf-bottom">
        <p>{t('© 2026 Biswajit Sarkar. All rights reserved.')}</p>
        {/* TODO: point these at real pages once they exist. */}
        <div>
          <Link to="#">{t('Privacy Policy')}</Link>
          <Link to="#">{t('Terms & Conditions')}</Link>
          <Link to="#">{t('Sitemap')}</Link>
        </div>
      </div>
    </footer>
  );
}
