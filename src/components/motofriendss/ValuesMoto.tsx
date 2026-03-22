import { useEffect, useRef } from 'react';
import { Clock, Tag, ShieldCheck } from 'lucide-react';

const values = [
  {
    icon: Clock,
    title: 'Siempre Disponibles',
    desc: 'Atendemos tu moto de lunes a viernes y sábados por la mañana. Servicio urgente para que no te quedes sin tu moto.',
  },
  {
    icon: Tag,
    title: 'Precios Sin Sorpresas',
    desc: 'Presupuesto gratuito y detallado antes de empezar. El precio acordado es el precio final. Sin letras pequeñas.',
  },
  {
    icon: ShieldCheck,
    title: 'Mecánicos Certificados',
    desc: 'Especialistas en todas las marcas: Honda, Yamaha, Kawasaki, Suzuki, BMW, KTM, Ducati y más.',
  },
];

export function ValuesMoto() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = el.querySelectorAll<HTMLElement>('.reveal');
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) (e.target as HTMLElement).classList.add('visible'); }),
      { threshold: 0.1 }
    );
    items.forEach(i => obs.observe(i));
    return () => obs.disconnect();
  }, []);

  return (
    <section style={{ backgroundColor: 'white', padding: 'clamp(4rem, 7vw, 6rem) 0' }} ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}>
          <p style={{ fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--red)', marginBottom: '0.75rem' }}>
            Por qué elegirnos
          </p>
          <h2 className="section-title" style={{ maxWidth: '22ch', margin: '0 auto' }}>
            Te ofrecemos el mejor<br />
            <span style={{ color: 'var(--red)' }}>servicio para tu moto</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '2.5rem' }}>
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <div
                key={v.title}
                className="reveal"
                style={{
                  textAlign: 'center',
                  animationDelay: `${i * 150}ms`,
                  transitionDelay: `${i * 120}ms`,
                }}
              >
                {/* Icon */}
                <div style={{
                  width: 64, height: 64, borderRadius: '50%',
                  border: '2px solid var(--red)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 1.25rem',
                  color: 'var(--red)',
                }}>
                  <Icon size={26} strokeWidth={1.5} />
                </div>
                <h3 style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 800,
                  fontSize: '0.9rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: 'var(--black)',
                  marginBottom: '0.75rem',
                }}>
                  {v.title}
                </h3>
                <p style={{ fontSize: '0.875rem', color: '#666', lineHeight: 1.7 }}>
                  {v.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
