import { useEffect, useState } from 'react';

/* Tabs whose selection is kept in the URL hash, so a tab can be linked to directly. */
export default function useHashTabs(ids) {
  const fromHash = () => {
    const id = window.location.hash.slice(1);
    return ids.includes(id) ? id : null;
  };
  const [active, setActive] = useState(() => fromHash() ?? ids[0]);

  useEffect(() => {
    const onHashChange = () => {
      const id = fromHash();
      if (id) setActive(id);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  });

  function select(id) {
    setActive(id);
    // Not a router navigation: that would scroll the page to the panel.
    window.history.replaceState(window.history.state, '', `#${id}`);
  }

  return {
    button: (id) => ({
      type: 'button',
      role: 'tab',
      className: id === active ? 'service-tab-btn active' : 'service-tab-btn',
      'aria-selected': id === active,
      onClick: () => select(id),
    }),
    panel: (id) => ({
      id,
      role: 'tabpanel',
      className: id === active ? 'service-tab-panel active' : 'service-tab-panel',
    }),
  };
}
