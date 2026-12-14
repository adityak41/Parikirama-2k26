// import { Link } from "react-router-dom";

// export default function Navbar() {
//   return (
//     <nav className="nav">
//       <div className="nav__inner">
//         <h1 className="nav__brand">PARIKRAMA-2K26</h1>

//         <div className="nav__links">
//           <Link to="/" className="nav__link">
//             Home
//           </Link>
//           <Link to="/admin/login" className="nav__link">
//             Admin
//           </Link>
//         </div>
//       </div>
//     </nav>
//   );
// }
// components/Navbar.jsx

import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./navbar.css";
import { GiVikingHelmet, GiThorHammer } from "react-icons/gi";
import { IoIosRocket } from "react-icons/io";
import REGISTRATION_OPEN from "../config/registrationStatus";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu when route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <nav className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <div className="nav__inner">
        {/* Brand with Icon */}
        <Link to="/" className="nav__brand">
          <GiVikingHelmet className="brand-icon" />
          <span className="brand-text">PARIKRAMAA</span>
          <span className="brand-year">2K26</span>
        </Link>

        {/* Navigation Links */}
        <div className={`nav__links ${menuOpen ? "active" : ""}`}>
          <Link
            to="/"
            className={`nav__link ${location.pathname === "/" ? "active" : ""}`}
          >
            <span className="link-text">Home</span>
            <span className="link-glow"></span>
          </Link>

          {/* <Link 
            to="/events" 
            className={`nav__link ${location.pathname === "/events" ? "active" : ""}`}
          >
            <span className="link-text">Events</span>
            <span className="link-glow"></span>
          </Link> */}

          <Link
            to="/schedule"
            className={`nav__link ${location.pathname === "/schedule" ? "active" : ""}`}
          >
            <span className="link-text">Schedule</span>
            <span className="link-glow"></span>
          </Link>

          <Link
            to="/sponsors"
            className={`nav__link ${location.pathname === "/sponsors" ? "active" : ""}`}
          >
            <span className="link-text">Sponsors</span>
            <span className="link-glow"></span>
          </Link>

          <Link
            to="/contact"
            className={`nav__link ${location.pathname === "/contact" ? "active" : ""}`}
          >
            <span className="link-text">Contact</span>
            <span className="link-glow"></span>
          </Link>

          {/* Admin Button - Special Style */}
          {/* <Link 
            to="/admin/login" 
            className="nav__link admin-link"
          >
            <GiThorHammer className="admin-icon" />
            <span className="link-text">Admin</span>
            <IoIosRocket className="admin-rocket" />
          </Link> */}
          <Link to="/register" className="register-btn mobile-register">
            <span>Register</span>
            <IoIosRocket className="btn-icon" />
          </Link>
        </div>

        {/* Register Button (Desktop) */}
        {/* <Link to="/register" className="register-btn ">
          <span>Register</span>
          <IoIosRocket className="btn-icon" />
        </Link> */}

        {/* Hamburger Menu */}
        <div
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div className="menu-overlay" onClick={() => setMenuOpen(false)}></div>
      )}
    </nav>
  );
}
