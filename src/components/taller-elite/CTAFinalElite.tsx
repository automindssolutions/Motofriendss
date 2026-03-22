import { useEffect, useRef } from 'react';
import { ArrowRight, MapPin, Clock } from 'lucide-react';

const WA_HREF = 'https://wa.me/[TELEFONO]?text=Hola%2C%20quiero%20pedir%20cita%20para%20reparar%20mi%20coche%20hoy';
const MAPS_EMBED = 'https://www.google.com/maps/embed?pb=[MAPS_EMBED_ID]';
const MAPS_URL = '[MAPS_URL]';

const horario = [
  { day: 'Lunes – Viernes', hours: '08:00 – 19:00' },
  { day: 'Sábado', hours: '09:00 – 14:00' },
  { day: 'Domingo', hours: 'Cerrado' },
];

export function CTAFinalElite() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = el.querySelectorAll<HTMLElement>('.reveal');
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) (e.target as HTMLElement).classList.add('is-visible'); }),
      { threshold: 0.1 }
    );
    items.forEach(i => obs.observe(i));
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="contacto"
      ref={ref}
      aria-label="Reserva tu cita"
      style={{ backgroundColor: 'var(--c-bg)', borderTop: '1px solid var(--c-border)' }}
    >
      {/* Orange CTA block */}
      <div
        style={{
          backgroundColor: 'var(--c-accent)',
          padding: 'clamp(3rem, 7vw, 6rem) clamp(1.25rem, 5vw, 6rem)',
          textAlign: 'center',
        }}
      >
        <div className="reveal" style={{ maxWidth: 640, margin: '0 auto' }}>
          <p
            style={{
              fontFamily: "'Sora', sans-serif",
              fontSize: 'var(--fs-xs)',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'rgba(0,0,0,0.55)',
              marginBottom: '1rem',
            }}
          >
            ¿Listo para arreglarlo?
          </p>
          <h2
            style={{
              fontSize: 'clamp(2.25rem, 5vw, 4rem)',
              fontFamily: "'Sora', sans-serif",
              fontWeight: 800,
              letterSpacing: '-0.045em',
              color: '#000',
              lineHeight: 1.05,
              marginBottom: '1.5rem',
            }}
          >
            Tu coche te espera.<br />
            Nosotros también.
          </h2>
          <p
            style={{
              fontSize: 'var(--fs-body)',
              color: 'rgba(0,0,0,0.65)',
              lineHeight: 1.6,
              marginBottom: '2.5rem',
              maxWidth: '40ch',
              margin: '0 auto 2.5rem',
            }}
          >
            Sin esperas, sin excusas. Contacta ahora y te damos cita en menos de 5 minutos.
          </p>
          <a
            id="cta-final"
            href={WA_HREF}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Reparar mi coche hoy vía WhatsApp"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.625rem',
              padding: '1.1rem 2.5rem',
              backgroundColor: '#000',
              color: '#fff',
              fontFamily: "'Sora', sans-serif",
              fontWeight: 700,
              fontSize: '1.0625rem',
              letterSpacing: '-0.01em',
              borderRadius: '0.625rem',
              textDecoration: 'none',
              transition: 'transform 300ms, box-shadow 300ms',
              boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
              (e.currentTarget as HTMLElement).style.boxShadow = '0 16px 40px rgba(0,0,0,0.35)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
              (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 32px rgba(0,0,0,0.25)';
            }}
          >
            Reparar mi coche hoy
            <ArrowRight size={18} strokeWidth={2.5} />
          </a>
        </div>
      </div>

      {/* Info + Map block */}
      <div
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          padding: 'clamp(3rem, 6vw, 5rem) clamp(1.25rem, 5vw, 6rem)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))',
          gap: '3rem',
          alignItems: 'start',
        }}
      >
        {/* Info */}
        <div className="reveal">
          <div className="section-tag" style={{ marginBottom: '1.5rem' }}>
            <MapPin size={12} /> Encuéntranos
          </div>
          <h3
            style={{
              fontSize: 'var(--fs-h3)',
              color: 'var(--c-white)',
              marginBottom: '0.5rem',
              letterSpacing: '-0.03em',
            }}
          >
            [TALLER]
          </h3>
          <p style={{ fontSize: 'var(--fs-body)', color: 'var(--c-muted)', marginBottom: '0.25rem' }}>
            [DIRECCION]
          </p>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: 'var(--fs-sm)', color: 'var(--c-accent)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
          >
            Ver en Google Maps →
          </a>

          <div style={{ marginTop: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <Clock size={16} style={{ color: 'var(--c-accent)' }} />
              <span
                style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: '0.9rem', color: 'var(--c-white)' }}
              >
                Horario
              </span>
            </div>
            <dl style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {horario.map(h => (
                <div key={h.day} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--c-border)', paddingBottom: '0.5rem' }}>
                  <dt style={{ fontSize: 'var(--fs-sm)', color: 'var(--c-muted)' }}>{h.day}</dt>
                  <dd
                    style={{
                      fontSize: 'var(--fs-sm)',
                      fontWeight: 600,
                      color: h.hours === 'Cerrado' ? 'var(--c-muted)' : 'var(--c-text)',
                    }}
                  >
                    {h.hours}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Map embed */}
        <div
          className="reveal"
          style={{ borderRadius: '1rem', overflow: 'hidden', border: '1px solid var(--c-border)', aspectRatio: '4/3', backgroundColor: 'var(--c-surface)' }}
        >
          <iframe
            src={MAPS_EMBED}
            width="100%"
            height="100%"
            style={{ border: 0, display: 'block', filter: 'invert(90%) hue-rotate(180deg)' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Mapa de ubicación del taller"
          />
        </div>
      </div>
    </section>
  );
}
