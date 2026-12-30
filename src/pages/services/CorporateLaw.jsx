import ServicePage from '../../components/services/ServicePage';
import content from '../../data/services/corporate-law.json';
import rows from '../../i18n/services/corporate-law.json';

export default function CorporateLaw() {
  return <ServicePage path="/services/corporate-law" content={content} rows={rows} />;
}
