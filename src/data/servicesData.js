import quickbooksLogo from "../assets/tools/quickbooks.svg";
import zohoLogo from "../assets/tools/zoho.jpeg";
import tallyLogo from "../assets/tools/tally.png";
import xeroLogo from "../assets/tools/xero.svg";
import vba from "../assets/images/vba.png";
import ecommercePdf from "../assets/pdf/E-commerce Financial Model.pdf";
import pepsicoPdf from "../assets/pdf/PepsiCo Inc Valuation Model Portfolio.pdf";
import saasPdf from "../assets/pdf/SaaS Financial Model.pdf";

export const services = [
  {
    id: "accounting-bookkeeping",
    path: "/services/accounting-bookkeeping",
    title: "Accounting & Bookkeeping",
    icon: "📒",
    tagline: "Clean books. Reliable numbers. Tax-ready records.",
    description:
      "Full-cycle bookkeeping from initial setup through month-end and year-end close.",
    highlights: [
      "Chart of accounts setup & restructuring",
      "Catch-up bookkeeping for backlogged records",
      "Daily, weekly & monthly transaction recording",
      "Bank and credit card reconciliations",
      "Month-end and year-end closing support",
      "P&L, Balance Sheet & Cash Flow Statements",
      "VAT & GST compliance",
    ],
    deliverables: [
      {
        title: "Monthly Financial Reports",
        desc: "P&L, Balance Sheet and Cash Flow — formatted and ready to use.",
      },
      {
        title: "Reconciliation Files",
        desc: "Bank and card reconciliations across all accounts.",
      },
      {
        title: "Tax-Ready Records",
        desc: "VAT & GST-compliant records structured for smooth filing.",
      },
      {
        title: "Software Setup",
        desc: "QuickBooks, Zoho Books, Xero or Tally configured for your business.",
      },
    ],
    mediaType: "video",
    mediaHeading: "Inside the Books",
    mediaItems: [
      {
        src: "https://www.youtube.com/embed/6_zMhMlsr_g",
      },
      {
        src: "https://www.youtube.com/embed/m7zeQGGlrn4",
      },
      {
        src: "https://www.youtube.com/embed/UlKiIQ5cn5g",
      },
      {
        src: "https://www.youtube.com/embed/OgwKsyu95eA",
      },
    ],
    tools: [
      { name: "QuickBooks", logo: quickbooksLogo },
      { name: "Zoho Books", logo: zohoLogo },
      { name: "Tally ERP", logo: tallyLogo },
      { name: "Xero", logo: xeroLogo },
    ],
  },
  {
    id: "virtual-cfo",
    path: "/services/virtual-cfo",
    title: "Virtual CFO Services",
    icon: "📊",
    tagline: "CFO-level strategy. Without the full-time cost.",
    description:
      "For growing businesses that need senior financial oversight without a full-time hire. I work as your part-time finance partner — embedded in your decision-making.",
    highlights: [
      "Monthly management accounts",
      "Profitability analysis by product, geography or team",
      "Cash flow forecasting & working capital management",
      "Budgeting, target-setting & variance analysis",
      "Investor packs and board-ready financial reports",
      "Vendor negotiations & cost optimisation",
      "Quarterly business reviews with recommendations",
    ],
    deliverables: [
      {
        title: "Monthly Finance Pack",
        desc: "Management accounts with dashboards — not just numbers.",
      },
      {
        title: "Three Statement financial models",
        desc: "Integrated Income Statement, Balance Sheet and Cash Flow models.",
      },
      {
        title: "Cash Flow Forecast",
        desc: "13-week rolling cash forecast to support operational decisions.",
      },
      {
        title: "Financial Planning & Analysis",
        desc: "Deep-dive analysis of margins and drivers.",
      },
      {
        title: "Budget vs Actuals",
        desc: "Variance analysis with explanations and corrective actions.",
      },
      {
        title: "Board Reports",
        desc: "Financial packs for fundraising or governance reviews.",
      },
      {
        title: "Unit Economics Analysis",
        desc: "Profitability analysis at product, customer segment or project level.",
      },
      {
        title: "Spend Optimization",
        desc: "Analysis of spending patterns and recommendations for cost reduction.",
      },
    ],
    mediaType: "none",
    mediaItems: [],
  },
  {
    id: "financial-modelling-valuation",
    path: "/services/financial-modelling-valuation",
    title: "Financial Modelling & Valuation",
    icon: "📈",
    tagline: "From forecasts to funding confidence.",
    description:
      "Models that are fully linked, assumptions-driven, and structured so that updating them each month never requires rebuilding from scratch.",
    highlights: [
      "Three-statement integrated models",
      "DCF valuation with scenario & sensitivity analysis",
      "SaaS models — MRR, churn, CAC, LTV",
      "E-commerce models — inventory, unit economics",
      "Startup projections for seed & early-stage rounds",
      "Rolling forecasts with actuals variance tracking",
      "Cost models for manufacturing, mining, pharma",
    ],
    deliverables: [
      {
        title: "Integrated Financial Model",
        desc: "Income Statement, Balance Sheet and Cash Flow — all linked.",
      },
      {
        title: "Valuation Analysis",
        desc: "DCF, comps, and scenario tables built for investor presentation.",
      },
      {
        title: "Assumptions Dashboard",
        desc: "Single-page driver sheet so updates take minutes, not hours.",
      },
      {
        title: "Charts & Outputs",
        desc: "Presentation-ready charts and KPI summaries.",
      },
    ],
    mediaType: "pdf",
    mediaHeading: "Financial Models and Valuations walkthrough",
    mediaItems: [
      {
        label: "PepsiCo Inc Valuation Model",
        src: pepsicoPdf,
      },
      { label: "E-commerce Financial Model", src: ecommercePdf },
      {
        label: "SaaS Financial Model",
        src: saasPdf,
      },
    ],
  },
  {
    id: "financial-planning-analysis",
    path: "/services/financial-planning-analysis",
    title: "Financial Planning & Analysis",
    icon: "🗓️",
    tagline: "From data to actionable insights.",
    description:
      "Financial Planning & Analysis support for businesses that need rigorous budgeting, forecasting, and performance analysis to drive confident decisions.",
    highlights: [
      "Annual budgeting and quarterly reforecast cycles",
      "KPI design and performance dashboards",
      "Business unit and segment P&L analysis",
      "Scenario planning — upside, base, downside",
      "Cost centre reviews and overhead benchmarking",
      "Management reporting packs for leadership teams",
    ],
    deliverables: [
      {
        title: "Annual Budget Model",
        desc: "Bottom-up budget aligned to business strategy.",
      },
      {
        title: "KPI Dashboard",
        desc: "Live dashboard tracking the metrics that matter most.",
      },
      {
        title: "Scenario Models",
        desc: "Upside, base and downside scenarios with sensitivities.",
      },
      {
        title: "Management Reports",
        desc: "Monthly packs designed for fast decision-making.",
      },
    ],
    mediaHeading: "Beyond the Spreadsheet",
    mediaType: "video",
    mediaItems: [
      {
        src: "https://www.youtube.com/embed/fNqlkQzGX-o",
      },
    ],
  },
  {
    id: "excel-automation",
    path: "/services/excel-automation",
    title: "Excel Automation",
    icon: "⚡",
    tagline: "Less manual work. More accurate outputs.",
    description:
      "Custom Excel tools that eliminate repetition, reduce errors, and give finance teams back their time. Proven to reduce task time by up to 80%.",
    highlights: [
      "Automated month-end reporting tools",
      "Macros for reconciliations & invoice generation",
      "Dynamic dashboards — revenue, margins, cash",
      "Excel integrated with Outlook, Word & Access",
      "Data transformation pipelines from raw sources",
      "MIS reports, GST working files & variance sheets",
    ],
    deliverables: [
      {
        title: "VBA Macros for Automation",
        desc: "Custom macros to automate any repetitive Excel task you have.",
      },
      {
        title: "Automated Report Tool",
        desc: "Refresh with new data in one click — outputs in minutes.",
      },
      {
        title: "Reconciliation Macro",
        desc: "Month-end rec automated with audit trail built in.",
      },
      {
        title: "Management Dashboard",
        desc: "Dynamic dashboard showing live P&L, margins and cash.",
      },
    ],
    mediaHeading: "Excel Automation in Action",
    mediaType: "image",
    mediaItems: [{ src: vba }],
  },
  {
    id: "vat-return-filings",
    path: "/services/vat-return-filings",
    title: "VAT Return Filings",
    icon: "🧾",
    tagline: "Compliant. Accurate. Filed on time.",
    description:
      "End-to-end VAT return preparation and filing for UK and UAE-based businesses, with a focus on accuracy and deadline compliance.",
    highlights: [
      "VAT registration and scheme selection",
      "Quarterly VAT return preparation",
      "Input and output tax reconciliation",
      "Partial exemption calculations",
    ],
    deliverables: [
      {
        title: "VAT Return File",
        desc: "Fully reconciled return ready for submission.",
      },
      {
        title: "Reconciliation Workings",
        desc: "Supporting schedules for input and output tax.",
      },
      {
        title: "Compliance Review",
        desc: "Pre-submission review to catch errors before filing.",
      },
      {
        title: "Filing Confirmation",
        desc: "Confirmation and records retained for audit trail.",
      },
    ],
    mediaType: "none",
    mediaItems: [],
  },
];

