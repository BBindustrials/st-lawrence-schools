import { useState } from "react";
import SectionHeading from "../components/common/SectionHeading";
import Reveal from "../components/animations/Reveal";
import { ADMISSION_REQUIREMENTS, ADMISSION_FAQS } from "../data/admission";

import admissionHeroImg from "../assets/images/hero-bg.png"; 
import formBgImg from "../assets/images/cta-bg.png"; 

export default function Admission() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (id: number) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  const renderIcon = (type: string) => {
    switch (type) {
      case "document":
        return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>;
      case "history":
        return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 8v4l3 3"/><circle cx="12" cy="12" r="10"/></svg>;
      case "photo":
        return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>;
      case "exam":
        return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>;
      default:
        return null;
    }
  };

  return (
    <>
      {/* 1. ADMISSION HERO */}
      <section className="page-hero">
        <div className="page-hero__bg" style={{ backgroundImage: `url(${admissionHeroImg})` }} aria-hidden="true" />
        <div className="page-hero__overlay" aria-hidden="true" />
        <div className="container relative-z">
          <Reveal direction="up">
            <h1 className="page-hero__title">Admission</h1>
          </Reveal>
        </div>
        <div className="page-hero__decor" aria-hidden="true">
          <svg viewBox="0 0 1440 320" preserveAspectRatio="none" fill="currentColor">
            <path d="M0,160 C320,300 420,40 720,160 C1020,280 1120,40 1440,160 L1440,320 L0,320 Z" />
          </svg>
        </div>
      </section>

      {/* 2. INTRODUCTION & PROCESS */}
      <section className="section" style={{ position: "relative", overflow: "hidden" }}>
        
        {/* SVG Decors: Smaller and Less Visible */}
        <div className="bg-decor bg-decor-1" aria-hidden="true" style={{ color: "var(--color-green)", opacity: 0.05 }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7z"/><path d="M9 21h6"/></svg>
        </div>
        <div className="bg-decor bg-decor-2" aria-hidden="true" style={{ color: "var(--color-green)", opacity: 0.05 }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
        </div>
        <div className="bg-decor bg-decor-3" aria-hidden="true" style={{ color: "var(--color-green)", opacity: 0.05 }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        </div>
        <div className="bg-decor bg-decor-4" aria-hidden="true" style={{ color: "var(--color-green)", opacity: 0.05 }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
        </div>

        <div className="container relative-z">
          <Reveal direction="up">
            <SectionHeading
              align="center"
              eyebrow="Join Our Community"
              title="Begin Your Child's Journey"
              subtitle="We are thrilled that you are considering St. Lawrence Group of Schools for your child's education. Our admission process is designed to be straightforward and welcoming."
            />
          </Reveal>

          <div className="process-steps">
            <Reveal delay={0} className="process-step">
              <div className="process-step__number">1</div>
              <h3>Submit Enquiry</h3>
              <p>Complete the online enquiry form below or visit our campus to express your interest.</p>
            </Reveal>
            <Reveal delay={150} className="process-step">
              <div className="process-step__number">2</div>
              <h3>Assessment & Interview</h3>
              <p>Your child will undergo a brief assessment, and we will meet with you to discuss your child's needs.</p>
            </Reveal>
            <Reveal delay={300} className="process-step">
              <div className="process-step__number">3</div>
              <h3>Offer & Enrollment</h3>
              <p>Upon successful assessment, we will provide an offer letter and guide you through the enrollment process.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. REQUIREMENTS (Yellow Background) */}
      <section className="section" style={{ backgroundColor: "var(--color-lemon)" }}>
        <div className="container">
          <Reveal direction="up">
            <SectionHeading
              align="center"
              title="Admission Requirements"
              subtitle="Please prepare the following documents to ensure a smooth application process."
            />
          </Reveal>

          <div className="requirements-grid">
            {ADMISSION_REQUIREMENTS.map((req, index) => (
              <Reveal key={req.id} delay={index * 100}>
                <div className="req-card">
                  <div className="req-card__icon">
                    {renderIcon(req.icon)}
                  </div>
                  <h3>{req.title}</h3>
                  <p>{req.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FAQS */}
      <section className="section">
        <div className="container" style={{ maxWidth: "800px" }}>
          <Reveal direction="up">
            <SectionHeading
              align="center"
              eyebrow="Need Help?"
              title="Frequently Asked Questions"
            />
          </Reveal>

          <div className="faq-list">
            {ADMISSION_FAQS.map((faq, index) => (
              <Reveal key={faq.id} delay={index * 100}>
                <div className={`faq-item ${openFaq === faq.id ? "is-open" : ""}`}>
                  <button className="faq-question" onClick={() => toggleFaq(faq.id)}>
                    <span>{faq.question}</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="faq-icon">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ENQUIRY FORM */}
      <section className="section cta-section" style={{ position: "relative", paddingBottom: "200px", marginBottom: "0" }}>
        <div className="cta-section__bg" style={{ backgroundImage: `url(${formBgImg})` }} aria-hidden="true" />
        <div className="cta-section__overlay" aria-hidden="true" />
        
        <div className="container relative-z">
          <div className="cta-content">
            <Reveal direction="left">
              <div className="cta-content__text">
                <h2>Start Your Application</h2>
                <h1>Enquire Today</h1>
                <p>Have questions about our curriculum, fees, or the admission process? Send us a message and our admissions team will get back to you shortly.</p>
                
                <div style={{ marginTop: "var(--space-5)", display: "flex", flexDirection: "column", gap: "1rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", color: "var(--color-lemon)", fontWeight: 600, fontSize: "1.1rem" }}>
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                    +234 810 569 1236
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", color: "var(--color-lemon)", fontWeight: 600, fontSize: "1.1rem" }}>
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                    stlawrenceschools07@gmail.com
                  </div>
                </div>
              </div>
            </Reveal>
            
            <Reveal direction="right" className="cta-form-wrapper">
              <div className="cta-form-header">
                <h3>Admission Enquiry</h3>
              </div>
              <form className="cta-form" onSubmit={(e) => e.preventDefault()}>
                <div className="cta-form__row">
                  <input type="text" placeholder="Parent's Name *" required disabled />
                  <input type="email" placeholder="Email Address *" required disabled />
                </div>
                <div className="cta-form__row">
                  <input type="text" placeholder="Child's Name *" required disabled />
                  <select disabled style={{ width: "100%", padding: "0.75rem 1rem", border: "1px solid var(--color-border)", borderRadius: "var(--radius-md)", backgroundColor: "var(--color-soft)", color: "var(--color-text-muted)", cursor: "not-allowed" }}>
                    <option>Select Class Applying For *</option>
                    <option>Nursery</option>
                    <option>Primary</option>
                    <option>Secondary</option>
                  </select>
                </div>
                <textarea placeholder="Additional Comments or Questions *" rows={4} required disabled></textarea>
                <button type="submit" className="btn btn--primary" style={{ width: "100%", marginTop: "1rem" }} disabled>
                  Submit Enquiry (Coming Soon)
                </button>
                <p style={{ textAlign: "center", fontSize: "0.75rem", color: "var(--color-text-muted)", marginTop: "1rem" }}>
                  * Online submission will be activated in the next phase.
                </p>
              </form>
            </Reveal>
          </div>
        </div>
        
        <div className="page-hero__decor" aria-hidden="true" style={{ color: "var(--color-green-deep)" }}>
          <svg viewBox="0 0 1440 320" preserveAspectRatio="none" fill="currentColor">
            <path d="M0,160 C320,300 420,40 720,160 C1020,280 1120,40 1440,160 L1440,320 L0,320 Z" />
          </svg>
        </div>
      </section>
    </>
  );
}