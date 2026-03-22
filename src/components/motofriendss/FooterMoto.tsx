const services = [
  'Cambio de Aceite y Filtros',
  'Reparación de Motor',
  'Frenos y Suspensión',
  'Sistema Eléctrico',
  'Neumáticos y Llantas',
  'Pre-ITV Motos',
  'Diagnóstico Electrónico',
  'Accesorios y Escape',
];

const legal = [
  { label: 'Privacidad', href: '/privacidad.html' },
  { label: 'Cookies', href: '/cookies.html' },
  { label: 'Aviso Legal', href: '/terminos.html' },
];

export function FooterMoto() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ backgroundColor: 'var(--black)', color: 'white', padding: 'clamp(3rem, 6vw, 5rem) 0 0' }}>
      <div className="max-w-6xl mx-auto px-6" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '3rem', paddingBottom: '3rem' }}>

        {/* Brand column */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
            <div style={{ width: 42, height: 42, background: 'var(--red)', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, padding: '4px' }}>
              <svg viewBox="0 0 72 64" fill="none" width={34} height={30} xmlns="http://www.w3.org/2000/svg">
                <path d="M10 38 C10 18 20 8 36 8 C48 8 58 16 60 28 L60 38" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M10 38 C10 46 13 52 20 54 L48 54 C56 54 62 50 62 44 L62 38" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M48 54 C54 54 62 52 64 46 C65 42 64 38 62 38" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M42 18 C50 20 58 26 60 34 L60 38 L42 38 C38 38 34 34 34 30 L34 22 C34 19 38 17 42 18 Z" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="rgba(255,255,255,0.1)"/>
                <line x1="28" y1="10" x2="27" y2="16" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
                <line x1="34" y1="8.5" x2="33" y2="14.5" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
                <line x1="40" y1="9" x2="39" y2="15" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
            </div>
            <div>
              <p style={{ fontWeight: 900, fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '-0.02em', lineHeight: 1.1 }}>Motofriendss</p>
              <p style={{ fontSize: '0.6rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#888', fontWeight: 700 }}>Taller de Motos · Madrid</p>
            </div>
          </div>
          <p style={{ fontSize: '0.85rem', color: '#999', lineHeight: 1.7, marginBottom: '1.25rem' }}>
            Más de 15 años cuidando de tu moto en el barrio de Tetuán, Madrid. Tu tranquilidad sobre dos ruedas.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            {/* Social icons */}
            <a href="#" aria-label="Instagram" style={{ width: 36, height: 36, borderRadius: 4, border: '1px solid #444', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#aaa', textDecoration: 'none', transition: 'border-color 0.2s, color 0.2s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--red)'; (e.currentTarget as HTMLElement).style.color = 'white'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#444'; (e.currentTarget as HTMLElement).style.color = '#aaa'; }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width={16} height={16}><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
            </a>
            <a href="https://wa.me/34673098204" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" style={{ width: 36, height: 36, borderRadius: 4, border: '1px solid #444', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#aaa', textDecoration: 'none', transition: 'border-color 0.2s, color 0.2s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#25D366'; (e.currentTarget as HTMLElement).style.color = '#25D366'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#444'; (e.currentTarget as HTMLElement).style.color = '#aaa'; }}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width={16} height={16}><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            </a>
          </div>
        </div>

        {/* Services */}
        <div>
          <p style={{ fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--red)', marginBottom: '1.25rem' }}>Servicios</p>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {services.map(s => (
              <li key={s}><a href="#servicios" style={{ fontSize: '0.85rem', color: '#999', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'white')}
                onMouseLeave={e => (e.currentTarget.style.color = '#999')}
              >{s}</a></li>
            ))}
          </ul>
        </div>

        {/* Contact / Location */}
        <div>
          <p style={{ fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--red)', marginBottom: '1.25rem' }}>Dónde estamos</p>
          <address style={{ fontStyle: 'normal', fontSize: '0.875rem', color: '#999', lineHeight: 1.8 }}>
            <p>C. del Capitán Blanco Argibay, 36</p>
            <p>Tetuán, 28029 Madrid</p>
          </address>
          <a href="tel:673098204" style={{ display: 'inline-block', marginTop: '0.75rem', fontSize: '0.875rem', fontWeight: 700, color: 'white', textDecoration: 'none' }}>
            673 098 204
          </a>
          <p style={{ fontSize: '0.85rem', color: '#999', marginTop: '0.75rem' }}>Lun–Vie: 9:00–19:00</p>
          <p style={{ fontSize: '0.85rem', color: '#999' }}>Sáb: 9:00–14:00</p>
          <a
            href="https://maps.google.com/?q=Motofriendss,+C.+del+Capit%C3%A1n+Blanco+Argibay,+36,+Madrid"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-red"
            style={{ display: 'inline-block', marginTop: '1.25rem', padding: '0.5rem 1.25rem', fontSize: '0.72rem' }}
          >
            Ver en Maps
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid #2a2a2a', padding: '1.25rem 1.5rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', maxWidth: 1280, margin: '0 auto' }}>
        <p style={{ fontSize: '0.75rem', color: '#555' }}>© {year} Motofriendss. Todos los derechos reservados.</p>
        <nav style={{ display: 'flex', gap: '1.25rem' }}>
          {legal.map(l => (
            <a key={l.label} href={l.href} style={{ fontSize: '0.75rem', color: '#555', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#aaa')}
              onMouseLeave={e => (e.currentTarget.style.color = '#555')}
            >{l.label}</a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
