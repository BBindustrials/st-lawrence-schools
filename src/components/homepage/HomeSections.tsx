import SectionHeading from "../common/SectionHeading";
import Button from "../common/Button";
import Reveal from "../animations/Reveal";
import SpecialFeatures from "./SpecialFeatures";
import SvgDivider from "../common/SvgDivider";

// --- IMPORT LOCAL IMAGES ---
import imgWelcome from "../../assets/images/welcome.jpeg";
import imgNursery from "../../assets/images/nursery.jpeg";
import imgPrimary from "../../assets/images/primary.jpeg";
import imgSecondary from "../../assets/images/secondary.jpeg";
import imgAvatar from "../../assets/images/avatar.png";
import imgCtaBg from "../../assets/images/cta-bg.png";

// 6 Scattered student images for the 3x2 grid
import imgStudent1 from "../../assets/images/student1.jpeg";
import imgStudent2 from "../../assets/images/student2.jpeg";
import imgStudent3 from "../../assets/images/student3.jpeg";
import imgStudent4 from "../../assets/images/student4.jpeg";
import imgStudent5 from "../../assets/images/student5.jpeg";
import imgStudent6 from "../../assets/images/student6.jpeg";

import imgAward1 from "../../assets/images/award-spelling-bee.png";
import imgAward2 from "../../assets/images/award-mtn.png";
import imgAward3 from "../../assets/images/award-spell-africa.png";

