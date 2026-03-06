import { Link } from 'react-router-dom';
import MediaCarousel from '../components/MediaCarousel';

export default function ServiceLayout({ service }) {

  if (!service) return null;

  return (
    <>
      {/* Hero */}
      <div className="service-hero">
        <div className="container">
          <div className="service-hero-inner">
            <div>
              <div className="section-label">Service</div>
              <div className="service-hero-icon">{service.icon}</div>
              <h1>{service.title}</h1>
              <p style={{ fontSize: "1.05rem", marginBottom: "1.5rem" }}>
                {service.description}
              </p>
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <Link to="/book-consultation" className="btn btn-primary">
                  Book Free Consultation
                </Link>
                <Link to="/contact" className="btn btn-outline">
                  Get in Touch
                </Link>
              </div>
            </div>

            <div className="service-highlights">
              <h4>What's Included</h4>
              {service.highlights.map((h, i) => (
                <div key={i} className="highlight-item">
                  <span className="highlight-check">✓</span>
                  {h}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tools Section */}
      {service.tools && service.tools.length > 0 && (
        <section className="section tools-section">
          <div className="container">
            <div className="section-label">Platforms Used</div>
            <h2 style={{ marginBottom: "2rem" }}>Tools I Work With</h2>

            <div className="tools-grid-service">
              {service.tools.map((tool, index) => (
                <div key={index} className="tool-card">
                  <img src={tool.logo} alt={tool.name} />
                  <span>{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Deliverables */}
      <section className="section">
        <div className="container">
          <div className="section-label">Deliverables</div>
          <h2 style={{ marginBottom: "2rem" }}>What You Receive</h2>
          <div className="deliverables-grid">
            {service.deliverables.map((d, i) => (
              <div key={i} className="deliverable-item">
                <h4>{d.title}</h4>
                <p>{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Carousel */}
      {service.mediaType !== "none" && service.mediaItems.length > 0 && (
        <div style={{ background: "var(--surface)" }}>
          <MediaCarousel
            items={service.mediaItems}
            mediaType={service.mediaType}
            heading={service.mediaHeading}
          />
        </div>
      )}

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <div style={{ position: "relative", zIndex: 1 }}>
            <h2>Ready to get started?</h2>
            <p>
              Book a free 15-minute call and let's discuss how I can support
              your business.
            </p>
            <Link to="/book-consultation" className="btn btn-primary">
              Book Free Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
