import ServicePage from '../../components/services/ServicePage';
import content from '../../data/services/gi.json';
import rows from '../../i18n/services/gi.json';

export default function GeographicalIndication() {
  return <ServicePage path="/services/gi" content={content} rows={rows} />;
}
