import ServiceLayout from "../layouts/ServiceLayout";
import { services } from "../data/servicesData";
import { Helmet } from "react-helmet-async";

export default function AccountingBookkeeping() {
  const service = services.find((s) => s.id === "accounting-bookkeeping");

  return (
    <>
      <Helmet>
        <title>Accounting & Bookkeeping Services | Prasad Galgale</title>

        <meta
          name="description"
          content="Professional accounting and bookkeeping services for startups and growing businesses. QuickBooks, Zoho Books, Xero and Tally based accounting systems."
        />

        <link
          rel="canonical"
          href="https://www.prasadgalgale.com/services/accounting-bookkeeping"
        />

        <meta
          property="og:title"
          content="Accounting & Bookkeeping Services | Prasad Galgale"
        />

        <meta
          property="og:description"
          content="Reliable bookkeeping and accounting services for startups and growing businesses."
        />

        <meta
          property="og:url"
          content="https://www.prasadgalgale.com/services/accounting-bookkeeping"
        />

        <meta property="og:type" content="website" />
      </Helmet>

      <ServiceLayout service={service} />
    </>
  );
}
