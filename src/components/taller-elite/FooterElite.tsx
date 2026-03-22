import { Phone } from 'lucide-react';

const PHONE_HREF = 'tel:[TELEFONO]';

const links = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'FAQ', href: '#preguntas-frecuentes' },
  { label: 'Contacto', href: '#contacto' },
];

const legal = [
  { label: 'Privacidad', href: '/privacidad.html' },
  { label: 'Cookies', href: '/cookies.html' },
  { label: 'Aviso legal', href: '/terminos.html' },
];

export function FooterElite() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="pie-de-pagina"
      aria-label="Pie de página"
      itemScope
      itemType="https://schema.org/AutoRepair"
      style={{
        backgroundColor: 'var(--c-surface)',
        borderTop: '1px solid var(--c-border)',
        paddingTop: 'clamp(3rem, 5vw, 4rem)',
        paddingBottom: 'clamp(1.5rem, 3vw, 2rem)',
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          padding: '0 clamp(1.25rem, 5vw, 6rem)',
        }}
      >
        {/* Top row */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '2.5rem',
            marginBottom: '3rem',
          }}
        >
          {/* Brand + info */}
          <div style={{ maxWidth: 300 }}>
            <p
              itemProp="name"
              style={{
                fontFamily: "'Sora', sans-serif",
                fontWeight: 800,
                fontSize: '1.25rem',
                color: 'var(--c-white)',
                letterSpacing: '-0.04em',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                marginBottom: '0.75rem',
              }}
            >
              <span style={{ color: 'var(--c-accent)' }}>■</span>
              [TALLER]
            </p>
            <address
              itemProp="address"
              itemScope
              itemType="https://schema.org/PostalAddress"
              style={{ fontStyle: 'normal' }}
            >
              <p
                itemProp="streetAddress"
                style={{ fontSize: 'var(--fs-sm)', color: 'var(--c-muted)', lineHeight: 1.6 }}
              >
                [DIRECCION]
              </p>
              <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--c-muted)' }}>
                <span itemProp="addressLocality">[CIUDAD]</span>
              </p>
            </address>
            <a
              href={PHONE_HREF}
              itemProp="telephone"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                marginTop: '0.75rem',
                fontSize: 'var(--fs-sm)',
                color: 'var(--c-accent)',
                textDecoration: 'none',
                fontWeight: 600,
              }}
            >
              <Phone size={13} />
              [TELEFONO]
            </a>
          </div>

          {/* Navigation */}
          <nav aria-label="Navegación del pie de página">
            <p
              style={{
                fontSize: 'var(--fs-xs)',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--c-muted)',
                marginBottom: '1rem',
                fontFamily: "'Sora', sans-serif",
              }}
            >
              Secciones
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              {links.map(l => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    style={{
                      fontSize: 'var(--fs-sm)',
                      color: 'var(--c-muted)',
                      textDecoration: 'none',
                      transition: 'color 300ms',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--c-text)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--c-muted)')}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Hours */}
          <div>
            <p
              style={{
                fontSize: 'var(--fs-xs)',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--c-muted)',
                marginBottom: '1rem',
                fontFamily: "'Sora', sans-serif",
              }}
            >
              Horario
            </p>
            <dl style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {[
                { d: 'Lun – Vie', h: '08:00 – 19:00' },
                { d: 'Sáb', h: '09:00 – 14:00' },
                { d: 'Dom', h: 'Cerrado' },
              ].map(row => (
                <div key={row.d} style={{ display: 'flex', gap: '1.5rem' }}>
                  <dt style={{ fontSize: 'var(--fs-sm)', color: 'var(--c-muted)', minWidth: '5rem' }}>{row.d}</dt>
                  <dd style={{ fontSize: 'var(--fs-sm)', color: row.h === 'Cerrado' ? 'var(--c-muted)' : 'var(--c-text)', fontWeight: 500 }}>{row.h}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Bottom row */}
        <div
          style={{
            borderTop: '1px solid var(--c-border)',
            paddingTop: '1.5rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '0.75rem',
            alignItems: 'center',
          }}
        >
          <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--c-muted)' }}>
            © {year} [TALLER]. Todos los derechos reservados.
          </p>
          <nav aria-label="Avisos legales" style={{ display: 'flex', gap: '1.25rem' }}>
            {legal.map(l => (
              <a
                key={l.label}
                href={l.href}
                style={{ fontSize: 'var(--fs-xs)', color: 'var(--c-muted)', textDecoration: 'none', transition: 'color 300ms' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--c-text)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--c-muted)')}
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
