# Developer guide

This site was 37 static HTML files. It is now a React 19 app (React Router, Vite, plain CSS plus Tailwind CSS) with the
same design and content. See the [README](README.md) for commands and the folder overview.

Start with `src/routes.js`, `src/components/layout/Page.jsx` and `src/pages/Contacts.jsx`.

## What changed

| Before | Now |
| --- | --- |
| Nav, sidebar and footer copied into every file | One copy each in `src/components/layout/` |
| Translation script copied into every page | `t()` function, with translations in `src/i18n/` |
| Inline scripts | React components with state |
| Repeated cards in HTML | Arrays in `src/data/` |
| `/services/patent.html` | `/services/patent`. Old addresses redirect; `routes.js` lists both |

## How it works

**Pages.** Each page returns its content inside `<Page>`, which adds the title, styles, nav and footer.
Its props are explained in `Page.jsx`.

**Styles.** Pages reuse the same class names with different rules, so each page's CSS is applied only
while that page is open.
- Import page CSS with `?inline` and pass it to `<Page styles={...}>`. A normal import would affect
  every page.
- Keep the order in `STYLES`: page file first, then `site-nav`, then the other shared files.
- Some files in `styles/pages/` serve several pages. Search for the file name before editing one.

**Tailwind.** Utility classes work in any component. The setup, and why it differs from the default, is in
`src/styles/tailwind.css`. The reset (Preflight) is off so the existing pages keep their look.

**Translations.** Each row is `[English, Español, Français, Deutsch, Italiano]`, and the English text is
the key. If you edit English text, edit its row too, or the other languages silently show English.
A page's own rows are used first, then `common.json`.

**Links.** Use `<Link>` for pages and for in-page links such as `#subscribe`. A plain `<a>` to another
page reloads the whole app.

**Leave these as they are:**
- The `getComputedStyle` line in `RootLayout.jsx`. Without it, Chrome can glide to the top of a new page.
- `history.replaceState` in `useHashTabs.js`. A router navigation would make the page jump.
- The `data-` attributes in `useScrollReveal.js`. React would overwrite classes.

## Common tasks

**Edit a list:** change the file in `src/data/` and add translations for new text. `navigation.js` holds
the menu and footer links, and `insights.js` the blog, news and event cards on the home page.

**Add a blog post, news item or event:**
1. Copy a similar page in `src/pages/` and rename the component.
2. Create its translations file in `src/i18n/` (`[]` if there are none) and import it as `rows`.
3. Add it to `src/routes.js`. `legacy` is required, so use any unused `.html` address.
4. Add a card to `src/data/insights.js`.

**Add a service page:** do steps 1 to 3, starting from `services/Trademark.jsx`. `TABS` must match the
tab and panel ids. Then add it to both service lists in `navigation.js`.

## Known gaps

- **The newsletter form saves nothing,** although it says "Thank you for subscribing!"
- The contact and application forms are sent by the scripts in `api/` and need the settings in `.env.example`.
- The Privacy Policy, Terms and Sitemap pages do not exist, so their links go nowhere.
- Most of the Career page is English only. Its translations were already lost in the old site.
- Intern photos load from the old backend at `www.biswajitsarkar.com`. Move them to `public/images/`.
- Pages render in the browser, which can hurt search results. Consider pre-rendering.
- There are no automated tests. The migration was compared with the old site in Chrome only.

Search for `TODO` to find where the forms and footer links need work.

## Deployment

Run `npm run build` and upload the contents of `dist/` to the root of the domain, not a subfolder.
- Return `index.html` for any address that is not a file (nginx: `try_files $uri /index.html;`).
  Otherwise `/about` gives a 404 when opened directly.
- Delete the old `.html` pages from the server, or visitors will get those instead of the redirects.
