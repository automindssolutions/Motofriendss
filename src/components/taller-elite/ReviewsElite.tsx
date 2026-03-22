import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const reviews = [
  {
    id: 'r1',
    name: 'Carlos M.',
    rating: 5,
    date: 'hace 2 semanas',
    text: 'Llevé el coche con un problema de motor que nadie sabía diagnosticar. En 30 minutos tenía el presupuesto en mano. Al día siguiente, el coche como nuevo. Precio justo y trato excelente.',
    avatar: 'C',
  },
  {
    id: 'r2',
    name: 'Laura G.',
    rating: 5,
    date: 'hace 1 mes',
    text: 'Servicios de 10. Vinieron a recoger el coche a mi oficina y me lo devolvieron al terminar. Me avisaron en cada paso. Sin sorpresas en la factura. Repetiré sin dudarlo.',
    avatar: 'L',
  },
  {
    id: 'r3',
    name: 'Javier R.',
    rating: 5,
    date: 'hace 3 semanas',
    text: 'Fui con el freno de mano roto el viernes por la tarde. Lo tuvieron listo el mismo día. Garantía por escrito, factura detallada y precio razonable. El mejor taller de la zona.',
    avatar: 'J',
  },
  {
    id: 'r4',
    name: 'Ana P.',
    rating: 5,
    date: 'hace 2 meses',
    text: 'Llevo 3 años yendo aquí para todo: ITV, aceite, revisiones. Nunca me han fallado. Te explican todo con claridad y no te intentan vender lo que no necesitas. Honestidad ante todo.',
    avatar: 'A',
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="stars" aria-label={`${rating} estrellas de 5`}>
      {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}
    </span>
  );
}

export function ReviewsElite() {
  const ref = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);
  const total = reviews.length;

  const prev = () => setCurrent(c => (c - 1 + total) % total);
  const next = () => setCurrent(c => (c + 1) % total);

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
      id="resenas"
      ref={ref}
      aria-label="Reseñas de clientes"
      style={{ backgroundColor: 'var(--c-bg)', borderTop: '1px solid var(--c-border)' }}
    >
      <div className="section-wrap">
        {/* Header */}
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}>
          <div className="section-tag" style={{ marginBottom: '1.25rem' }}>
            ★ Reseñas verificadas
          </div>
          <h2 style={{ fontSize: 'var(--fs-h2)', color: 'var(--c-white)', marginBottom: '0.75rem' }}>
            Lo que dicen nuestros clientes
          </h2>
          <p style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontFamily: "'Sora', sans-serif", fontWeight: 800, color: 'var(--c-accent)', letterSpacing: '-0.04em' }}>
            4.9 ⭐ · +127 reseñas en Google
          </p>
        </div>

        {/* Desktop grid */}
        <div
          className="reveal"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '1.25rem',
          }}
        >
          {reviews.map((r) => (
            <article
              key={r.id}
              itemScope
              itemType="https://schema.org/Review"
              className="card"
              style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
            >
              {/* Top row */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div
                  aria-hidden="true"
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    backgroundColor: 'var(--c-surface-2)',
                    border: '2px solid var(--c-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: "'Sora', sans-serif",
                    fontWeight: 700,
                    fontSize: '1rem',
                    color: 'var(--c-accent)',
                    flexShrink: 0,
                  }}
                >
                  {r.avatar}
                </div>
                <div>
                  <p
                    itemProp="author"
                    style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: '0.9rem', color: 'var(--c-white)', lineHeight: 1.2 }}
                  >
                    {r.name}
                  </p>
                  <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--c-muted)' }}>{r.date}</p>
                </div>
                <div style={{ marginLeft: 'auto' }}>
                  <img
                    src="https://www.google.com/images/branding/googleg/1x/googleg_standard_color_128dp.png"
                    alt="Google"
                    loading="lazy"
                    width={18}
                    height={18}
                    style={{ opacity: 0.5 }}
                  />
                </div>
              </div>
              <StarRating rating={r.rating} />
              <p
                itemProp="reviewBody"
                style={{ fontSize: 'var(--fs-sm)', color: 'var(--c-muted)', lineHeight: 1.6, flex: 1 }}
              >
                "{r.text}"
              </p>
            </article>
          ))}
        </div>

        {/* Mobile carousel controls */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '1rem',
            marginTop: '2rem',
          }}
        >
          <button
            onClick={prev}
            aria-label="Reseña anterior"
            style={{
              width: 40, height: 40, borderRadius: '50%',
              backgroundColor: 'var(--c-surface)',
              border: '1px solid var(--c-border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: 'var(--c-muted)',
              transition: 'border-color 300ms, color 300ms',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-accent)'; (e.currentTarget as HTMLElement).style.color = 'var(--c-accent)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border)'; (e.currentTarget as HTMLElement).style.color = 'var(--c-muted)'; }}
          >
            <ChevronLeft size={18} />
          </button>
          <span style={{ fontSize: 'var(--fs-sm)', color: 'var(--c-muted)' }}>
            {current + 1} / {total}
          </span>
          <button
            onClick={next}
            aria-label="Siguiente reseña"
            style={{
              width: 40, height: 40, borderRadius: '50%',
              backgroundColor: 'var(--c-surface)',
              border: '1px solid var(--c-border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: 'var(--c-muted)',
              transition: 'border-color 300ms, color 300ms',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-accent)'; (e.currentTarget as HTMLElement).style.color = 'var(--c-accent)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border)'; (e.currentTarget as HTMLElement).style.color = 'var(--c-muted)'; }}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
