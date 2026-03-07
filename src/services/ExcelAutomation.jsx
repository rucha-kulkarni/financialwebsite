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
export default function ExcelAutomation() {
  const service = services.find((s) => s.id === ID_MAP['ExcelAutomation']);
  return (
    <>
      <Helmet>
        <title>Excel Automation Services | Prasad Galgale</title>
        <meta
          name="description"
          content="Automate your Excel tasks with our professional Excel automation services. Save time and reduce errors with custom solutions."
        />
        <link
          rel="canonical"
          href="https://www.prasadgalgale.com/services/excel-automation"
        />
      </Helmet>
      <ServiceLayout service={service} />
    </>
  );
}
