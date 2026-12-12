import SectionHeading from "../common/SectionHeading";
import Reveal from "../animations/Reveal";
import SvgDivider from "../common/SvgDivider";

import imgSpecial1 from "../../assets/images/special-1.png";
import imgSpecial2 from "../../assets/images/special-2.jpeg";
import imgSpecial3 from "../../assets/images/special-3.png";

export default function SpecialFeatures() {
  return (
    <>
      {/* 
        The wrapper is WHITE. The SVG draws the GREEN shape over it. 
        This makes the top white and the bottom green.
      */}
      <div style={{ 
        backgroundColor: "var(--color-white)", 
        position: "relative", 
        height: "250px" 
      }}>
        <SvgDivider position="bottom" color="var(--color-green)" />
      </div>

      <section className="section special-features" style={{ position: "relative", paddingTop: "0" }}>
        <div className="container relative-z">
          
          {/* Animated Heading */}
          <Reveal direction="up">
            <SectionHeading
              align="center"
              eyebrow="Our Learning Environment"
              title="What Makes Us Special"
              subtitle="We provide a vibrant, dynamic environment designed to build your child's confidence and skills."
              light
            />
          </Reveal>

          {/* Animated Grid */}
          <Reveal direction="up" delay={200}>
            <div className="special-grid">
              <div className="special-card">
                <div className="special-card__img">
                  <img src={imgSpecial1} alt="Enabling Environment" style={{ objectPosition: "center 80%" }} />
                </div>
                <h3 className="special-card__title">Enabling Environment</h3>
              </div>

              <div className="special-card special-card--offset">
                <div className="special-card__img">
                  <img src={imgSpecial2} alt="Highly Qualified Teachers" style={{ objectPosition: "center 80%" }} />
                </div>
                <h3 className="special-card__title">Highly Qualified Teachers</h3>
              </div>

              <div className="special-card">
                <div className="special-card__img">
                  <img src={imgSpecial3} alt="Co-curricular Activities" style={{ objectPosition: "center 80%" }} />
                </div>
                <h3 className="special-card__title">Co-curricular Activities</h3>
              </div>
            </div>
          </Reveal>

        </div>
      </section>
    </>
  );
}