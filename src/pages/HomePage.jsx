import { Link } from 'react-router-dom';
import { Wine, UtensilsCrossed, Music, CheckCircle, XCircle, MessageCircle, CalendarCheck } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useOpenStatus } from '../hooks/useOpenStatus';
import './HomePage.css';

const promises = [
  { icon: Wine, title: 'Cave exceptionnelle', desc: 'Plus de 200 références de vins et whiskies du monde, sélectionnées par notre sommelier.' },
  { icon: UtensilsCrossed, title: 'Cuisine raffinée', desc: 'Des produits frais sublimés avec technique et passion, entre tradition française et saveurs togolaises.' },
  { icon: Music, title: 'Le Garden', desc: 'Un écrin de verdure tropicale, bercé de jazz live, pour des soirées inoubliables sous les étoiles.' },
];

export default function HomePage() {
  const promisesRef = useScrollReveal({ stagger: 150 });
  const ambianceRef = useScrollReveal({ stagger: 150 });
  const quoteRef = useScrollReveal();
  const hoursRef = useScrollReveal();
  const { isOpen, label } = useOpenStatus();

  return (
    <div className="home-page">
      {/* ─── Hero ─── */}
      <section className="hero" id="hero">
        <div className="hero-bg">
          <img
            src="/images/hero_home.png"
            alt="Fine dining ambiance"
            className="hero-img img-treatment"
          />
          <div className="hero-overlay" />
        </div>
        <div className="hero-content">
          <p className="hero-pretitle" style={{ animationDelay: '0ms' }}>
            Restaurant Gastronomique &middot; Lomé
          </p>
          <h1 className="hero-title" style={{ animationDelay: '200ms' }}>
            Le Gourmet
          </h1>
          <p className="hero-subtitle" style={{ animationDelay: '400ms' }}>
            La gastronomie au c&oelig;ur de la Caisse
          </p>
          <Link to="/menu" className="btn-gold hero-cta" style={{ animationDelay: '600ms' }}>
            Découvrir le menu
          </Link>
        </div>
        <div className="scroll-indicator">
          <div className="scroll-line" />
        </div>
      </section>

      {/* ─── Trois Promesses ─── */}
      <section className="promises-section" ref={promisesRef}>
        <div className="promises-grid">
          {promises.map((p, i) => {
            const Icon = p.icon;
            return (
              <div className="promise-card reveal" key={i}>
                <Icon size={32} strokeWidth={1.5} color="#C9A84C" />
                <h3 className="promise-title">{p.title}</h3>
                <p className="promise-desc">{p.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── Ambiance ─── */}
      <section className="ambiance-section" ref={ambianceRef}>
        <div className="ambiance-grid">
          <div className="ambiance-large reveal">
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80"
              alt="Restaurant tropical garden"
              className="img-treatment"
            />
            <div className="ambiance-hover" />
          </div>
          <div className="ambiance-stack">
            <div className="ambiance-small reveal">
              <img
                src="https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80"
                alt="Whisky bar elegant"
                className="img-treatment"
              />
              <div className="ambiance-hover" />
            </div>
            <div className="ambiance-small reveal">
              <img
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=80"
                alt="Chef plating gourmet"
                className="img-treatment"
              />
              <div className="ambiance-hover" />
            </div>
          </div>
        </div>
      </section>

      {/* ─── Citation ─── */}
      <section className="quote-section" ref={quoteRef}>
        <div className="reveal">
          <div className="gold-line" />
          <blockquote className="quote-text">
            Une cuisine qui parle. Des produits qui racontent. Une salle qui retient.
          </blockquote>
          <div className="gold-line" />
        </div>
      </section>

      {/* ─── Horaires + CTA ─── */}
      <section className="hours-section" ref={hoursRef}>
        <div className="hours-grid reveal">
          <div className="hours-info">
            <h2 className="section-title">Nous trouver</h2>
            <div className="hours-status">
              {isOpen ? (
                <span className="status-open"><CheckCircle size={16} strokeWidth={1.5} /> {label}</span>
              ) : (
                <span className="status-closed"><XCircle size={16} strokeWidth={1.5} /> {label}</span>
              )}
            </div>
            <div className="hours-lines">
              <p>Mardi — Dimanche</p>
              <p>11h30 – 15h00 &middot; 19h00 – 23h00</p>
              <p className="hours-closed-day">Lundi : Fermé</p>
            </div>
          </div>
          <div className="hours-cta-col">
            <a
              href="https://wa.me/22890434335"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <MessageCircle size={20} strokeWidth={1.5} />
              Réserver par WhatsApp
            </a>
            <a
              href="https://wa.me/22890434335"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-gold hours-reserve-btn"
            >
              <CalendarCheck size={16} strokeWidth={1.5} />
              Réserver une table
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
