import { Link } from 'react-router-dom';
import { exploreLinks, mainLinks, serviceLinks } from '../../data/navigation';
import { useTranslations } from '../../i18n/LanguageContext';

/* --d staggers the opening animation: each title and each row of links gets the next step.
   columns: how many links a row has on wide screens. */
const GROUPS = [
  { name: 'main', title: 'Main menu', links: mainLinks, listClass: 'sidebar-links-col', delay: 0 },
  { name: 'services', title: 'Services', links: serviceLinks, listClass: 'sidebar-services-grid', columns: 2, delay: 1 },
  { name: 'explore', title: 'Explore', links: exploreLinks, listClass: 'sidebar-links-col', delay: 2 },
];

export default function Sidebar({ open, onClose, activePath }) {
  const t = useTranslations();

  return (
    <>
      <div className={open ? 'sidebar-overlay open' : 'sidebar-overlay'} onClick={onClose} />
      <aside
        className={open ? 'sidebar open' : 'sidebar'}
        id="sidebar"
        aria-label="Site Navigation"
        aria-hidden={!open}
      >
        <div className="menu-grid">
          {GROUPS.map(({ name, title, links, listClass, columns = 1, delay }) => (
            <div key={name} className={`sidebar-group sidebar-group--${name}`}>
              <div className="sidebar-group-title" style={{ '--d': delay }}>
                {t(title)}
              </div>
              <div className={listClass}>
                {links.map(({ to, label }, i) => (
                  <Link
                    key={to}
                    to={to}
                    className={to === activePath ? 'sidebar-link current' : 'sidebar-link'}
                    style={{ '--d': delay + Math.floor(i / columns) + 1 }}
                    onClick={onClose}
                  >
                    <span className="sidebar-link-text">{t(label)}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </aside>
    </>
  );
}
