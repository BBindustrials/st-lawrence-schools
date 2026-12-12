import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "../../assets/logo/logo.png";

const NAV_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About Us", end: false },
  { to: "/admission", label: "Admission", end: false },
  { to: "/gallery", label: "Gallery", end: false },
  { to: "/contact", label: "Contact Us", end: false },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/"; 

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header ${isHome ? "site-header--home" : ""}`}>
      {/* Main navigation — PRD §5.2 */}
      <div className="navbar">
        <div className="container navbar__inner">
          <Link to="/" className="brand" onClick={closeMenu}>
            <img src={logo} alt="St. Lawrence Group of Schools Logo" className="brand__logo" />
            <span className="brand__text">
              <span className="brand__name">St. Lawrence</span>
              <span className="brand__sub">Group of Schools</span>
            </span>
          </Link>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="nav-toggle__bar" />
            <span className="nav-toggle__bar" />
            <span className="nav-toggle__bar" />
          </button>

          <nav
            id="primary-nav"
            className={`primary-nav ${menuOpen ? "is-open" : ""}`}
            aria-label="Primary"
          >
            <ul className="primary-nav__list">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.end}
                    className={({ isActive }) =>
                      `primary-nav__link ${isActive ? "is-active" : ""}`
                    }
                    onClick={closeMenu}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <Link
              to="/admission"
              className="btn btn--lemon primary-nav__cta"
              onClick={closeMenu}
            >
              Enquire Now
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}