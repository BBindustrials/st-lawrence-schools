import { useState, useEffect } from "react";
import SectionHeading from "../components/common/SectionHeading";
import Reveal from "../components/animations/Reveal";
import { GALLERY_IMAGES, GALLERY_CATEGORIES } from "../data/gallery";
import heroBgImg from "../assets/images/hero-bg.png";

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Filter images based on category
  const filteredImages = activeCategory === "All"
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter(img => img.category === activeCategory);

  // Lightbox Navigation Logic
  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    document.body.style.overflow = "hidden"; // Prevent scrolling
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    document.body.style.overflow = "auto";
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredImages.length);
    }
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredImages.length) % filteredImages.length);
    }
  };

  // Keyboard support for lightbox (ESC to close, Arrows to navigate)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") setLightboxIndex((prev) => prev !== null ? (prev + 1) % filteredImages.length : null);
      if (e.key === "ArrowLeft") setLightboxIndex((prev) => prev !== null ? (prev - 1 + filteredImages.length) % filteredImages.length : null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, filteredImages.length]);

  return (
    <>
      {/* 1. HERO */}
      <section className="page-hero">
        <div className="page-hero__bg" style={{ backgroundImage: `url(${heroBgImg})` }} aria-hidden="true" />
        <div className="page-hero__overlay" aria-hidden="true" />
        <div className="container relative-z">
          <Reveal direction="up">
            <h1 className="page-hero__title">Our Gallery</h1>
          </Reveal>
        </div>
        <div className="page-hero__decor" aria-hidden="true">
          <svg viewBox="0 0 1440 320" preserveAspectRatio="none" fill="currentColor">
            <path d="M0,160 C320,300 420,40 720,160 C1020,280 1120,40 1440,160 L1440,320 L0,320 Z" />
          </svg>
        </div>
      </section>

      {/* 2. GALLERY INTRO & FILTERS */}
      <section className="section">
        <div className="container">
          <Reveal direction="up">
            <SectionHeading
              align="center"
              eyebrow="Memories & Milestones"
              title="Capturing Life at St. Lawrence"
              subtitle="Explore moments of learning, joy, and achievement from our vibrant school community."
            />
          </Reveal>

          {/* Category Filters */}
          <Reveal direction="up" delay={100}>
            <div className="gallery-filters">
              {GALLERY_CATEGORIES.map((cat, index) => (
                <button
                  key={index}
                  className={`filter-btn ${activeCategory === cat ? "is-active" : ""}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Reveal>

          {/* Responsive Masonry Grid */}
          <div className="gallery-grid">
            {filteredImages.map((image, index) => (
              <Reveal key={image.id} delay={index * 50}>
                <div 
                  className="gallery-item" 
                  onClick={() => openLightbox(index)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && openLightbox(index)}
                >
                  <img src={image.src} alt={image.title} loading="lazy" />
                  <div className="gallery-item__overlay">
                    <span>{image.category}</span>
                    <h3>{image.title}</h3>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. LIGHTBOX MODAL */}
      {lightboxIndex !== null && (
        <div className="lightbox" onClick={closeLightbox}>
          <button className="lightbox__close" onClick={closeLightbox} aria-label="Close gallery">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
          
          <button className="lightbox__nav lightbox__nav--prev" onClick={prevImage} aria-label="Previous image">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6" /></svg>
          </button>
          
          <div className="lightbox__content" onClick={(e) => e.stopPropagation()}>
            <img src={filteredImages[lightboxIndex].src} alt={filteredImages[lightboxIndex].title} />
            <div className="lightbox__caption">
              <h3>{filteredImages[lightboxIndex].title}</h3>
              <p>{filteredImages[lightboxIndex].category}</p>
            </div>
          </div>

          <button className="lightbox__nav lightbox__nav--next" onClick={nextImage} aria-label="Next image">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
          </button>
        </div>
      )}
    </>
  );
}