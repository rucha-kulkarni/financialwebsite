import { useState } from 'react';
import { testimonials } from '../data/servicesData';

export default function TestimonialSection() {
  const [current, setCurrent] = useState(0);

  // Show 3 at a time on desktop
  const visibleCount = 3;
  const pages = Math.ceil(testimonials.length / visibleCount);

  const visible = testimonials.slice(current * visibleCount, current * visibleCount + visibleCount);

  return (
    <section className="section">
      <div className="container">
        <div className="section-label">Client Stories</div>
        <h2 style={{ marginBottom: '0.5rem' }}>What Clients Say</h2>
        <p style={{ marginBottom: '3rem', maxWidth: '480px' }}>
          Real feedback from founders, operators, and finance teams across industries and geographies.
        </p>

        <div className="testimonial-track">
          {visible.map((t, i) => (
            <div key={i} className="testimonial-card">
              <div className="testimonial-stars">{'★'.repeat(t.stars)}</div>
              <p className="testimonial-text">{t.text}</p>
              <div className="testimonial-author">
                <div className="testimonial-name">{t.name}</div>
                <div className="testimonial-company">{t.company}</div>
                <div className="testimonial-designation">{t.designation}</div>
              </div>
            </div>
          ))}
        </div>

        {pages > 1 && (
          <div className="carousel-controls" style={{ marginTop: '2rem' }}>
            <button
              className="carousel-btn"
              onClick={() => setCurrent((c) => Math.max(c - 1, 0))}
              disabled={current === 0}
            >
              ←
            </button>
            <div className="carousel-dots">
              {Array.from({ length: pages }).map((_, i) => (
                <button
                  key={i}
                  className={`carousel-dot${i === current ? ' active' : ''}`}
                  onClick={() => setCurrent(i)}
                />
              ))}
            </div>
            <button
              className="carousel-btn"
              onClick={() => setCurrent((c) => Math.min(c + 1, pages - 1))}
              disabled={current === pages - 1}
            >
              →
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
