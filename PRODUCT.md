# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences of equal weight (confirmed):

- Businesses, inventors and creators in India who need a patent, trademark, copyright or other right protected.
- Overseas companies and law firms who need intellectual property work done in India.

The site also has a Career page for applicants.

## Product Purpose

The website of Biswajit Sarkar, an intellectual property law firm founded in Kolkata in 1990. It explains the firm's services, shows its record, and leads visitors to contact an office.

## Positioning

Confirmed differentiators, all four together:

- Landmark cases: 6 Ballygunge Place, Missionaries of Charity, and Mother Teresa's blue-bordered saree.
- Practice since 1990.
- Offices in India and abroad.
- Practical, business-first advice within clear timelines.

## Operating Context

Visitors read about a service, a case, the team or the firm's news, then contact an office by phone, email or the query form.

## Capabilities and Constraints

- Services: the sixteen practices listed on the firm's live site, in the same two groups (`src/data/practiceAreas.js`). DMCA is part of Technology, Data and Online Enforcement.
- Five languages: English, Spanish, French, German, Italian. The English text is the translation key, so changing it means updating its row in `src/i18n/`. Most of the Career page is English only.
- Old `.html` addresses redirect to the new ones and must keep working (`src/routes.js`).
- The query form and the application form (with a CV in PDF) are emailed to the firm by the scripts in `api/`, using the mailbox in the `MAIL_` settings.
- The newsletter form saves nothing although it shows a thank-you message.
- The Privacy Policy, Terms and Sitemap pages do not exist yet.
- **Undecided:** the home page lists a Guwahati office and the Contacts page lists Hyderabad instead. Confirm with the firm before changing either or stating an office list.

## Brand Commitments

- Name: Biswajit Sarkar. Logo: `public/images/bs_logo.png`.

## Evidence on Hand

Figures and quotes below are as published on the current site; they have not been checked separately.

- Figures: founded 1990, 3,000+ clients, 315 global clients, 120 awards, 9 office locations.
- Landmark case pages: `src/pages/landmark-cases/`.
- Testimonials: `src/data/homeTestimonials.js`, `src/pages/Testimonials.jsx`.
- Clients by sector and logos: `src/data/sectors.js`, `src/data/clientLogos.js`.
- Team and offices: `src/data/team.js`, `src/data/offices.js`.
- Blogs, news and events: `src/data/insights.js`.

Do not invent case results, testimonials, awards or figures beyond these.

## Product Principles

- Serve Indian and overseas clients equally; neither is an afterthought.
- Support claims with the firm's real cases, clients and history.
- Keep advice and wording practical and clear.
- Make reaching the right office easy from anywhere on the site.
