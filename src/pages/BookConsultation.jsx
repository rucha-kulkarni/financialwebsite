const CALENDLY_URL = "https://calendly.com/caprasad-upwork/new-meeting";

const steps = [
  { icon: '📅', label: 'Choose a date & time that works for you' },
  { icon: '📧', label: "You'll receive an email confirmation instantly" },
  { icon: '🎥', label: 'A Google Meet link is auto-generated and included' },
  { icon: '☎️', label: 'We connect for 15 minutes — no obligation, no sales pitch' },
];

export default function BookConsultation() {
  return (
    <>
      <div className="page-hero" style={{ paddingBottom: '2rem' }}>
        <div className="container">
          <div className="section-label">Book a Call</div>
          <h1>Free 15-Minute Consultation</h1>
          <p>
            A focused, no-obligation call to understand your business and explore how I can help. Let's see if we're a good fit.
          </p>
        </div>
      </div>

      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div className="book-wrap">
            {/* How it works */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
              {steps.map((s, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    background: 'var(--white)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius)',
                    padding: '1rem 1.25rem',
                    fontSize: '0.88rem',
                    color: 'var(--text)',
                  }}
                >
                  <span style={{ fontSize: '1.3rem' }}>{s.icon}</span>
                  {s.label}
                </div>
              ))}
            </div>

            {/* Calendly embed or placeholder */}
            {CALENDLY_URL.includes('YOUR_USERNAME') ? (
              <div className="calendly-placeholder">
                <div style={{ fontSize: '3rem' }}>📅</div>
                <p style={{ fontWeight: 600, color: 'var(--primary)', fontSize: '1.05rem' }}>
                  Calendly Booking Widget
                </p>
                <p style={{ maxWidth: '360px', textAlign: 'center' }}>
                  Replace <code>CALENDLY_URL</code> at the top of <code>BookConsultation.js</code> with your actual Calendly link to activate scheduling.
                </p>
                <a
                  href="https://calendly.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  style={{ marginTop: '0.5rem' }}
                >
                  Open Calendly →
                </a>
              </div>
            ) : (
              <iframe
                src={CALENDLY_URL}
                title="Book a Free Consultation with Prasad G."
                className="calendly-iframe"
                style={{ height: 700, width: '100%', border: 'none', borderRadius: 'var(--radius-lg)', marginTop: '2rem' }}
              />
            )}

            {/* Info note */}
            <div className="book-note">
              <strong>What to expect</strong>
              You'll receive a calendar confirmation by email, and a Google Meet link will be included automatically. Timezone is Asia/Kolkata (IST, UTC +5:30) — I can adjust for UK, US, and UAE clients.
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-bottom" style={{ paddingTop: '2rem' }}>
            <span>© 2025 Prasad G. — Chartered Accountant · CPA India</span>
            <span>caprasadgalgale@gmail.com · +91 7219463400</span>
          </div>
        </div>
      </footer>
    </>
  );
}
