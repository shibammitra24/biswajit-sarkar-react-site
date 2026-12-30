/* load: code for the page, fetched on first visit. legacy: address in the old HTML site. */
export const routes = [
  { path: '/', legacy: '/index.html', load: () => import('./pages/Home') },
  { path: '/about', legacy: '/about.html', load: () => import('./pages/About') },
  { path: '/career', legacy: '/career.html', load: () => import('./pages/Career') },
  { path: '/clients', legacy: '/clients.html', load: () => import('./pages/Clients') },
  { path: '/contacts', legacy: '/contacts.html', load: () => import('./pages/Contacts') },
  { path: '/highlights', legacy: '/highlights.html', load: () => import('./pages/Highlights') },
  { path: '/references', legacy: '/references.html', load: () => import('./pages/References') },
  { path: '/team', legacy: '/team.html', load: () => import('./pages/Team') },
  { path: '/testimonials', legacy: '/testimonials.html', load: () => import('./pages/Testimonials') },
  {
    path: '/services/patent',
    legacy: '/services/patent.html',
    load: () => import('./pages/services/Patent'),
  },
  {
    path: '/services/trademark',
    legacy: '/services/trademark.html',
    load: () => import('./pages/services/Trademark'),
  },
  {
    path: '/services/copyright',
    legacy: '/services/copyright.html',
    load: () => import('./pages/services/Copyright'),
  },
  {
    path: '/services/industrial-design',
    legacy: '/services/industrial_design.html',
    load: () => import('./pages/services/IndustrialDesign'),
  },
  {
    path: '/services/gi',
    legacy: '/services/GI.html',
    load: () => import('./pages/services/GeographicalIndication'),
  },
  {
    path: '/services/corporate-law',
    legacy: '/services/corporate_law.html',
    load: () => import('./pages/services/CorporateLaw'),
  },
  {
    path: '/services/ip-litigation',
    load: () => import('./pages/services/IpLitigation'),
  },
  {
    path: '/services/international-filings',
    load: () => import('./pages/services/InternationalFilings'),
  },
  {
    path: '/services/foreign-trade-investment',
    load: () => import('./pages/services/ForeignTradeInvestment'),
  },
  {
    path: '/services/arbitration-mediation',
    load: () => import('./pages/services/ArbitrationMediation'),
  },
  {
    path: '/services/maritime-law',
    load: () => import('./pages/services/MaritimeLaw'),
  },
  {
    path: '/services/technology-data',
    load: () => import('./pages/services/TechnologyData'),
  },
  {
    path: '/services/media-entertainment',
    load: () => import('./pages/services/MediaEntertainment'),
  },
  {
    path: '/services/sports-law',
    load: () => import('./pages/services/SportsLaw'),
  },
  {
    path: '/services/fashion-law',
    load: () => import('./pages/services/FashionLaw'),
  },
  {
    path: '/services/mergers-acquisitions',
    load: () => import('./pages/services/MergersAcquisitions'),
  },
  {
    path: '/landmark-cases/ballygunj',
    legacy: '/Landmark_cases/ballygunj.html',
    load: () => import('./pages/landmark-cases/Ballygunj'),
  },
  {
    path: '/landmark-cases/missionaries-of-charity',
    legacy: '/Landmark_cases/missionaries_charity.html',
    load: () => import('./pages/landmark-cases/MissionariesOfCharity'),
  },
  {
    path: '/landmark-cases/mother-teresa-saree',
    legacy: '/Landmark_cases/mother_teresa_saree.html',
    load: () => import('./pages/landmark-cases/MotherTeresaSaree'),
  },
  {
    path: '/blogs/brand-protection',
    legacy: '/blogs/brandprotection.html',
    load: () => import('./pages/blogs/BrandProtection'),
  },
  {
    path: '/blogs/champagne',
    legacy: '/blogs/champagne.html',
    load: () => import('./pages/blogs/Champagne'),
  },
  {
    path: '/blogs/creative-design',
    legacy: '/blogs/creativedesign.html',
    load: () => import('./pages/blogs/CreativeDesign'),
  },
  { path: '/blogs/fifa', legacy: '/blogs/fifa.html', load: () => import('./pages/blogs/Fifa') },
  {
    path: '/blogs/makemytrip',
    legacy: '/blogs/makemytrip.html',
    load: () => import('./pages/blogs/MakeMyTrip'),
  },
  {
    path: '/blogs/who-pays-for-ai',
    legacy: '/blogs/whopaysforai.html',
    load: () => import('./pages/blogs/WhoPaysForAi'),
  },
  {
    path: '/news/delhi-high-court',
    legacy: '/news/delhiHC.html',
    load: () => import('./pages/news/DelhiHighCourt'),
  },
  { path: '/news/dpdp', legacy: '/news/dpdp.html', load: () => import('./pages/news/Dpdp') },
  {
    path: '/news/supreme-court-ai',
    legacy: '/news/sctocourts.html',
    load: () => import('./pages/news/SupremeCourtAi'),
  },
  { path: '/news/ipr-session', legacy: '/news/sessions.html', load: () => import('./pages/news/IprSession') },
  {
    path: '/news/jagannath-temple',
    legacy: '/news/temple.html',
    load: () => import('./pages/news/JagannathTemple'),
  },
  {
    path: '/events/amsterdam-conference',
    legacy: '/events/amsterdamconf.html',
    load: () => import('./pages/events/AmsterdamConference'),
  },
  {
    path: '/events/asean-conference',
    legacy: '/events/aseanconf.html',
    load: () => import('./pages/events/AseanConference'),
  },
  {
    path: '/events/buddha-jayanti',
    legacy: '/events/buddha.html',
    load: () => import('./pages/events/BuddhaJayanti'),
  },
  {
    path: '/events/ganesh-chaturthi',
    legacy: '/events/ganesh.html',
    load: () => import('./pages/events/GaneshChaturthi'),
  },
  {
    path: '/events/janmashtami',
    legacy: '/events/janmashtami.html',
    load: () => import('./pages/events/Janmashtami'),
  },
  {
    path: '/events/rath-yatra',
    legacy: '/events/rathyatra.html',
    load: () => import('./pages/events/RathYatra'),
  },
  { path: '/terms', load: () => import('./pages/legal/Terms') },
  { path: '/privacy', load: () => import('./pages/legal/Privacy') },
  { path: '/disclaimer', load: () => import('./pages/legal/Disclaimer') },
  { path: '/sitemap', load: () => import('./pages/legal/Sitemap') },
];

/* Pages that were renamed or split up. DMCA is now part of Technology, Data and Online Enforcement;
   Other Practices became Sports Law and Fashion Law. */
export const moved = [
  { from: '/services/dmca', to: '/services/technology-data#dmca-takedown' },
  { from: '/services/DMCA.html', to: '/services/technology-data#dmca-takedown' },
  { from: '/services/others', to: '/#expertise' },
  { from: '/services/others.html', to: '/#expertise' },
];
