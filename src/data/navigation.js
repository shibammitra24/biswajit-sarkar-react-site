import { practiceAreas } from './practiceAreas';

export const mainLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/team', label: 'Team' },
  { to: '/contacts', label: 'Contact' },
];

export const serviceLinks = practiceAreas.map(({ to, title }) => ({ to, label: title }));

export const exploreLinks = [
  { to: '/highlights', label: 'Highlights' },
  { to: '/references', label: 'References' },
  { to: '/clients', label: 'Clients' },
  { to: '/career', label: 'Career' },
  { to: '/testimonials', label: 'Testimonials' },
];

export const footerCompanyLinks = [
  { to: '/about', label: 'About Us' },
  { to: '/team', label: 'Team' },
  { to: '/highlights', label: 'Highlights' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/career', label: 'Career' },
  { to: '/contacts', label: 'Contact' },
];

export const legalLinks = [
  { to: '/terms', label: 'Terms of use' },
  { to: '/privacy', label: 'Privacy' },
  { to: '/disclaimer', label: 'Disclaimer' },
  { to: '/sitemap', label: 'Sitemap' },
];
