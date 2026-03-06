import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import './styles.css';

import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import BookConsultation from './pages/BookConsultation.jsx';
import NotFound from './pages/NotFound.jsx';

import AccountingBookkeeping from './services/AccountingBookkeeping.jsx';
import VirtualCFO from './services/VirtualCFO.jsx';
import FinancialModelingValuation from './services/FinancialModelingValuation.jsx';
import FinancialPlanningAnalysis from './services/FinancialPlanningAnalysis.jsx';
import ExcelAutomation from './services/ExcelAutomation.jsx';
import VATReturnFilings from './services/VATReturnFilings.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book-consultation" element={<BookConsultation />} />

          <Route path="/services/accounting-bookkeeping" element={<AccountingBookkeeping />} />
          <Route path="/services/virtual-cfo" element={<VirtualCFO />} />
          <Route path="/services/financial-modelling-valuation" element={<FinancialModelingValuation />} />
          <Route path="/services/financial-planning-analysis" element={<FinancialPlanningAnalysis />} />
          <Route path="/services/excel-automation" element={<ExcelAutomation />} />
          <Route path="/services/vat-return-filings" element={<VATReturnFilings />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </Router>
  );
}
