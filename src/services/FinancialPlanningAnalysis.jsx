import ServiceLayout from '../layouts/ServiceLayout';
import { services } from '../data/servicesData';
const ID_MAP = {
  VirtualCFO: 'virtual-cfo',
  FinancialModelingValuation: 'financial-modeling-valuation',
  FinancialPlanningAnalysis: 'financial-planning-analysis',
  ExcelAutomation: 'excel-automation',
  VATReturnFilings: 'vat-return-filings',
};
export default function FinancialPlanningAnalysis() {
  const service = services.find((s) => s.id === ID_MAP['FinancialPlanningAnalysis']);
  return <ServiceLayout service={service} />;
}
