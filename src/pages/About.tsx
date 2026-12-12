import Button from "../components/common/Button";
import SectionHeading from "../components/common/SectionHeading";
import Reveal from "../components/animations/Reveal";
import SvgDivider from "../components/common/SvgDivider";
import { LEADERS } from "../data/leadership";

import schoolBuildingImg from "../assets/images/school-building.png";
import heroBgImg from "../assets/images/hero-bg.png"; 

export default function About() {
  return (
    <>
      {/* 1. ABOUT HERO */}
      <section className="page-hero">
        <div className="page-hero__bg" style={{ backgroundImage: `url(${heroBgImg})` }} aria-hidden="true" />
        <div className="page-hero__overlay" aria-hidden="true" />
        <div className="container relative-z">
          <Reveal direction="up">
            <h1 className="page-hero__title">Our School</h1>
          </Reveal>
        </div>
        <div className="page-hero__decor" aria-hidden="true">
          <svg viewBox="0 0 1440 320" preserveAspectRatio="none" fill="currentColor">
            <path d="M0,160 C320,300 420,40 720,160 C1020,280 1120,40 1440,160 L1440,320 L0,320 Z" />
          </svg>
        </div>
      </section>

      {/* 2. INTRODUCTION */}
      <section className="section">
        <div className="container about-grid">
          <Reveal direction="left" className="about-grid__image">
            <img src={schoolBuildingImg} alt="St. Lawrence School Building" />
          </Reveal>
          
          <Reveal direction="right" className="about-grid__content">
            <SectionHeading
              eyebrow="Our Story"
              title="Building Brighter Futures Since Our Founding"
            />
            <p className="lead">
              St. Lawrence Group of Schools was established with a singular vision: to create a 
              learning environment where academic rigour meets warmth, and where every child is 
              empowered to discover their unique potential.
            </p>
            <p>
              Over the years, we have grown into a vibrant community of learners, educators, and 
              supportive families. Our curriculum is designed not just to prepare students for 
              examinations, but to equip them with the critical thinking, creativity, and character 
              they need to thrive in a rapidly changing world.
            </p>
            <p>
              We believe that education is a partnership between the school and the home. By fostering 
              a supportive and collaborative atmosphere, we ensure that our pupils feel safe, valued, 
              and inspired to achieve their very best.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 3. VISION & MISSION (Centered & Green) */}
      <section className="section" style={{ backgroundColor: "var(--color-green)" }}>
        <div className="container">
          <Reveal direction="up">
            <div style={{ textAlign: "center", marginBottom: "var(--space-7)" }}>
              <h2 style={{ color: "var(--color-white)", fontSize: "var(--fs-h2)", fontFamily: "var(--font-heading)", marginBottom: "var(--space-2)" }}>
                Our Vision & Mission
              </h2>
              <p style={{ color: "var(--color-lemon)", fontSize: "var(--fs-lead)", textAlign: "center" }}>
                The guiding principles behind everything we do at St. Lawrence.
              </p>
            </div>
          </Reveal>
          
          <div className="grid-2">
            <Reveal delay={0}>
              <div className="vm-card">
                <div className="vm-card__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                </div>
                <h3>Our Vision</h3>
                <p>
                  To be a leading educational institution recognized for academic excellence, 
                  character development, and the holistic nurturing of well-rounded future leaders.
                </p>
              </div>
            </Reveal>
            
            <Reveal delay={150}>
              <div className="vm-card">
                <div className="vm-card__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
                </div>
                <h3>Our Mission</h3>
                <p>
                  To provide a supportive and stimulating learning environment that fosters 
                  intellectual curiosity, instills strong moral values, and prepares students 
                  for lifelong success and responsible citizenship.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. LEADERSHIP TEAM */}
      <section className="section" style={{ position: "relative", paddingBottom: "200px" }}>
        <div className="container">
          <Reveal direction="up">
            <SectionHeading
              align="center"
              eyebrow="Our Leadership"
              title="Meet the Team"
              subtitle="Our dedicated leadership team is committed to providing the best possible educational experience for your child."
            />
          </Reveal>

          <div className="leadership-grid">
            {LEADERS.map((leader, index) => (
              <Reveal key={leader.id} delay={index * 100}>
                <div className="leader-card">
                  <div className={`leader-card__img-wrap ${leader.isPlaceholder ? 'is-placeholder' : ''}`}>
                    <img src={leader.image} alt={leader.name} />
                  </div>
                  <div className="leader-card__info">
                    <h3>{leader.name}</h3>
                    <span className="leader-card__role">{leader.role}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <SvgDivider position="bottom" color="var(--color-lemon)" />
      </section>

      {/* 5. ADMISSION CTA */}
      <section 
        className="section" 
        style={{ 
          backgroundColor: "var(--color-lemon)", 
          textAlign: "center", 
          paddingTop: "var(--space-6)",    /* Reduced top padding to move text up */
          paddingBottom: "var(--space-10)"  /* Reduced bottom padding slightly */
        }}
      >
        <div className="container">
          <Reveal direction="up">
            <h2 style={{ color: "var(--color-green)", marginBottom: "var(--space-3)" }}>
              Ready to Join the St. Lawrence Family?
            </h2>
            <p style={{ color: "#000000", fontSize: "var(--fs-lead)", marginBottom: "var(--space-5)", maxWidth: "600px", marginInline: "auto" }}>
              We welcome applications from families who share our values and our commitment to excellence.
            </p>
            <Button to="/admission" variant="primary" size="lg">Enquire About Admission</Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}