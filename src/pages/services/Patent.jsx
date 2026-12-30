import ServicePage from '../../components/services/ServicePage';
import content from '../../data/services/patent.json';
import rows from '../../i18n/services/patent.json';

export default function Patent() {
  return <ServicePage path="/services/patent" content={content} rows={rows} />;
}
