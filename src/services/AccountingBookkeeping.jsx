import ServiceLayout from '../layouts/ServiceLayout';
import { services } from '../data/servicesData';

export default function AccountingBookkeeping() {
  const service = services.find((s) => s.id === 'accounting-bookkeeping');
  return <ServiceLayout service={service} />;
}
