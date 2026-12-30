import ServicePage from '../../components/services/ServicePage';
import content from '../../data/services/sports-law.json';
import rows from '../../i18n/services/sports-law.json';

export default function SportsLaw() {
  return <ServicePage path="/services/sports-law" content={content} rows={rows} />;
}
