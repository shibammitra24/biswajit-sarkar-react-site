import CasePage from '../../components/cases/CasePage';
import rows from '../../i18n/landmark-cases/missionaries-of-charity.json';

const CONTENT = {
  docTitle: 'Missionaries of Charity Copyright Case | Biswajit Sarkar - IP Law Firm Kolkata',
  colour: 'blue',
  lead: 'We secured copyright protection for the name of the Missionaries of Charity, to guard it against misuse.',
  service: { to: '/services/copyright', label: 'Our copyright services' },
  imageAlt: 'The Missionaries of Charity emblem: a world map with a rosary',
  facts: [
    ['Protected name', 'Missionaries of Charity'],
    ['Client', 'The Missionaries of Charity congregation'],
    ['Founded', '1950, by Mother Teresa'],
    ['Our service', 'Provided voluntarily'],
    ['Result', 'Copyright protection secured'],
  ],
  sections: [
    {
      heading: 'The client',
      text: 'The Missionaries of Charity is an international religious congregation. Mother Teresa founded it in Calcutta in 1950. Its members care for the poorest people, including orphans and people with leprosy or AIDS.',
    },
    {
      heading: 'The risk',
      text: "The congregation's name is known around the world. People with no connection to it could use the name and present their own activities as its charitable work.",
    },
    {
      heading: 'What we did',
      text: 'Biswajit Sarkar volunteered his legal services to the congregation and secured copyright protection for its name.',
    },
    {
      heading: 'The result',
      text: 'The name is protected by copyright. Some misuse continues, and the congregation still works to protect its name.',
    },
  ],
};

export default function MissionariesOfCharity() {
  return <CasePage path="/landmark-cases/missionaries-of-charity" content={CONTENT} rows={rows} />;
}
