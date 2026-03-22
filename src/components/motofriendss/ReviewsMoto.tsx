import { useEffect, useRef } from 'react';

const reviews = [
  { name: 'David M.', rating: 5, date: 'hace 1 semana', text: '¡Increíble servicio! Llevé mi Yamaha MT-07 con un problema en el embrague y lo tuvieron listo en el mismo día. El presupuesto fue exacto, sin sorpresas. Repetiré sin duda.' },
  { name: 'Sara L.', rating: 5, date: 'hace 3 semanas', text: 'Los mejores de Madrid. Muy profesionales, rápidos y con un precio justo. Me explicaron todo lo que iban a hacer antes de empezar. Mi Honda CBR sale como nueva.' },
  { name: 'Marcos T.', rating: 5, date: 'hace 1 mes', text: 'Llevo 3 años llevando mis motos aquí. Nunca me han fallado. Trabajan con todas las marcas y siempre tienen los repuestos. Atención de primera. 100% recomendado.' },
];

function Stars({ n }: { n: number }) {
  return (
    <div style={{ display: 'flex', gap: 2 }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width={16} height={16} viewBox="0 0 24 24" fill={i < n ? '#C8102E' : '#ddd'}>
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      ))}
    </div>
  );
}

export function ReviewsMoto() {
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
    <section id="opiniones" ref={ref} style={{ backgroundColor: 'var(--grey-light)', padding: 'clamp(4rem, 7vw, 6rem) 0' }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 5vw, 3.5rem)' }}>
          <p style={{ fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--red)', marginBottom: '0.75rem' }}>
            Opiniones
          </p>
          <h2 className="section-title">Lo que dicen nuestros clientes</h2>
          <p style={{ marginTop: '0.75rem', fontSize: '1.5rem', fontWeight: 900, color: 'var(--red)' }}>
            4.9 ★ · +98 reseñas en Google
          </p>
        </div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1.5rem' }}>
          {reviews.map((r, i) => (
            <article
              key={r.name}
              className="reveal"
              itemScope itemType="https://schema.org/Review"
              style={{
                backgroundColor: 'white',
                padding: '1.75rem',
                borderTop: '4px solid var(--red)',
                transitionDelay: `${i * 100}ms`,
              }}
            >
              <Stars n={r.rating} />
              <p itemProp="reviewBody" style={{ fontSize: '0.875rem', color: '#444', lineHeight: 1.7, margin: '1rem 0' }}>
                "{r.text}"
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <p itemProp="author" style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--black)' }}>
                  {r.name}
                </p>
                <p style={{ fontSize: '0.75rem', color: '#999' }}>{r.date}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
