import ServicePage from '../../components/services/ServicePage';
import content from '../../data/services/technology-data.json';
import rows from '../../i18n/services/technology-data.json';

export default function TechnologyData() {
  return <ServicePage path="/services/technology-data" content={content} rows={rows} />;
}
