import { Link } from 'react-router-dom';
import { FIRM_LINKEDIN } from '../../data/linkedin';
import { footerCompanyLinks, legalLinks, serviceLinks } from '../../data/navigation';
import { useTranslations } from '../../i18n/LanguageContext';
import LinkedInLink from '../common/LinkedInLink';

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

export default function Footer() {
  const t = useTranslations();
  return (
    <footer className="site-footer">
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
          <LinkedInLink href={FIRM_LINKEDIN} name="Biswajit Sarkar, IP Attorneys" className="sf-linkedin" />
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
        <div>
          {legalLinks.map(({ to, label }) => (
            <Link key={to} to={to}>
              {t(label)}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
