import { useState, useEffect } from 'react';
import { Phone, MapPin, Clock, Menu, X } from 'lucide-react';

const PHONE = '673 098 204';
const PHONE_HREF = 'tel:673098204';

export function NavbarMoto() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <>
      {/* Top info bar */}
      <div style={{ backgroundColor: 'var(--black)', color: '#ccc' }}
        className="hidden md:flex justify-between items-center px-8 py-2 text-xs font-semibold tracking-wide"
      >
        <div className="flex gap-6">
          <span className="flex items-center gap-2">
            <MapPin size={13} style={{ color: 'var(--red)' }} />
            C. del Capitán Blanco Argibay, 36 — Tetuán, Madrid
          </span>
          <span className="flex items-center gap-2">
            <Clock size={13} style={{ color: 'var(--red)' }} />
            Lun–Vie: 9:00–19:00 · Sáb: 9:00–14:00
          </span>
        </div>
        <a href={PHONE_HREF} className="flex items-center gap-2 text-white font-bold hover:text-red-400 transition-colors">
          <Phone size={13} style={{ color: 'var(--red)' }} />
          {PHONE}
        </a>
      </div>

      {/* Main navbar */}
      <nav
        style={{
          backgroundColor: 'white',
          borderBottom: scrolled ? '1px solid #E0E0E0' : '1px solid transparent',
          boxShadow: scrolled ? '0 2px 12px rgba(0,0,0,0.07)' : 'none',
          position: 'sticky',
          top: 0,
          zIndex: 50,
          transition: 'box-shadow 0.3s, border-color 0.3s',
        }}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo */}
          <a href="#inicio" style={{ textDecoration: 'none' }}>
            <div className="flex items-center gap-3">
              {/* Helmet icon — side profile (right-facing sporty helmet) */}
              <svg viewBox="0 0 72 64" fill="none" width={52} height={46} xmlns="http://www.w3.org/2000/svg">
                {/* Main dome — large round top from left to right */}
                <path d="M10 38 C10 18 20 8 36 8 C48 8 58 16 60 28 L60 38" stroke="#C8102E" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>
                {/* Lower shell / jaw area — extends forward on the right */}
                <path d="M10 38 C10 46 13 52 20 54 L48 54 C56 54 62 50 62 44 L62 38" stroke="#C8102E" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>
                {/* Chin bar protrusion — sporty forward extension */}
                <path d="M48 54 C54 54 62 52 64 46 C65 42 64 38 62 38" stroke="#C8102E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                {/* Visor — large dark tinted opening on the right face */}
                <path d="M42 18 C50 20 58 26 60 34 L60 38 L42 38 C38 38 34 34 34 30 L34 22 C34 19 38 17 42 18 Z" stroke="#C8102E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="rgba(200,16,46,0.07)"/>
                {/* Ventilation slits on top dome */}
                <line x1="28" y1="10" x2="27" y2="16" stroke="#C8102E" strokeWidth="1.8" strokeLinecap="round"/>
                <line x1="34" y1="8.5" x2="33" y2="14.5" stroke="#C8102E" strokeWidth="1.8" strokeLinecap="round"/>
                <line x1="40" y1="9" x2="39" y2="15" stroke="#C8102E" strokeWidth="1.8" strokeLinecap="round"/>
                {/* Neck roll / bottom edge detail */}
                <path d="M14 52 C14 54 16 56 20 56" stroke="#C8102E" strokeWidth="1.8" strokeLinecap="round" opacity="0.5"/>
              </svg>
              <div>
                <p style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 900,
                  fontSize: '1.2rem',
                  textTransform: 'uppercase',
                  letterSpacing: '-0.03em',
                  color: 'var(--black)',
                  lineHeight: 1.1,
                }}>
                  Motofriendss
                </p>
                <p style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#888' }}>
                  Taller de Motos · Madrid
                </p>
              </div>
            </div>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {([['#inicio','Inicio'],['#nosotros','Nuestro Taller'],['#servicios','Servicios'],['#opiniones','Opiniones']] as [string,string][]).map(([href, label]) => (
              <a key={label}
                href={href}
                style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--black)', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--red)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--black)')}
              >
                {label}
              </a>
            ))}
            <a href="#contacto" className="btn-red" style={{ padding: '0.6rem 1.5rem' }}>
              Reservar Cita
            </a>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setOpen(o => !o)} className="md:hidden p-1" style={{ color: 'var(--black)', background: 'none', border: 'none', cursor: 'pointer' }}>
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div style={{ borderTop: '1px solid #eee', backgroundColor: 'white', padding: '1rem 1.5rem' }} className="md:hidden flex flex-col gap-4">
            {[['#inicio', 'Inicio'], ['#nosotros', 'Nuestro taller'], ['#servicios', 'Servicios'], ['#opiniones', 'Opiniones'], ['#contacto', 'Contacto']].map(([href, label]) => (
              <a key={label} href={href} onClick={() => setOpen(false)}
                style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--black)', textDecoration: 'none' }}
              >
                {label}
              </a>
            ))}
            <a href="#contacto" className="btn-red text-center mt-1" onClick={() => setOpen(false)}>
              Reservar Cita
            </a>
          </div>
        )}
      </nav>
    </>
  );
}
