import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import TypingText from "../components/TypingText";
import TestimonialSection from "../components/TestimonialSection";
import { services } from "../data/servicesData";
import img1 from "../assets/images/Abt3.png";
import quickbooksLogo from "../assets/tools/quickbooks.svg";
import zohoLogo from "../assets/tools/zoho.jpeg";
import tallyLogo from "../assets/tools/tally.png";
import xeroLogo from "../assets/tools/xero.svg";
import excelLogo from "../assets/tools/excel.jpg";
import googleSuiteLogo from "../assets/tools/googleSuite.svg";

const tools = [
  { icon: quickbooksLogo, name: "QuickBooks" },
  { icon: zohoLogo, name: "Zoho Books" },
  { icon: tallyLogo, name: "Tally Prime" },
  { icon: xeroLogo, name: "Xero" },
  { icon: excelLogo, name: "Excel & VBA" },
  { icon: googleSuiteLogo, name: "Google Suite" },
  { icon: "📈", name: "Financial Modeling" },
  { icon: "🧾", name: "VAT / GST Filing" },
];

const whyItems = [
  {
    num: "01",
    title: "7+ Years of Experience",
    desc: "7+ Years of experience working closely with small businesses, startups, e-commerce companies, service providers, and agencies across countries..",
  },
  {
    num: "02",
    title: "Globally Aligned.",
    desc: "Serving clients in the UK, US, UAE, Australia and India. Sync-friendly, deadline-driven.",
  },
  {
    num: "03",
    title: "Investor-Ready Outputs",
    desc: "Financial models and reports structured for founders, boards, and investors — not just compliance.",
  },
  {
    num: "04",
    title: "Beyond Bookkeeping",
    desc: "Relationships that evolve from clean books to strategic financial partnership as your business grows.",
  },
];

const REVEAL_TEXT =
  "From Bookkeeping to Financial Strategies — all at one place".split(" ");

