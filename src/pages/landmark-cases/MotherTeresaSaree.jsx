import CasePage from '../../components/cases/CasePage';
import rows from '../../i18n/landmark-cases/mother-teresa-saree.json';

const CONTENT = {
  docTitle: "Mother Teresa's Blue Saree Trademark Case | Biswajit Sarkar - IP Law Firm Kolkata",
  colour: 'pale',
  lead: 'We registered the blue border of the saree worn by the nuns of the Missionaries of Charity as a trademark.',
  service: { to: '/services/trademark', label: 'Our trademark services' },
  imageAlt: 'A drawing of the blue-bordered saree beside a photo of Mother Teresa wearing it',
  facts: [
    ['Trademark', 'The blue border of the saree'],
    ['Client', 'Missionaries of Charity'],
    ['Office', 'Trade Marks Registry, India'],
    ['Filed', '12 December 2013'],
    ['Registered', '4 September 2016'],
  ],
  sections: [
    {
      heading: 'The design',
      text: 'The border has two narrow blue stripes followed by a wider one. Mother Teresa wore this saree while she worked among the poor in Kolkata, and it is worn by the nuns of the Missionaries of Charity, the congregation she founded.',
    },
    {
      heading: 'The risk',
      text: 'The design was being used unfairly in different parts of the world. The congregation avoids publicity, but making the trademark known helps to prevent such use.',
    },
    {
      heading: 'What we did',
      text: 'On the instructions of the Missionaries of Charity, we filed the trademark applications with the Trade Marks Registry on 12 December 2013 and handled the procedures that followed.',
    },
    {
      heading: 'The result',
      text: 'The trademark was registered on 4 September 2016, nearly three years after we filed. Mother Teresa was declared a saint on the same day.',
    },
  ],
};

export default function MotherTeresaSaree() {
  return <CasePage path="/landmark-cases/mother-teresa-saree" content={CONTENT} rows={rows} />;
}
