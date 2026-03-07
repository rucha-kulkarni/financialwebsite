import { useState } from "react";
import { Link } from "react-router-dom";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { Helmet } from "react-helmet-async";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch("https://formspree.io/f/xgolbpjg", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setSubmitted(true);
    } catch (err) {
      console.error("Form error:", err);
    }
  };

  return (
    <>
      <Helmet>
        <title>
          Contact Us | Prasad Galgale - Virtual CFO & Accounting Services
        </title>
        <meta
          name="description"
          content="Get in touch with Prasad Galgale for Virtual CFO, bookkeeping, financial modelling and accounting services. Available for clients in UK, US, UAE, Australia, and India."
        />
        <meta
          name="keywords"
          content="contact, Virtual CFO, bookkeeping, financial modelling, accounting, chartered accountant, UK, US, UAE, Australia, India"
        />
        <meta property="og:title" content="Contact Us | Prasad Galgale" />
        <meta
          property="og:description"
          content="Let's connect and discuss your financial needs. Remote-first, sync-friendly Virtual CFO and accounting services."
        />
        <meta property="og:type" content="website" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="author" content="Prasad Galgale" />
        <link rel="canonical" href="https://www.prasadgalgale.com/contact" />
      </Helmet>
      <div className="page-hero">
        <div className="container">
          <div className="section-label">Contact</div>
          <h1>Let's Connect</h1>
          <p>
            Whether you have a specific project in mind or just want to explore
            what's possible — reach out and let's talk.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Info */}
            <div className="contact-info-card">
              <h3>Get in Touch</h3>
              <p>
                Available for new client engagements across UK, US, UAE, AUS and
                India. Remote-first. Sync-friendly.
              </p>

              <div className="contact-item">
                <div className="contact-item-icon">📧</div>
                <div>
                  <div className="contact-item-label">Email</div>
                  <div className="contact-item-value">
                    caprasadgalgale@gmail.com
                  </div>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-item-icon">📱</div>
                <div>
                  <div className="contact-item-label">WhatsApp / Phone</div>
                  <div className="contact-item-value">+91 7066336680</div>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-item-icon">🌍</div>
                <div>
                  <div className="contact-item-label">Regions Served</div>
                  <div className="contact-item-value">
                    India · UK · US · UAE · AUS · Remote Worldwide
                  </div>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-item-icon">🕐</div>
                <div>
                  <div className="contact-item-label">Timezone</div>
                  <div className="contact-item-value">IST (UTC +5:30)</div>
                </div>
              </div>

              <div style={{ marginTop: "2rem" }}>
                <Link
                  to="/book-consultation"
                  className="btn btn-primary"
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  Book Free 15-Min Call
                </Link>
              </div>
            </div>

            {/* Form */}
            <div className="contact-form-wrap">
              {submitted ? (
                <div className="form-success">
                  <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>
                    ✅
                  </div>
                  <h3
                    style={{ color: "var(--primary)", marginBottom: "0.5rem" }}
                  >
                    Message Sent!
                  </h3>
                  <p>
                    Thank you for reaching out. I'll respond within 1 business
                    day.
                  </p>
                </div>
              ) : (
                <>
                  <h3>Send a Message</h3>
                  <form onSubmit={handleSubmit}>
                    <div className="form-row">
                      <div className="form-group">
                        <label>First Name</label>
                        <input
                          type="text"
                          name="firstName"
                          value={form.firstName}
                          onChange={handleChange}
                          placeholder="Jane"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label>Last Name</label>
                        <input
                          type="text"
                          name="lastName"
                          value={form.lastName}
                          onChange={handleChange}
                          placeholder="Smith"
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="jane@company.com"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>Mobile Number</label>
                      <PhoneInput
                        country={"in"}
                        value={form.phone}
                        onChange={(value) =>
                          setForm((prev) => ({
                            ...prev,
                            phone: `+${value}`,
                          }))
                        }
                        enableSearch={true}
                        countryCodeEditable={false}
                        inputProps={{
                          name: "phone",
                          required: true,
                        }}
                        inputStyle={{
                          width: "100%",
                          height: "48px",
                          fontSize: "0.92rem",
                          borderRadius: "8px",
                        }}
                      />
                    </div>
                    <div className="form-group">
                      <label>Company / Business Name</label>
                      <input
                        type="text"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Your Business"
                      />
                    </div>

                    <div className="form-group">
                      <label>Service Interested In</label>
                      <select
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                      >
                        <option value="">Select a service</option>
                        <option>Accounting & Bookkeeping</option>
                        <option>Virtual CFO Services</option>
                        <option>Financial Modeling & Valuation</option>
                        <option>Financial Planning & Analysis</option>
                        <option>Excel Automation</option>
                        <option>VAT Return Filings</option>
                        <option>Multiple / Unsure</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label>Message</label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell me briefly about your business and what you're looking for..."
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn btn-dark"
                      style={{ width: "100%", justifyContent: "center" }}
                    >
                      Send Message →
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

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
