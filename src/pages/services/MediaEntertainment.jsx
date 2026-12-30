import ServicePage from '../../components/services/ServicePage';
import content from '../../data/services/media-entertainment.json';
import rows from '../../i18n/services/media-entertainment.json';

export default function MediaEntertainment() {
  return <ServicePage path="/services/media-entertainment" content={content} rows={rows} />;
}
