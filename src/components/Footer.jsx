import { Link } from 'react-router-dom';
import { MapPin, Instagram } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Footer.css';

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/about', label: 'À propos' },
  { to: '/contact', label: 'Contact' },
];

export default function Footer() {
  const ref = useScrollReveal();

  return (
    <footer className="footer" ref={ref}>
      <div className="footer-separator" />
      <div className="footer-inner reveal">
        <div className="footer-col">
          <h3 className="footer-logo">Le Gourmet</h3>
          <p className="footer-tagline">Restaurant Gastronomique</p>
          <p className="footer-address">
            <MapPin size={14} strokeWidth={1.5} />
            Quartier de la Caisse, Lomé, Togo
          </p>
        </div>

        <div className="footer-col">
          <h4 className="footer-col-title">Navigation</h4>
          <ul className="footer-links">
            {quickLinks.map(l => (
              <li key={l.to}>
                <Link to={l.to} className="footer-link">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-col-title">Horaires</h4>
          <p className="footer-hours">Mar – Dim : 11h30–15h00</p>
          <p className="footer-hours">19h00–23h00</p>
          <p className="footer-hours footer-closed">Lundi : Fermé</p>
          <div className="footer-socials">
            <a
              href="https://www.instagram.com/legourmetlome/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-icon"
              aria-label="Instagram"
            >
              <Instagram size={18} strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-legal">
        &copy; 2025 Le Gourmet — Lomé, Togo. Tous droits réservés.
      </div>
    </footer>
  );
}
