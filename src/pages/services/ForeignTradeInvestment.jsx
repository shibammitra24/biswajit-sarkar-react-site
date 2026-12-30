import ServicePage from '../../components/services/ServicePage';
import content from '../../data/services/foreign-trade-investment.json';
import rows from '../../i18n/services/foreign-trade-investment.json';

export default function ForeignTradeInvestment() {
  return <ServicePage path="/services/foreign-trade-investment" content={content} rows={rows} />;
}
