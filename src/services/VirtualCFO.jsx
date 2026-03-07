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
export default function VirtualCFO() {
  const service = services.find((s) => s.id === ID_MAP['VirtualCFO']);
  return (
    <>
      <Helmet>
        <title>Virtual CFO Services | Prasad Galgale</title>
        <meta
          name="description"
          content="Professional virtual CFO services for businesses. Get expert financial guidance without the overhead of hiring a full-time executive."
        />
        <link
          rel="canonical"
          href="https://www.prasadgalgale.com/services/virtual-cfo"
        />
      </Helmet>
      <ServiceLayout service={service} />
    </>
  );
}
