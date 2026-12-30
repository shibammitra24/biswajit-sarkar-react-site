import ServicePage from '../../components/services/ServicePage';
import content from '../../data/services/trademark.json';
import rows from '../../i18n/services/trademark.json';

export default function Trademark() {
  return <ServicePage path="/services/trademark" content={content} rows={rows} />;
}
