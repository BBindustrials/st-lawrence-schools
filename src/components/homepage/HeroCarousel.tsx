import { useCarousel } from "../../hooks/useCarousel";
import { HERO_SLIDES } from "../../data/heroSlides";
import Button from "../common/Button";

export default function HeroCarousel() {
  const {
    currentIndex,
    nextSlide,
    prevSlide,
    goToSlide,
    containerRef,
    handleKeyDown,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
  } = useCarousel(HERO_SLIDES.length, 10000); // Changed to 10000ms

  return (
    <section
      ref={containerRef}
      className="hero-carousel"
      aria-roledescription="carousel"
      aria-label="School highlights"
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      tabIndex={0}
    >
      <div className="hero-carousel__slides">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === currentIndex;
          return (
            <div
              key={slide.id}
              className={`hero-slide ${isActive ? "is-active" : ""}`}
              aria-hidden={!isActive}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${HERO_SLIDES.length}`}
            >
              <div
                className="hero-slide__bg"
                style={{ backgroundImage: `url(${slide.imageUrl})` }}
                role="img"
                aria-label={slide.imageAlt}
              />
              <div className="hero-slide__overlay" />

              <div className="container hero-slide__content">
                <span className="hero-slide__eyebrow">{slide.eyebrow}</span>
                <h1 className="hero-slide__headline">{slide.headline}</h1>
                <p className="hero-slide__desc">{slide.description}</p>
                
                {/* Actions wrapper for sliding up from below */}
                <div className="hero-slide__actions-wrapper">
                  <div className="hero-slide__actions">
                    <Button
                      to={slide.ctaLink}
                      variant="lemon"
                      size="lg"
                      tabIndex={isActive ? 0 : -1}
                    >
                      {slide.ctaLabel}
                    </Button>
                    <Button
                      to="/contact"
                      variant="ghost"
                      size="lg"
                      className="btn--on-dark"
                      tabIndex={isActive ? 0 : -1}
                    >
                      Contact Us
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        className="hero-control hero-control--prev"
        onClick={prevSlide}
        aria-label="Previous slide"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      <button
        type="button"
        className="hero-control hero-control--next"
        onClick={nextSlide}
        aria-label="Next slide"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>

      <div className="hero-pagination-container">
        <div className="hero-pagination" role="tablist" aria-label="Slide indicators">
          {HERO_SLIDES.map((_, index) => (
            <button
              key={index}
              type="button"
              role="tab"
              aria-selected={index === currentIndex}
              aria-label={`Go to slide ${index + 1}`}
              className={`hero-pagination__dot ${index === currentIndex ? "is-active" : ""}`}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}