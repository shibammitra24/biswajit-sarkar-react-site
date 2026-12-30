/* '2026-09-12' as "12 September 2026", in the visitor's language. */
export function longDate(date, lang) {
  return new Date(date).toLocaleDateString(lang === 'en' ? 'en-GB' : lang, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
