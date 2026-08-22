import { ArrowUpRight, AtSign, MessageCircle, Send } from "lucide-react";
import { Link } from "react-router-dom";
import { Logo } from "./Logo";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Link to="/" className="brand-link"><Logo /></Link>
          <p className="footer-copy">A calmer corner of the internet for curious people and well-told ideas.</p>
        </div>
        <div className="footer-links">
          <span>Explore</span>
          <Link to="/">Discover</Link>
          <Link to="/about">Our story</Link>
          <Link to="/contact">Say hello</Link>
        </div>
        <div className="footer-links">
          <span>Join the conversation</span>
          <Link to="/register">Create an account <ArrowUpRight size={14} /></Link>
          <Link to="/login">Sign in</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Blogify. Made for good ideas.</span>
        <div className="social-links" aria-label="Social links">
          <a href="https://twitter.com" aria-label="Community updates"><MessageCircle size={16} /></a>
          <a href="mailto:hello@blogify.com" aria-label="Email Blogify"><AtSign size={16} /></a>
          <a href="https://linkedin.com" aria-label="Follow Blogify"><Send size={16} /></a>
        </div>
      </div>
    </footer>
  );
}