export default function Home() {
  const revealRef = useRef(null);
  const [revealed, setRevealed] = useState([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          REVEAL_TEXT.forEach((_, i) => {
            setTimeout(() => {
              setRevealed((prev) => [...prev, i]);
            }, i * 80);
          });
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    if (revealRef.current) observer.observe(revealRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Helmet>
        <title>
          Prasad Galgale - CPA India | Virtual CFO, Financial Consultant &
          Bookkeeping Services
        </title>
        <meta
          name="description"
          content="Expert virtual CFO and bookkeeping services from Prasad Galgale, CPA India. 7+ years helping startups and businesses with financial strategies, bookkeeping, and investor-ready reports across UK, US, UAE, Australia, and India."
        />
        <meta
          name="keywords"
          content="virtual CFO, bookkeeping services, CPA India, QuickBooks, Xero, financial modeling, GST filing, VAT filing, startup accounting"
        />
        <meta name="author" content="Prasad Galgale" />
        <meta
          property="og:title"
          content="Virtual CFO & Bookkeeping Services | Prasad Galgale"
        />
        <meta
          property="og:description"
          content="Expert financial strategies and bookkeeping from a CPA with 7+ years of global experience. Serving UK, US, UAE, Australia, and India."
        />

        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content=" Prasad Galgale | Virtual CFO, 
           Financial Consultant & Bookkeeping Services"
        />
        <meta
          name="twitter:description"
          content="Expert virtual CFO and bookkeeping services. From financial modeling to GST filing - all in one place."
        />
        <link rel="canonical" href="https://www.prasadgalgale.com/" />
      </Helmet>

      {/* ── HERO ── */}
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div>
              <div className="hero-badge">
                ✦ CPA India · Virtual CFO · QBO Certified
              </div>
              <h1 className="hero-headline typing-headline">
                <span className="typing-gradient">
                  <TypingText />
                </span>
              </h1>
              <p className="hero-sub">
                <b>One Financial Partner. Total Financial Clarity. </b>
                <br />
                Covering everything from bookkeeping to strategic financial
                planning, I help businesses operate with control and make
                decisions with confidence.
              </p>
              <div className="hero-actions">
                <Link to="/book-consultation" className="btn btn-primary">
                  Book Free 15-Min Consultation
                </Link>
                <Link to="/about" className="btn btn-outline">
                  Learn More
                </Link>
              </div>
              <div className="hero-stats">
                <div>
                  <div className="stat-num">7+</div>
                  <div className="stat-label">Years Experience</div>
                </div>
                <div>
                  <div className="stat-num">3+</div>
                  <div className="stat-label">Global Regions</div>
                </div>
                <div>
                  <div className="stat-num">50+</div>
                  <div className="stat-label">Clients Served</div>
                </div>
              </div>
            </div>

            <div className="hero-image-wrap">
              <img src={img1} alt="Prasad Galgale" className="founder-photo" />

              <div className="hero-image-badge">
                <strong>Prasad Galgale</strong>
                <span>Chartered Accountant</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BULLET REVEAL ── */}
      <div className="bullet-reveal-section" ref={revealRef}>
        <div className="container">
          <div className="reveal-words">
            {REVEAL_TEXT.map((word, i) => (
              <span
                key={i}
                className={`reveal-word${word === "Strategies" || word === "Bookkeeping" ? " accent" : ""}${revealed.includes(i) ? " visible" : ""}`}
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                {word}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── SERVICES ── */}
      <section className="section">
        <div className="container">
          <div className="section-label">Services</div>
          <h2 style={{ marginBottom: "0.5rem" }}>How I Can Help</h2>
          <p style={{ marginBottom: "3rem" }}>
            From day-to-day bookkeeping to high-level financial strategy, my
            services cover the full spectrum of financial needs for startups and
            growing businesses. Each service is designed to provide not just
            compliance, but clarity and confidence in your financial decisions.
          </p>
          <div className="services-grid">
            {services.map((s) => (
              <Link key={s.id} to={s.path} className="service-card">
                <div className="service-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.tagline}</p>
                <div className="service-card-link">Learn more →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE ME ── */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-label">Why partner with me.</div>
          <h2 style={{ marginBottom: "0.5rem" }}>
            Strategic Financial Partner
          </h2>
          <p style={{ marginBottom: "3rem", maxWidth: "480px" }}>
            Not just a number-keeper. A strategic partner who helps you
            understand, control, and grow your business finances.
          </p>
          <div className="why-grid">
            {whyItems.map((item) => (
              <div key={item.num} className="why-item">
                <div className="why-num">{item.num}</div>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <TestimonialSection />

      {/* ── TOOLS ── */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-label">Tools & Platforms</div>
          <h2 style={{ marginBottom: "0.5rem", textAlign: "center" }}>
            Built on Industry-Standard Tools
          </h2>
          <p
            style={{
              marginBottom: "2.5rem",
              textAlign: "center",
              maxWidth: "440px",
              margin: "0 auto 2.5rem",
            }}
          >
            Certified across the platforms your business already uses.
          </p>
          <div className="tools-grid">
            {tools.map((tool, index) => (
              <div key={index} className="tool-item">
                {(typeof tool.icon === "string" &&
                  tool.icon.startsWith("📊")) ||
                (typeof tool.icon === "string" && tool.icon.length <= 3) ? (
                  <span className="tool-emoji">{tool.icon}</span>
                ) : (
                  <img
                    src={tool.icon}
                    alt={tool.name}
                    className="tool-icon"
                    draggable="false"
                  />
                )}

                <span>{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section">
        <div className="container">
          <div style={{ position: "relative", zIndex: 1 }}>
            <h2>Let's work together.</h2>
            <p>
              Book a free 15-minute consultation and let's discuss where I can
              make the biggest difference in your business finances.
            </p>
            <Link to="/book-consultation" className="btn btn-primary">
              Book Free Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div
                className="navbar-logo"
                style={{ color: "#fff", marginBottom: "0" }}
              >
                Prasad<span style={{ color: "var(--accent)" }}>Galgale</span>
              </div>
              <p>
                Chartered Accountant · CPA India. Remote-first financial
                services for founders and operators across the UK, US, UAE, and
                India.
              </p>
              <p style={{ marginTop: "1rem", fontSize: "0.85rem" }}>
                📧 caprasadgalgale@gmail.com
                <br />
                📱 +91 7066336680
              </p>
            </div>
            <div>
              <div className="footer-heading">Services</div>
              <div className="footer-links">
                <Link to="/services/accounting-bookkeeping">
                  Accounting & Bookkeeping
                </Link>
                <Link to="/services/virtual-cfo">Virtual CFO</Link>
                <Link to="/services/financial-modelling-valuation">
                  Financial Modelling
                </Link>
                <Link to="/services/financial-planning-analysis">
                  Financial Planning & Analysis
                </Link>
                <Link to="/services/excel-automation">Excel Automation</Link>
                <Link to="/services/vat-return-filings">VAT Filings</Link>
              </div>
            </div>
            <div>
              <div className="footer-heading">Company</div>
              <div className="footer-links">
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
                <Link to="/book-consultation">Book a Call</Link>
              </div>
            </div>
            <div>
              <div className="footer-heading">Regions Served</div>
              <div
                className="footer-links"
                style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.88rem" }}
              >
                <span>🇬🇧 United Kingdom</span>
                <span>🇺🇸 United States</span>
                <span>🇦🇪 UAE / Middle East</span>
                <span>🇦🇺 Australia</span>
                <span>🇮🇳 India</span>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2025 Prasad Galgale. All rights reserved.</span>
            <span>CA · CPA India · QuickBooks ProAdvisor</span>
          </div>
        </div>
      </footer>
    </>
  );
}