export default function HomeSections() {
  return (
    <>
      {/* 1. WELCOME SECTION (Founder Focus) */}
      <section 
        className="section" 
        style={{ 
          position: "relative", 
          paddingBottom: "200px", 
          backgroundColor: "var(--color-white)" 
        }}
      >
        <div className="container welcome-grid">
          <Reveal direction="left" className="welcome-grid__image">
            <div className="founder-frame">
              <img src={imgWelcome} alt="Mr. Lawrence Oluwafemi" className="welcome-img" />
            </div>
          </Reveal>
          
          <Reveal direction="right" className="welcome-grid__content">
            <h2 className="founder-heading">Welcome to St. Lawrence Group of Schools.</h2>
            <p className="lead founder-text">
              "We are immensely proud of our pupils, staff, supportive community and the outstanding 
              co-curricular programmes which are designed to significantly build your child's confidence 
              and skills during their time with us."
            </p>
            <div className="founder-signature">
              <strong>Mr. Lawrence Oluwafemi</strong>
              <span>Founder & Proprietor</span>
            </div>
            <div style={{ marginTop: "var(--space-5)" }}>
              <Button to="/about" variant="primary">Learn More About Us</Button>
            </div>
          </Reveal>
        </div>
        
        <SvgDivider position="bottom" color="var(--color-lemon)" />
      </section>

      {/* 2. WHY CHOOSE ST. LAWRENCE (Neat 3x2 Grid) */}
      <section className="section why-choose-section" style={{ backgroundColor: "var(--color-lemon)", paddingTop: "40px", paddingBottom: "60px", position: "relative" }}>
        
        {/* Academic SVG Decors */}
        <div className="bg-decor bg-decor-1" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7z"/><path d="M9 21h6"/></svg></div>
        <div className="bg-decor bg-decor-2" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg></div>

        <div className="container relative-z">
          
          {/* Top Centered Header */}
          <Reveal direction="up">
            <div className="why-choose-header-top">
              <h2>Why Choose St. Lawrence?</h2>
              <p>
                Our achievements tell the story. We consistently deliver outstanding academic results, 
                foster emotional and social confidence, and provide a vibrant learning environment 
                that prepares your child for lifelong success.
              </p>
            </div>
          </Reveal>

          {/* The 3x2 Grid wrapped in a single Reveal */}
          <Reveal direction="up" delay={200}>
            <div className="why-choose-grid">
              <div className="scattered-img"><img src={imgStudent1} alt="Student achievement" /></div>
              <div className="scattered-img"><img src={imgStudent2} alt="Award winner" /></div>
              <div className="scattered-img"><img src={imgStudent3} alt="High score" /></div>
              <div className="scattered-img"><img src={imgStudent4} alt="Student success" /></div>
              <div className="scattered-img"><img src={imgStudent5} alt="Top pupil" /></div>
              <div className="scattered-img"><img src={imgStudent6} alt="Academic excellence" /></div>
            </div>
          </Reveal>

        </div>
      </section>

      {/* 3. ACADEMIC PROGRAMMES (3D Flip Cards) */}
      <section className="section" style={{ backgroundColor: "var(--color-white)" }}>
        <div className="container">
          <Reveal direction="up">
            <SectionHeading align="center" title="Our Academic Programmes" />
          </Reveal>
          
          <div className="grid-3">
            <Reveal delay={0}>
              <div className="flip-card">
                <div className="flip-card-inner">
                  <div className="flip-card-front" style={{ backgroundImage: `url(${imgNursery})` }}>
                    <div className="flip-card-overlay"><h3>Nursery</h3></div>
                  </div>
                  <div className="flip-card-back">
                    <h3>Nursery</h3>
                    <p>Fostering early curiosity, social skills and a love for learning through play and structured discovery.</p>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div className="flip-card">
                <div className="flip-card-inner">
                  <div className="flip-card-front" style={{ backgroundImage: `url(${imgPrimary})` }}>
                    <div className="flip-card-overlay"><h3>Primary</h3></div>
                  </div>
                  <div className="flip-card-back">
                    <h3>Primary</h3>
                    <p>Building strong foundations in literacy, numeracy and critical thinking within a supportive community.</p>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={300}>
              <div className="flip-card">
                <div className="flip-card-inner">
                  <div className="flip-card-front" style={{ backgroundImage: `url(${imgSecondary})` }}>
                    <div className="flip-card-overlay"><h3>Secondary</h3></div>
                  </div>
                  <div className="flip-card-back">
                    <h3>Secondary</h3>
                    <p>Preparing students for academic excellence and future leadership with a broad, rigorous curriculum.</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. SPECIAL FEATURES */}
      <SpecialFeatures />

      {/* 5. PARENT TESTIMONIALS */}
      <section className="section">
        <div className="container">
          <Reveal direction="up">
            <SectionHeading align="center" eyebrow="What People Say" title="What our Parents and Pupils Say" />
          </Reveal>
          
          <Reveal delay={200}>
            <div className="testimonial-card">
              <div className="testimonial-card__quote-mark" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
              </div>
              <div className="testimonial-card__content">
                <p className="editorial">
                  "St. Lawrence has provided my child with a warm, supportive environment where they have truly thrived. The teachers go above and beyond, and the sense of community is wonderful. We could not be happier with our choice."
                </p>
                <div className="testimonial-card__author">
                  <img src={imgAvatar} alt="Parent Avatar" className="testimonial-card__avatar" />
                  <div>
                    <h4>Mrs. Jane Doe</h4>
                    <span className="testimonial-card__role">Parent, Primary School</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. ADMISSION CTA */}
      <section className="section cta-section" style={{ position: "relative", paddingBottom: "200px" }}>
        <div className="cta-section__bg" style={{ backgroundImage: `url(${imgCtaBg})` }} aria-hidden="true" />
        <div className="cta-section__overlay" aria-hidden="true" />
        <div className="container relative-z">
          <div className="cta-content">
            <Reveal direction="left">
              <div className="cta-content__text">
                <h2>Have an Enquiry</h2>
                <h1>About Our School?</h1>
                <p>Take the first step towards giving your child the St. Lawrence advantage.</p>
                <Button to="/admission" variant="lemon" size="lg">Enquire About Admission</Button>
              </div>
            </Reveal>
            <Reveal direction="right" className="cta-form-wrapper">
              <div className="cta-form-header"><h3>Send us a Message</h3></div>
              <form className="cta-form" onSubmit={(e) => e.preventDefault()}>
                <div className="cta-form__row">
                  <input type="text" placeholder="Name *" required disabled />
                  <input type="email" placeholder="Email *" required disabled />
                </div>
                <div className="cta-form__row">
                  <input type="text" placeholder="Subject *" required disabled />
                  <input type="tel" placeholder="Phone" disabled />
                </div>
                <textarea placeholder="Message *" rows={4} required disabled></textarea>
                <button type="submit" className="btn btn--primary" style={{ width: "100%", marginTop: "1rem" }} disabled>Submit Enquiry (Coming Soon)</button>
              </form>
            </Reveal>
          </div>
        </div>
        <SvgDivider position="bottom" color="var(--color-white)" />
      </section>

      {/* 7. AWARDS & PARTNERSHIPS */}
      <section className="section" style={{ backgroundColor: "var(--color-white)", paddingTop: "40px", paddingBottom: "80px" }}>
        <div className="container">
          <Reveal direction="up">
            <SectionHeading 
              align="center" 
              title="Awards & Achievements" 
              subtitle="Celebrating our students' outstanding victories in national and international competitions." 
            />
          </Reveal>
          
          <div className="awards-grid">
            
            {/* Award 1 */}
            <Reveal delay={0}>
              <div className="award-card">
                <div className="award-img-wrap">
                  <img src={imgAward1} alt="African Spelling Bee Winner" />
                  <div className="award-badge">2026</div>
                </div>
                <div className="award-content">
                  <h3>African Spelling Bee</h3>
                  <p>1st Place Winner in Africa</p>
                </div>
              </div>
            </Reveal>

            {/* Award 2 */}
            <Reveal delay={150}>
              <div className="award-card">
                <div className="award-img-wrap">
                  <img src={imgAward2} alt="MTN mPulse Spelling Bee Winner" />
                  <div className="award-badge">2025</div>
                </div>
                <div className="award-content">
                  <h3>MTN mPulse Spelling Bee</h3>
                  <p>1st Place Winner</p>
                </div>
              </div>
            </Reveal>

            {/* Award 3 */}
            <Reveal delay={300}>
              <div className="award-card">
                <div className="award-img-wrap">
                  <img src={imgAward3} alt="Spell Africa Winner" />
                  <div className="award-badge">2025</div>
                </div>
                <div className="award-content">
                  <h3>Spell Africa</h3>
                  <p>National Champion</p>
                </div>
              </div>
            </Reveal>

          </div>
        </div>
      </section>
    </>
  );
}