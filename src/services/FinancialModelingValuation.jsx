import ServiceLayout from '../layouts/ServiceLayout';
import { services } from '../data/servicesData';
import { Helmet } from 'react-helmet-async';

const ID_MAP = {
  VirtualCFO: 'virtual-cfo',
  FinancialModelingValuation: 'financial-modelling-valuation',
  FinancialPlanningAnalysis: 'financial-planning-analysis',
  ExcelAutomation: 'excel-automation',
  VATReturnFilings: 'vat-return-filings',
};
export default function FinancialModelingValuation() {
  const service = services.find((s) => s.id === ID_MAP['FinancialModelingValuation']);
  return (
    <>
      <Helmet>
        <title>Financial Modeling & Valuation Services | Prasad Galgale</title>
        <meta
          name="description"
          content="Professional financial modeling and valuation services for businesses and investors. Accurate projections and valuations for informed decision-making."
        />
        <link
          rel="canonical"
          href="https://www.prasadgalgale.com/services/financial-modelling-valuation"
        />
      </Helmet>
      <ServiceLayout service={service} />
    </>
  );
}
