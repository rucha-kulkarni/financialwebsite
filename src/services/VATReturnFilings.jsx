import ServiceLayout from '../layouts/ServiceLayout';
import { services } from '../data/servicesData';
import { Helmet } from 'react-helmet-async';

const ID_MAP = {
  VirtualCFO: 'virtual-cfo',
  FinancialModelingValuation: 'financial-modelilng-valuation',
  FinancialPlanningAnalysis: 'financial-planning-analysis',
  ExcelAutomation: 'excel-automation',
  VATReturnFilings: 'vat-return-filings',
};
export default function VATReturnFilings() {
  const service = services.find((s) => s.id === ID_MAP['VATReturnFilings']);
  return (
    <>
      <Helmet>
        <title>VAT Return Filings Services | Prasad Galgale</title>
        <meta
          name="description"
          content="Professional VAT return filing services for businesses. Ensure compliance and avoid penalties with our expert assistance."
        />
        <link
          rel="canonical"
          href="https://www.prasadgalgale.com/services/vat-return-filings"
        />
      </Helmet>
      <ServiceLayout service={service} />
    </>
  );
}
