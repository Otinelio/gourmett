import { NavLink, useLocation } from 'react-router-dom';
import { Home, UtensilsCrossed, Info, MapPin } from 'lucide-react';
import './Navbar.css';

const links = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/menu', label: 'Menu', icon: UtensilsCrossed },
  { to: '/about', label: 'À propos', icon: Info },
  { to: '/contact', label: 'Contact', icon: MapPin },
];

export default function Navbar() {
  const location = useLocation();

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="navbar-desktop" id="navbar-desktop">
        <div className="navbar-inner">
          <NavLink to="/" className="navbar-logo">Le Gourmet</NavLink>
          <div className="navbar-links">
            {links.map(l => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                end={l.to === '/'}
              >
                {l.label}
              </NavLink>
            ))}
          </div>
          <a
            href="https://wa.me/22890434335"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-gold navbar-cta"
          >
            Réserver
          </a>
        </div>
      </nav>

      {/* Mobile Bottom Nav */}
      <nav className="navbar-mobile" id="navbar-mobile">
        {links.map(l => {
          const Icon = l.icon;
          const isActive = l.to === '/' ? location.pathname === '/' : location.pathname.startsWith(l.to);
          return (
            <NavLink
              key={l.to}
              to={l.to}
              className={`mobile-tab ${isActive ? 'mobile-tab-active' : ''}`}
              end={l.to === '/'}
            >
              <Icon size={22} strokeWidth={1.5} />
              <span>{l.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </>
  );
}
