import { MapPin, Clock, Phone, Instagram, MessageCircle, CheckCircle, XCircle } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useOpenStatus } from '../hooks/useOpenStatus';
import './ContactPage.css';

export default function ContactPage() {
  const contentRef = useScrollReveal();
  const { isOpen, label } = useOpenStatus();

  return (
    <div className="contact-page">
      <div className="contact-container reveal" ref={contentRef}>
        <div className="contact-header">
          <p className="label-category" style={{ color: '#C9A84C', marginBottom: 12 }}>Nous trouver</p>
          <h1 className="section-title">Contact &amp; Accès</h1>
        </div>

        <div className="contact-grid">
          {/* Left Column: Info */}
          <div className="contact-info">
            <div className="info-block">
              <div className="info-icon"><MapPin size={20} strokeWidth={1.5} /></div>
              <div>
                <h3 className="info-title">Adresse</h3>
                <p className="info-text">Quartier de la Caisse, à côté de la Poste<br />Lomé, Togo</p>
              </div>
            </div>

            <div className="info-block">
              <div className="info-icon"><Clock size={20} strokeWidth={1.5} /></div>
              <div>
                <h3 className="info-title">Horaires</h3>
                <div className="hours-status" style={{ marginBottom: 8 }}>
                  {isOpen ? (
                    <span className="status-open"><CheckCircle size={16} strokeWidth={1.5} /> {label}</span>
                  ) : (
                    <span className="status-closed"><XCircle size={16} strokeWidth={1.5} /> {label}</span>
                  )}
                </div>
                <p className="info-text">
                  Mardi au Dimanche<br />
                  11h30 – 15h00 et 19h00 – 23h00<br />
                  <span style={{ color: 'var(--error-red)' }}>Lundi : FERMÉ</span>
                </p>
              </div>
            </div>

            <div className="info-block">
              <div className="info-icon"><Phone size={20} strokeWidth={1.5} /></div>
              <div>
                <h3 className="info-title">Téléphone</h3>
                <p className="info-text">
                  +228 90 43 43 35<br />
                  +228 91 92 93 83
                </p>
              </div>
            </div>

            <div className="contact-actions">
              <a
                href="https://wa.me/22890434335"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <MessageCircle size={20} strokeWidth={1.5} />
                Réserver par WhatsApp
              </a>
              <div className="social-links">
                <a href="https://www.instagram.com/legourmetlome/" target="_blank" rel="noopener noreferrer" className="social-link">
                  <Instagram size={18} strokeWidth={1.5} />
                  <span>@legourmetlome</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Map */}
          <div className="contact-map">
            <iframe
              title="Carte Le Gourmet Lomé"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15865.731940989218!2d1.238499!3d6.151122!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1023e1c113185419%3A0x3224b5422caf411d!2sLom%C3%A9%2C%20Togo!5e0!3m2!1sfr!2sfr!4v1680000000000!5m2!1sfr!2sfr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
