import ServicePage from '../../components/services/ServicePage';
import content from '../../data/services/ip-litigation.json';
import rows from '../../i18n/services/ip-litigation.json';

export default function IpLitigation() {
  return <ServicePage path="/services/ip-litigation" content={content} rows={rows} />;
}
