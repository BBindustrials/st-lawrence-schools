import SectionHeading from "../components/common/SectionHeading";
import Reveal from "../components/animations/Reveal";

import contactHeroImg from "../assets/images/hero-bg.png"; // Change this to a specific contact image if you have one

export default function Contact() {
  return (
    <>
      {/* 1. HERO */}
      <section className="page-hero">
        <div className="page-hero__bg" style={{ backgroundImage: `url(${contactHeroImg})` }} aria-hidden="true" />
        <div className="page-hero__overlay" aria-hidden="true" />
        <div className="container relative-z">
          <Reveal direction="up">
            <h1 className="page-hero__title">Contact Us</h1>
          </Reveal>
        </div>
        <div className="page-hero__decor" aria-hidden="true">
          <svg viewBox="0 0 1440 320" preserveAspectRatio="none" fill="currentColor">
            <path d="M0,160 C320,300 420,40 720,160 C1020,280 1120,40 1440,160 L1440,320 L0,320 Z" />
          </svg>
        </div>
      </section>

      {/* 2. CONTACT INFO CARDS */}
      <section className="section">
        <div className="container">
          <Reveal direction="up">
            <SectionHeading
              align="center"
              eyebrow="Get In Touch"
              title="We'd Love to Hear From You"
              subtitle="Whether you have a question about admissions, our curriculum, or want to schedule a visit, our team is ready to assist you."
            />
          </Reveal>

          <div className="contact-cards">
            {/* Address */}
            <Reveal delay={0}>
              <div className="contact-card">
                <div className="contact-card__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                </div>
                <h3>Our Address</h3>
                <p>
                  Ilamoji Street Basiri<br />
                  Ado-Ekiti<br />
                  360101
                </p>
              </div>
            </Reveal>

            {/* Phone */}
            <Reveal delay={100}>
              <div className="contact-card">
                <div className="contact-card__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </div>
                <h3>Phone</h3>
                <p>
                  <a href="tel:+2348105691236">+234 810 569 1236</a>
                </p>
              </div>
            </Reveal>

            {/* Email */}
            <Reveal delay={200}>
              <div className="contact-card">
                <div className="contact-card__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </div>
                <h3>Email</h3>
                <p>
                  <a href="mailto:stlawrenceschools07@gmail.com">stlawrenceschools07@gmail.com</a>
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. CONTACT FORM & SOCIALS */}
      <section className="section section--soft">
        <div className="container contact-layout">
          
          {/* Form Side */}
          <Reveal direction="left" className="contact-form-wrapper">
            <div className="contact-form-header">
              <h2>Send us a Message</h2>
              <p>Fill out the form below and we will get back to you as soon as possible.</p>
            </div>
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="cta-form__row">
                <input type="text" placeholder="Full Name *" required disabled />
                <input type="email" placeholder="Email Address *" required disabled />
              </div>
              <div className="cta-form__row">
                <input type="text" placeholder="Subject *" required disabled />
                <input type="tel" placeholder="Phone Number" disabled />
              </div>
              <textarea placeholder="Your Message *" rows={5} required disabled></textarea>
              <button type="submit" className="btn btn--primary btn--lg" style={{ width: "100%", marginTop: "1rem" }} disabled>
                Send Message (Coming Soon)
              </button>
              <p style={{ textAlign: "center", fontSize: "0.85rem", color: "var(--color-text-muted)", marginTop: "1rem" }}>
                * Online submission will be activated in the next phase.
              </p>
            </form>
          </Reveal>

          {/* Socials & Map Side */}
          <Reveal direction="right" className="contact-side">
            <div className="contact-social-box">
              <h3>Connect With Us</h3>
              <p>Follow our social media pages to stay updated with the latest news, events, and achievements at St. Lawrence.</p>
              
              <div className="contact-social-links">
                <a href="https://web.facebook.com/p/St-Lawrence-Schools-100089006886904/?_rdc=1&_rdr#" target="_blank" rel="noopener noreferrer" className="social-pill">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  Facebook
                </a>
                <a href="https://www.instagram.com/st.lawrencemetropolitancollege" target="_blank" rel="noopener noreferrer" className="social-pill">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                  Instagram
                </a>
                <a href="https://vt.tiktok.com/ZSCuMUhUG/" target="_blank" rel="noopener noreferrer" className="social-pill">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.17-3.39-3.34-3.55-5.7-.14-2.06.51-4.12 1.79-5.71 1.44-1.8 3.71-2.8 5.99-2.66.16 1.31.13 2.63.14 3.95-.99-.38-2.11-.43-3.11-.06-.9.32-1.68.94-2.14 1.76-.5.88-.62 1.94-.32 2.9.29.91 1.01 1.67 1.9 1.99.88.32 1.87.24 2.71-.18.66-.32 1.19-.87 1.49-1.55.16-.37.23-.77.23-1.17V.02h-1.99z"/></svg>
                  TikTok
                </a>
              </div>
            </div>

            <div className="map-placeholder">
              <div className="map-placeholder__content">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                <p>Google Map Integration<br/>(Coming in Phase 2)</p>
              </div>
            </div>
          </Reveal>

        </div>
      </section>
    </>
  );
}