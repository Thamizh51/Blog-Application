import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { Button, SlidingUnderline } from "./Button";
import { Logo } from "./Logo";

const navLinks = [
  { label: "Discover", to: "/" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link to="/" className="brand-link" onClick={closeMenu}><Logo /></Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navLinks.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === "/"} className="nav-link">
              {({ isActive }) => <SlidingUnderline title={item.label} active={isActive} />}
            </NavLink>
          ))}
        </nav>
        <div className="nav-actions">
          <Link to="/login" className="login-link">Sign in</Link>
          <Button as={Link} to="/register" title="Start writing" />
        </div>
        <button
          className="menu-toggle"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={21} /> : <Menu size={22} />}
        </button>
      </div>
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            {navLinks.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === "/"} onClick={closeMenu}>
                {item.label}
              </NavLink>
            ))}
            <div className="mobile-nav__auth">
              <Link to="/login" onClick={closeMenu}>Sign in</Link>
              <Button as={Link} to="/register" onClick={closeMenu} title="Start writing" />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
