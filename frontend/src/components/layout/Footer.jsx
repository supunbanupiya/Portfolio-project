import { Github, Instagram, Linkedin, Mail, Music2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="brand footer-brand">
            <span className="brand-mark"><Music2 size={18} /></span>
            <span>Suppaz Productions</span>
          </Link>
          <p>Building polished software and composing sound that makes digital stories memorable.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <Link to="/projects">Projects</Link>
          <Link to="/music">Music</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h4>Connect</h4>
          <div className="social-row">
            <a href="https://github.com" aria-label="GitHub"><Github /></a>
            <a href="https://linkedin.com" aria-label="LinkedIn"><Linkedin /></a>
            <a href="https://instagram.com" aria-label="Instagram"><Instagram /></a>
            <a href="mailto:suppazproductions.lk" aria-label="Email"><Mail /></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} Suppaz Productions. All rights reserved.</div>
    </footer>
  );
}
