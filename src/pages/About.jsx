import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import img from "../assets/images/Abt2.png";

const timeline = [
  {
    date: "Sep 2023 – Present",
    title: "Assistant Manager",
    company: "HDFC Asset Management Company",
    desc: "Built Excel automation tools reducing processing time by up to 80%. Developed dynamic dashboards, automated reconciliations, and budget tracking systems.",
  },
  {
    date: "Sep 2023 – Present",
    title: "Freelance Finance Consultant",
    company: "Independent Practice",
    desc: "Bookkeeping, accounting, and CFO services for SMEs across India, UK, US, and UAE. Investor-ready financial  ing for startups and growth-stage businesses.",
  },
  {
    date: "Sep 2019 – Sep 2023",
    title: "Manager",
    company: "Rao and Emmar Chartered Accountants",
    desc: "Led a team across accounting, taxation, and audit. Delivered end-to-end bookkeeping using QuickBooks, Zoho Books, and Tally. Led internal, statutory, and government audits.",
  },
];

const certs = [
  {
    icon: "⚖️",
    title: "Chartered Accountant",
    org: "ICAI — Institute of Chartered Accountants of India",
    badge: "Qualified",
  },
  {
    icon: "📈",
    title: "Financial Modelling & Valuation",
    org: "The WallStreet School India",
    badge: "Certified",
  },
  {
    icon: "🎓",
    title: "Bachelor of Commerce",
    org: "Shivaji University",
    badge: "Graduated",
  },
  {
    icon: "✅",
    title: "QuickBooks ProAdvisor",
    org: "Intuit",
    badge: "Certified",
  },
];

const industries = [
  "IT and Software",
  "Fintech and Loan DSA",
  "Pharmaceuticals",
  "E-Commerce",
  "Construction",
  "Coal Mining",
  "Art and Manufacturing",
  "HR and Staffing",
  "Food and Retail",
  "Startups and SMEs",
  "Financial Services",
  "UK / US / UAE / AUS Clients",
];

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Prasad Galgale</title>
        <meta
          name="description"
          content="Learn about Prasad Galgale, a Chartered Accountant with 7+ years of experience in accounting, taxation, audit, and financial consulting for startups and SMEs across India, UK, US, and UAE."
        />
        <meta
          name="keywords"
          content="Chartered Accountant, Finance Consultant, CFO Services, Bookkeeping, Taxation, Audit, Financial Modeling, India"
        />
        <meta
          property="og:title"
          content="About Prasad Galgale | Chartered Accountant & Finance Expert"
        />
        <meta
          property="og:description"
          content="Discover Prasad Galgale's expertise in providing financial solutions for businesses globally. 7+ years of experience in accounting and finance consulting."
        />
        <meta property="og:type" content="website" />
        <meta name="author" content="Prasad Galgale" />
        <meta name="canonical" href="https://www.prasadgalgale.com/about" />
      </Helmet>
      {/* Hero */}
      <div className="about-hero">
        <div className="container">
          <div className="about-grid">
            <div>
              <div className="about-tag">About Prasad Galgale</div>
              <h1 style={{ marginBottom: "1.25rem" }}>
                Your Numbers, Finally Working For You.
              </h1>
              <p className="about-body" style={{ marginBottom: "1rem" }}>
                I am a Chartered Accountant with 7+ years of experience working
                with small businesses, startups, e-commerce companies, and
                agencies across India, UK, US, AUS and UAE.
              </p>
              <p className="about-body" style={{ marginBottom: "1rem" }}>
                Over the years I have supported businesses through
                incorporation, cleaned up years of neglected books, built
                investor-ready financial models, and served as a part-time
                finance head for companies that did not yet need a full-time
                CFO.
              </p>
              <p className="about-body">
                Whether a client comes with a spreadsheet full of errors or a
                blank slate, the output is always the same — clean, reliable,
                and decision-ready financial information.
              </p>

              <div
                style={{
                  marginTop: "2rem",
                  display: "flex",
                  gap: "1rem",
                  flexWrap: "wrap",
                }}
              >
                <Link to="/book-consultation" className="btn btn-primary">
                  Book a Free Call
                </Link>
                <Link to="/contact" className="btn btn-outline">
                  Get in Touch
                </Link>
              </div>
            </div>

            <div className="about-image-wrap">
              <img src={img} alt="Prasad Galgale" className="about-photo" />
            </div>
          </div>
        </div>
      </div>

      {/* Experience */}
      <section className="section">
        <div className="container">
          <div className="about-two-col">
            <div>
              <div className="section-label">Experience</div>
              <h2 style={{ marginBottom: "2rem" }}>Career Timeline</h2>
              <div className="timeline">
                {timeline.map((t, i) => (
                  <div key={i} className="timeline-item">
                    <div className="timeline-dot">✦</div>
                    <div className="timeline-content">
                      <div className="timeline-date">{t.date}</div>
                      <h4>{t.title}</h4>
                      <div
                        style={{
                          fontSize: "0.85rem",
                          color: "var(--accent-dark)",
                          fontWeight: 600,
                        }}
                      >
                        {t.company}
                      </div>
                      <p className="timeline-desc">{t.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="section-label">Credentials</div>
              <h2 style={{ marginBottom: "2rem" }}>
                Education & Certifications
              </h2>
              <div className="certs-grid">
                {certs.map((c, i) => (
                  <div key={i} className="cert-card">
                    <div className="cert-icon">{c.icon}</div>
                    <h4>{c.title}</h4>
                    <p>{c.org}</p>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginTop: "0.75rem",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "0.78rem",
                          color: "var(--text-muted)",
                        }}
                      >
                        {c.year}
                      </span>
                      <span className="cert-badge">{c.badge}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-label">Industries</div>
          <h2 style={{ marginBottom: "0.5rem" }}>Sectors I've Worked With</h2>
          <p style={{ marginBottom: "2rem" }}>
            Across 12+ industry verticals and 3+ global regions.
          </p>
          <div className="industries-wrap">
            {industries.map((ind) => (
              <span key={ind} className="industry-tag">
                {ind}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <div style={{ position: "relative", zIndex: 1 }}>
            <h2>Let's work together.</h2>
            <p>
              If you're looking for a finance professional who goes beyond the
              numbers and becomes a real part of your business — I'd be glad to
              connect.
            </p>
            <Link to="/book-consultation" className="btn btn-primary">
              Book Free Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-bottom" style={{ paddingTop: "2rem" }}>
            <span>
              © 2025 Prasad Galgale. — Chartered Accountant · CPA India
            </span>
            <span>caprasadgalgale@gmail.com · +91 7066336680</span>
          </div>
        </div>
      </footer>
    </>
  );
}
