import ServicePage from '../../components/services/ServicePage';
import content from '../../data/services/fashion-law.json';
import rows from '../../i18n/services/fashion-law.json';

export default function FashionLaw() {
  return <ServicePage path="/services/fashion-law" content={content} rows={rows} />;
}
