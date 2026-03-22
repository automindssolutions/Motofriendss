import { useState, useEffect } from 'react';
import { Phone } from 'lucide-react';

const PHONE = '[TELEFONO]';
const PHONE_HREF = 'tel:[TELEFONO]';

export function NavbarElite() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      id="navbar"
      role="banner"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: 'background-color 300ms, border-color 300ms, backdrop-filter 300ms',
        backgroundColor: scrolled ? 'rgba(14,14,14,0.92)' : 'transparent',
        borderBottom: scrolled ? '1px solid var(--c-border)' : '1px solid transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          padding: '0 clamp(1.25rem, 5vw, 6rem)',
          height: 68,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        {/* Logo */}
        <a
          href="/"
          aria-label="Inicio — [TALLER]"
          style={{
            fontFamily: "'Sora', sans-serif",
            fontWeight: 800,
            fontSize: '1.25rem',
            color: 'var(--c-white)',
            textDecoration: 'none',
            letterSpacing: '-0.04em',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <span style={{ color: 'var(--c-accent)', fontSize: '1.5rem', lineHeight: 1 }}>■</span>
          [TALLER]
        </a>

        {/* Nav links — desktop only */}
        <nav
          role="navigation"
          aria-label="Navegación principal"
          style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}
        >
          <a
            href="#servicios"
            style={{
              color: 'var(--c-muted)',
              textDecoration: 'none',
              fontSize: '0.9rem',
              fontWeight: 500,
              transition: 'color 300ms',
              display: 'none',
            }}
            className="md:!flex"
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--c-text)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--c-muted)')}
          >
            Servicios
          </a>
          <a
            href="#contacto"
            style={{
              color: 'var(--c-muted)',
              textDecoration: 'none',
              fontSize: '0.9rem',
              fontWeight: 500,
              transition: 'color 300ms',
              display: 'none',
            }}
            className="md:!flex"
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--c-text)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--c-muted)')}
          >
            Contacto
          </a>

          {/* Primary CTA — always visible */}
          <a
            id="navbar-cta"
            href={PHONE_HREF}
            aria-label={`Llamar al ${PHONE}`}
            className="btn-cta"
            style={{ padding: '0.625rem 1.25rem', fontSize: '0.875rem' }}
          >
            <Phone size={15} strokeWidth={2.5} />
            <span style={{ display: 'none' }} className="sm:!inline">Llamar ahora</span>
            <span className="sm:!hidden">{PHONE}</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