export const testimonials = [
  {
    text: "Prasad helped us when we were just starting our waffle cart business. Being first-time entrepreneurs, we had no clue about bookkeeping and compliance. He set up everything from scratch — GST registration, accounting software, daily sales tracking. His income tax planning saved us almost 20% in the first year itself. Very patient in explaining things to non-finance people like us. Highly recommended for food startups!",
    name: "Pruthvi Boruti",
    company: "Boruti Foods OPC",
    designation: "Director",
    stars: 5,
  },
  {
    text: "We engaged Prasad for our seed funding round preparation. His financial modelling was exceptional — he built a 5-year projection model that impressed our investors. The cash flow analysis helped us identify our burn rate issues early. Also appreciated his quick turnaround on MIS reports. For tech startups needing strong financial preparation, he's your man.",
    name: "Nehal Bhupal Kothale",
    company: "Galactic Techworks Pvt. Ltd.",
    designation: "Director",
    stars: 5,
  },
  {
    text: "Prasad transformed our chaotic finances completely. Our previous accountant left records in total mess — mismatched entries, no proper invoicing system, GST filings pending. Prasad spent 2 months cleaning everything, reconciling 8 months of data, and setting up FreshBooks. His attention to detail is remarkable.",
    name: "Vikrant Gokhale",
    company: "GBN Social Association",
    designation: "Director",
    stars: 5,
  },
  {
    text: "Working with Prasad for almost 2 years now. What stands out is his proactive approach to tax saving — he doesn’t just file returns, he plans throughout the year. His knowledge of Section 80JJAA and R&D benefits saved us lakhs. The management dashboard he created gives a real-time view of revenue, expenses, and margins. Worth every rupee!",
    name: "Govind Bobade",
    company: "Givantis IT OPC",
    designation: "Director",
    stars: 5,
  },
  {
    text: "Prasad's financial modelling skills are top-notch. We needed profitability analysis at project level for 12+ clients, and he built custom Excel models that automatically calculate margins, resource costs, and overheads. His weekly reports help us make quick business decisions. His CFO advisory on vendor negotiations and payment terms improved our working capital significantly.",
    name: "Vasundhara Parihar",
    company: "Hyperminds Tech Pvt. Ltd.",
    designation: "Director",
    stars: 5,
  },
  {
    text: "As a fintech DSA, we have complex commission structures and reconciliation challenges. Prasad set up a brilliant system for tracking payout vs receivables. His cash flow forecasting helped us plan our expansion to new cities. His guidance on TDS compliance for our agents was spot-on. Rare to find CAs who understand fintech business models!",
    name: "Prateek Desai",
    company: "Rupeeyan Fintech Pvt. Ltd.",
    designation: "Director",
    stars: 5,
  },
  {
    text: "We've been in business 12 years but never had proper CFO-level insights until Prasad came onboard. He doesn't just maintain books — he analyzes profitability by service line, client, and even employee productivity. His quarterly business reviews with data-backed recommendations have changed how we strategize. The financial discipline he brought is invaluable.",
    name: "Satej Parandekar",
    company: "Satej Infotech Pvt. Ltd.",
    designation: "Director",
    stars: 5,
  },
  {
    text: "Prasad helped us during our incorporation and initial setup phase. He guided us on optimal business structure, helped with project costing for custom statue orders, and set up inventory management. His Excel tracker for raw materials helps us control costs effectively. Very creative in solving unique problems of niche businesses like ours!",
    name: "Roopali Kumbhar",
    company: "Stazooo Statue Art Studios Pvt. Ltd.",
    designation: "Director",
    stars: 5,
  },
  {
    text: "His bookkeeping is always up-to-date, making audits stress-free. He also helped us claim maximum deductions under the professional services category. Excellent support!",
    name: "Director",
    company: "Swamideep Multiservices Pvt. Ltd.",
    designation: "Director",
    stars: 5,
  },
  {
    text: "Prasad has been handling our accounts for 2 years with great efficiency. His understanding of the pharma sector — batch tracking, expiry management, MRP calculations — is impressive. The profitability reports help us identify which medicine categories give the best margins. His tax planning around inventory valuation saved significant amounts. Trustworthy professional.",
    name: "Amit Ingale",
    company: "Swasan Pharmaceuticals Pvt. Ltd.",
    designation: "Director",
    stars: 5,
  },
  {
    text: "Best decision was hiring Prasad as our virtual CFO. His monthly financial reports are detailed yet easy to understand — P&L by product, cash flow statements, variance analysis. He restructured our chart of accounts which improved reporting quality drastically. His advice on fund management and optimal cash reserves helped us navigate tough months. Highly skilled!",
    name: "Ashish Phalle",
    company: "Verotus Dist. Pvt. Ltd.",
    designation: "Director",
    stars: 5,
  },
  {
    text: "Prasad's expertise in cost management for mining operations is exceptional. He developed costing models covering extraction costs, transportation, royalties, and overheads per ton. His analysis of fixed vs variable costs helped us improve margins.",
    name: "Anant Joshi",
    company: "Vyaghreshwar Mines and Minerals Pvt. Ltd.",
    designation: "Director",
    stars: 5,
  },
  {
    text: "We approached Prasad to set up our pharmacy books from day one. He configured software for our retail operations, trained staff on billing, and established a daily reconciliation process. His GST optimization strategies saved us from many compliance pitfalls. Monthly financial statements are always on time. Great experience working with him!",
    name: "Snehal Rohit Teli",
    company: "Family Pharmacy (Bhogavati) LLP",
    designation: "Designated Partner",
    stars: 5,
  },
  {
    text: "Prasad's regular bookkeeping service is very reliable. Our previous records were completely messed up with inventory mismatches and missing vouchers. He cleaned the entire data, implemented a proper stock management system, and now everything is systematic.",
    name: "Rakesh Anandrao Patil",
    company: "Family Pharmacy Medimart LLP",
    designation: "Designated Partner",
    stars: 5,
  },
  {
    text: "Construction accounting is complicated with project-wise tracking, retention money, and TDS on contractors. Prasad handles all this smoothly. He created project-wise P&L statements and cash burn reports that help us monitor each site's performance. Knows real estate business well!",
    name: "Partner",
    company: "Infinitee Constructions LLP",
    designation: "Partner",
    stars: 5,
  },
  {
    text: "Prasad understands mining sector cost structures very well. He prepared detailed cost sheets breaking down per-ton extraction costs, analyzed equipment utilization, and identified cost-saving opportunities worth lakhs annually. His financial reports for bank credit facilities were professionally prepared. His knowledge of environmental compliance costs and provisions is thorough. Excellent work!",
    name: "Anant Joshi",
    company: "Vyaghreshwar Mines LLP",
    designation: "Partner",
    stars: 5,
  },
];
