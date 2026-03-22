import { useEffect, useRef } from 'react';
import { FileCheck, Tag, Award, Car } from 'lucide-react';

const pillars = [
  { icon: FileCheck, title: 'Garantía por escrito', desc: 'Cada reparación viene respaldada por un documento firmado. Tu tranquilidad, en papel.' },
  { icon: Tag, title: 'Presupuesto sin coste', desc: 'Te decimos exactamente qué necesita tu coche y cuánto cuesta. Sin sorpresas al recogerlo.' },
  { icon: Award, title: 'Mecánicos certificados', desc: 'Formación continua en las últimas tecnologías de diagnóstico y reparación de todas las marcas.' },
  { icon: Car, title: 'Recogida a domicilio', desc: 'Recogemos tu coche donde estés y te lo devolvemos a la puerta. Sin complicaciones.' },
];

export function WhyUsElite() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = el.querySelectorAll<HTMLElement>('.reveal, .reveal-stagger');
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) (e.target as HTMLElement).classList.add('is-visible'); }),
      { threshold: 0.1 }
    );
    items.forEach(i => obs.observe(i));
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="nosotros"
      ref={ref}
      aria-label="Por qué elegirnos"
      style={{ backgroundColor: 'var(--c-surface)', borderTop: '1px solid var(--c-border)' }}
    >
      <div
        className="section-wrap"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))',
          gap: 'clamp(3rem, 6vw, 5rem)',
          alignItems: 'center',
        }}
      >
        {/* Image column */}
        <div className="reveal" style={{ position: 'relative', borderRadius: '1.25rem', overflow: 'hidden' }}>
          <img
            src={`${import.meta.env.BASE_URL}taller_mechanic.png`}
            alt="Mecánico profesional del taller con uniforme de trabajo"
            loading="lazy"
            decoding="async"
            style={{ width: '100%', aspectRatio: '4/5', objectFit: 'cover', objectPosition: 'top', display: 'block', borderRadius: '1.25rem' }}
          />
          {/* Floating badge on image */}
          <div
            style={{
              position: 'absolute',
              bottom: '1.5rem',
              left: '1.5rem',
              right: '1.5rem',
              background: 'rgba(14,14,14,0.9)',
              backdropFilter: 'blur(12px)',
              border: '1px solid var(--c-border)',
              borderRadius: '0.875rem',
              padding: '1rem 1.25rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
            }}
          >
            <span style={{ fontSize: '2rem', lineHeight: 1 }}>⭐</span>
            <div>
              <p style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: '1.25rem', color: 'var(--c-white)', letterSpacing: '-0.03em', lineHeight: 1 }}>
                4.9 / 5
              </p>
              <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--c-muted)', marginTop: '0.2rem' }}>
                Basado en +127 reseñas de Google
              </p>
            </div>
          </div>
        </div>

        {/* Text column */}
        <div>
          <div className="reveal" style={{ marginBottom: 'clamp(2rem, 4vw, 3rem)' }}>
            <div className="section-tag" style={{ marginBottom: '1.25rem' }}>
              ✦ Por qué nosotros
            </div>
            <h2 style={{ fontSize: 'var(--fs-h2)', color: 'var(--c-white)', marginBottom: '1rem' }}>
              El taller que sí<br />
              <span style={{ color: 'var(--c-accent)' }}>cumple su palabra</span>
            </h2>
            <p style={{ fontSize: 'var(--fs-body)', color: 'var(--c-muted)', lineHeight: 1.6 }}>
              Llevamos más de 15 años haciendo una sola cosa: reparar coches con honestidad. Ni más, ni menos.
            </p>
          </div>

          <div
            className="reveal-stagger"
            style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
          >
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  style={{
                    display: 'flex',
                    gap: '1rem',
                    alignItems: 'flex-start',
                    padding: '1.125rem',
                    background: 'var(--c-surface-2)',
                    border: '1px solid var(--c-border)',
                    borderRadius: '0.75rem',
                    transition: 'border-color 300ms',
                  }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.borderColor = 'var(--c-accent)')}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border)')}
                >
                  <div
                    style={{
                      flexShrink: 0,
                      width: 40,
                      height: 40,
                      borderRadius: '0.5rem',
                      backgroundColor: 'rgba(255,107,0,0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon size={18} style={{ color: 'var(--c-accent)' }} />
                  </div>
                  <div>
                    <p style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: '0.9rem', color: 'var(--c-white)', marginBottom: '0.25rem' }}>
                      {p.title}
                    </p>
                    <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--c-muted)', lineHeight: 1.5 }}>
                      {p.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
