import ServicePage from '../../components/services/ServicePage';
import content from '../../data/services/international-filings.json';
import rows from '../../i18n/services/international-filings.json';

export default function InternationalFilings() {
  return <ServicePage path="/services/international-filings" content={content} rows={rows} />;
}
