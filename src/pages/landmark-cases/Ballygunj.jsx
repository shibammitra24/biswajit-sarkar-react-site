import CasePage from '../../components/cases/CasePage';
import rows from '../../i18n/landmark-cases/ballygunj.json';

const CONTENT = {
  docTitle: '6 Ballygunge Place Trademark Case | Biswajit Sarkar - IP Law Firm Kolkata',
  colour: 'peach',
  lead: "We registered a restaurant's postal address as a trademark, after the Trade Marks Registry had first refused it.",
  service: { to: '/services/trademark', label: 'Our trademark services' },
  imageAlt: 'The dining room of the restaurant 6 Ballygunge Place, with its logo',
  facts: [
    ['Trademark', '6 Ballygunge Place'],
    ['Client', 'The Savourites, now Hospitality Pvt. Ltd'],
    ['Used for', 'Restaurant services'],
    ['Office', 'Trade Marks Registry, India'],
    ['Result', 'Registered'],
  ],
  sections: [
    {
      heading: 'The client',
      text: 'The Savourites (now Hospitality Pvt. Ltd) own the restaurant 6 Ballygunge Place in Kolkata. The restaurant is named after its postal address, and the owners wanted to register this name as a trademark.',
    },
    {
      heading: 'The objection',
      text: 'The Trade Marks Registry first refused the application, because the name is also a street address.',
    },
    {
      heading: 'Our argument',
      text: 'Biswajit Sarkar and the team argued that the name had become distinctive. Customers knew 6 Ballygunge Place as the name of the restaurant, and not only as a place in the city.',
    },
    {
      heading: 'The result',
      text: 'The Registry registered 6 Ballygunge Place as a trademark, and the owners now have the exclusive right to use the name for their restaurant business. It is the first address to be registered as a trademark in India.',
    },
  ],
};

export default function Ballygunj() {
  return <CasePage path="/landmark-cases/ballygunj" content={CONTENT} rows={rows} />;
}
