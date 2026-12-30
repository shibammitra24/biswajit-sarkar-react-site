import ServicePage from '../../components/services/ServicePage';
import content from '../../data/services/industrial-design.json';
import rows from '../../i18n/services/industrial-design.json';

export default function IndustrialDesign() {
  return <ServicePage path="/services/industrial-design" content={content} rows={rows} />;
}
