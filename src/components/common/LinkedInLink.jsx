import { LinkedInIcon } from './Icons';

/* name: whose page it is, for screen readers. */
export default function LinkedInLink({ href, name, className = 'home-link' }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className={`linkedin-link ${className}`}
      aria-label={`LinkedIn: ${name}`}
    >
      <LinkedInIcon />
      LinkedIn
    </a>
  );
}
