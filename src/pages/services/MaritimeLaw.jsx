import ServicePage from '../../components/services/ServicePage';
import content from '../../data/services/maritime-law.json';
import rows from '../../i18n/services/maritime-law.json';

export default function MaritimeLaw() {
  return <ServicePage path="/services/maritime-law" content={content} rows={rows} />;
}
