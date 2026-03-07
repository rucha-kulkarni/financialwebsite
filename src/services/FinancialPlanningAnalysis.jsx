import ServiceLayout from '../layouts/ServiceLayout';
import { services } from '../data/servicesData';
import { Helmet } from 'react-helmet-async';
const ID_MAP = {
  VirtualCFO: 'virtual-cfo',
  FinancialModelingValuation: 'financial-modeling-valuation',
  FinancialPlanningAnalysis: 'financial-planning-analysis',
  ExcelAutomation: 'excel-automation',
  VATReturnFilings: 'vat-return-filings',
};
export default function FinancialPlanningAnalysis() {
  const service = services.find((s) => s.id === ID_MAP['FinancialPlanningAnalysis']);
  return (
    <>
      <Helmet>
        <title>Financial Planning & Analysis Services | Prasad Galgale</title>
        <meta
          name="description"
          content="Comprehensive financial planning and analysis services to help your business make informed decisions and achieve long-term growth."
        />
        <link
          rel="canonical"
          href="https://www.prasadgalgale.com/services/financial-planning-analysis"
        />
      </Helmet>
      <ServiceLayout service={service} />
    </>
  );
}
