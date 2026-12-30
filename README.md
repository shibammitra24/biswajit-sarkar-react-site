# Biswajit Sarkar website (React)

React 19, React Router and Vite. New to the project? Read [MIGRATION.md](MIGRATION.md).

```
npm install      # first time only
npm run dev      # local development, http://localhost:5173
npm run build    # production files in dist/
npm run preview  # check the production build locally
```

## Where things are

| Path | Contents |
| --- | --- |
| `src/routes.js` | Every page address, and the old `.html` address that redirects to it |
| `src/pages/` | One component per page |
| `src/components/layout/` | Navigation, sidebar, footer, language switcher (shared by all pages) |
| `src/components/` | Interactive parts: carousels, filters, forms |
| `src/data/` | Team, offices, client logos, sectors, interns, home page cards |
| `src/i18n/` | Translations. `common.json` is shared; the rest are per page |
| `src/styles/` | Shared CSS, with page-specific CSS in `styles/pages/` |
| `public/images/` | Images, addressed as `/images/...` |

## Translations

Rows are `[English, Español, Français, Deutsch, Italiano]`. Wrap text in `t('...')` and add a
row whose first entry matches it exactly. Text without a row stays in English.

## Forms

The forms on `/contacts` and `/career` are emailed by `api/contact.js` and `api/career.js`. Copy `.env.example` to
`.env.local` and fill in the mailbox. On the hosting, add the same names and values as environment variables.

The scripts are written for Vercel. Another host needs its own versions at the same addresses, `/api/contact` and
`/api/career`; until then visitors see an error with the firm's email address.

## Deploying

| Setting | Value |
| --- | --- |
| Node | 22.12 or newer |
| Install | `npm ci` |
| Build | `npm run build` |
| Folder to publish | `dist` |

The site must sit at the root of a domain, not in a subfolder. The server must return `index.html` for any
address that is not a file, otherwise opening `/about` directly gives a 404. This is already set up:

- Vercel: `vercel.json`
- Netlify: `public/_redirects`
- Apache or cPanel: `public/.htaccess`. Upload the contents of `dist/`, including this hidden file.
- nginx: add `try_files $uri /index.html;` to the server settings.

On the firm's existing server, remove the old `.html` pages, or visitors get those instead of the redirects.
