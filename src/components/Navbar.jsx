import { useState, useEffect, useRef } from "react";
import { flushSync } from "react-dom";
import { Link, NavLink, useLocation } from "react-router-dom";
import ServicesDropdown from "./ServicesDropdown";
import { services } from "../data/servicesData";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const location = useLocation();
  const menuRef = useRef(null);

  // Close mobile menu on route change
  useEffect(() => {
    flushSync(() => {
      setMobileOpen(false);
      setMobileServicesOpen(false);
    });
  }, [location]);

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isServiceActive = services.some((s) => location.pathname === s.path);

  return (
    <nav className="navbar" ref={menuRef}>
      <div className="container">
        <div className="navbar-inner">
          <Link to="/" className="navbar-logo">
            Prasad<span>Galgale</span>
            {/* <span
              style={{
                fontSize: "0.65rem",
                fontFamily: "var(--font-body)",
                fontWeight: 400,
                color: "var(--text-muted)",
                marginLeft: "0.25rem",
              }}
            >
              CA · CPA India
            </span> */}
          </Link>

          {/* Desktop Nav */}
          <div className="navbar-nav">
            <NavLink
              to="/"
              className={({ isActive }) =>
                "nav-link" + (isActive ? " active" : "")
              }
            >
              Home
            </NavLink>

            <div className="nav-item-dropdown">
              <div
                className={`nav-link dropdown-trigger${isServiceActive ? " active" : ""}`}
              >
                Services
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M2 4l4 4 4-4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <ServicesDropdown />
            </div>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                "nav-link" + (isActive ? " active" : "")
              }
            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                "nav-link" + (isActive ? " active" : "")
              }
            >
              Contact
            </NavLink>
            <NavLink to="/book-consultation" className="nav-link nav-cta">
              Book Free Call
            </NavLink>
          </div>

          {/* Hamburger */}
          <button
            className="navbar-hamburger"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu${mobileOpen ? " open" : ""}`}>
          <Link to="/" className="mobile-nav-link">
            Home
          </Link>

          <div
            className="mobile-nav-link"
            style={{
              cursor: "pointer",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
            onClick={() => setMobileServicesOpen((p) => !p)}
          >
            Services
            <span>{mobileServicesOpen ? "▲" : "▼"}</span>
          </div>
          {mobileServicesOpen && (
            <div className="mobile-submenu">
              {services.map((s) => (
                <Link key={s.id} to={s.path} className="mobile-submenu-item">
                  {s.icon} {s.title}
                </Link>
              ))}
            </div>
          )}

          <Link to="/about" className="mobile-nav-link">
            About
          </Link>
          <Link to="/contact" className="mobile-nav-link">
            Contact
          </Link>
          <Link
            to="/book-consultation"
            className="btn btn-primary"
            style={{ marginTop: "0.5rem", justifyContent: "center" }}
          >
            Book Free Call
          </Link>
        </div>
      </div>
    </nav>
  );
}
