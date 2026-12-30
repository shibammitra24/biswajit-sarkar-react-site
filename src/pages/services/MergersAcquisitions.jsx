import ServicePage from '../../components/services/ServicePage';
import content from '../../data/services/mergers-acquisitions.json';
import rows from '../../i18n/services/mergers-acquisitions.json';

export default function MergersAcquisitions() {
  return <ServicePage path="/services/mergers-acquisitions" content={content} rows={rows} />;
}
