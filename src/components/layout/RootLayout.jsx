import { useLayoutEffect, useRef } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom';

/* The site's CSS turns on smooth scrolling. That is right for in-page links (#subscribe),
   but a new page should simply start at the top, so it is switched off for page changes.
   Must be rendered before <ScrollRestoration />, which does the scrolling. */
function ScrollBehavior() {
  const location = useLocation();
  const previousPath = useRef(null);

  useLayoutEffect(() => {
    const samePage = previousPath.current === location.pathname;
    const root = document.documentElement;
    root.style.scrollBehavior = samePage ? '' : 'auto';
    // Reading the style applies it now; otherwise Chrome still scrolls with the old value.
    void getComputedStyle(root).scrollBehavior;
    previousPath.current = location.pathname;
  }, [location]);

  return null;
}

export default function RootLayout() {
  return (
    <>
      <ScrollBehavior />
      <Outlet />
      <ScrollRestoration />
    </>
  );
}
