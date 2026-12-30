import ServicePage from '../../components/services/ServicePage';
import content from '../../data/services/copyright.json';
import rows from '../../i18n/services/copyright.json';

export default function Copyright() {
  return <ServicePage path="/services/copyright" content={content} rows={rows} />;
}
