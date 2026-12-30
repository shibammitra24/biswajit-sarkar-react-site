import ServicePage from '../../components/services/ServicePage';
import content from '../../data/services/arbitration-mediation.json';
import rows from '../../i18n/services/arbitration-mediation.json';

export default function ArbitrationMediation() {
  return <ServicePage path="/services/arbitration-mediation" content={content} rows={rows} />;
}
