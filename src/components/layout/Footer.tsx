import { Link } from "react-router-dom";
import logo from "../../assets/logo/logo.png";

// Inline Social Icons (SVG)
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.17-3.39-3.34-3.55-5.7-.14-2.06.51-4.12 1.79-5.71 1.44-1.8 3.71-2.8 5.99-2.66.16 1.31.13 2.63.14 3.95-.99-.38-2.11-.43-3.11-.06-.9.32-1.68.94-2.14 1.76-.5.88-.62 1.94-.32 2.9.29.91 1.01 1.67 1.9 1.99.88.32 1.87.24 2.71-.18.66-.32 1.19-.87 1.49-1.55.16-.37.23-.77.23-1.17V.02h-1.99z" />
  </svg>
);

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        {/* Column 1 — identity */}
        <div className="site-footer__col">
          <Link to="/" className="brand brand--footer">
            <img src={logo} alt="St. Lawrence Group of Schools Logo" className="brand__logo" />
            <span className="brand__text">
              <span className="brand__name">St. Lawrence</span>
              <span className="brand__sub">Group of Schools</span>
            </span>
          </Link>
          <p className="site-footer__intro" style={{ marginTop: "1rem", color: "var(--color-lemon)", fontWeight: "600", fontStyle: "italic" }}>
            "On Christ the solid rock we stand"
          </p>
          <p className="site-footer__intro">
            Nurturing young minds and building brighter futures through academic
            excellence, character development and a warm learning community.
          </p>
        </div>

        {/* Column 2 — quick links */}
        <nav className="site-footer__col" aria-label="Footer">
          <h2 className="site-footer__heading">Quick Links</h2>
          <ul className="site-footer__list">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/admission">Admission</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </nav>

        {/* Column 3 — contact */}
        <div className="site-footer__col">
          <h2 className="site-footer__heading">Contact Us</h2>
          <ul className="site-footer__list">
            <li>
              Ilamoji Street Basiri<br />
              Ado-Ekiti<br />
              360101
            </li>
            <li><a href="tel:+2348105691236">+234 810 569 1236</a></li>
            <li><a href="mailto:stlawrenceschools07@gmail.com">stlawrenceschools07@gmail.com</a></li>
          </ul>
        </div>

        {/* Column 4 — social */}
        <div className="site-footer__col">
          <h2 className="site-footer__heading">Follow Us</h2>
          <ul className="site-footer__list site-footer__social">
            <li>
              <a href="https://web.facebook.com/p/St-Lawrence-Schools-100089006886904/?_rdc=1&_rdr#" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <FacebookIcon /> Facebook
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/st.lawrencemetropolitancollege" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <InstagramIcon /> Instagram
              </a>
            </li>
            <li>
              <a href="https://vt.tiktok.com/ZSCuMUhUG/" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                <TikTokIcon /> TikTok
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="container footer-bottom-grid">
          {/* Empty div to push credit and copyright to their respective sides */}
          <div className="footer-spacer"></div>
          
          <p className="footer-credit">
            Made by{" "}
            <a 
              href="https://bbaitech.com" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              BB AITECH SOLUTIONS
            </a>
          </p>
          
          <p className="footer-copyright">
            © {year} St. Lawrence Group of Schools. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}