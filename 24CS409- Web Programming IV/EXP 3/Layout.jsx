import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import brandMark from "../assets/brand-mark.svg";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const closeMenu = () => setMenuOpen(false);
  return (
    <header className="site-header">
      <Link to="/" className="brand" onClick={closeMenu}>
        <img className="brand-mark" src={brandMark} alt="" />
        <span>SURIYA <i>CUSTOM</i><small>COSTUME & DESIGN STUDIO</small></span>
      </Link>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
        <span></span><span></span>
      </button>
      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        <NavLink to="/" onClick={closeMenu}>Home</NavLink>
        <NavLink to="/collections" onClick={closeMenu}>Collections</NavLink>
        <NavLink to="/custom-design" onClick={closeMenu}>Custom design</NavLink>
        <NavLink to="/about" onClick={closeMenu}>Our story</NavLink>
        <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
        {user ? <>
          <NavLink to="/my-designs" onClick={closeMenu}>My designs</NavLink>
          <button className="nav-logout" onClick={() => { logout(); closeMenu(); }}>Log out</button>
        </> : <NavLink className="nav-login" to="/login" onClick={closeMenu}>Sign in <span>↗</span></NavLink>}
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div><Link to="/" className="footer-brand">SURIYA <i>CUSTOM</i></Link><p>Wear the feeling.<br />Made personal, made to last.</p></div>
        <div><span className="eyebrow">EXPLORE</span><Link to="/collections">Collections</Link><Link to="/custom-design">Custom design</Link><Link to="/about">Our story</Link></div>
        <div><span className="eyebrow">SAY HELLO</span><a href="mailto:hello@suriyacustom.com">hello@suriyacustom.com</a><a href="tel:+919876543210">+91 98765 43210</a><span>Chennai, Tamil Nadu</span></div>
        <div><span className="eyebrow">FOLLOW ALONG</span><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://pinterest.com" target="_blank" rel="noreferrer">Pinterest ↗</a></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} SURIYA CUSTOM STUDIO</span><span>CRAFTED WITH INTENTION · CHENNAI, INDIA</span></div>
    </footer>
  );
}

export function PageShell({ children }) {
  return <><Header /><main>{children}</main><Footer /></>;
}
