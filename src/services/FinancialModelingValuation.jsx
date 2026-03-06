import ServiceLayout from '../layouts/ServiceLayout';
import { services } from '../data/servicesData';
const ID_MAP = {
  VirtualCFO: 'virtual-cfo',
  FinancialModelingValuation: 'financial-modelling-valuation',
  FinancialPlanningAnalysis: 'financial-planning-analysis',
  ExcelAutomation: 'excel-automation',
  VATReturnFilings: 'vat-return-filings',
};
export default function FinancialModelingValuation() {
  const service = services.find((s) => s.id === ID_MAP['FinancialModelingValuation']);
  return <ServiceLayout service={service} />;
}
