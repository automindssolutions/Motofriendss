import { useEffect, useRef } from 'react';

const WA_HREF = 'https://wa.me/34673098204?text=Hola%2C%20quiero%20reservar%20una%20visita%20en%20Motofriendss';

export function AboutMoto() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = el.querySelectorAll<HTMLElement>('.reveal');
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) (e.target as HTMLElement).classList.add('visible'); }),
      { threshold: 0.15 }
    );
    items.forEach(i => obs.observe(i));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="nosotros" ref={ref} style={{ backgroundColor: 'var(--grey-light)', padding: 'clamp(4rem, 7vw, 6rem) 0' }}>
      <div className="max-w-6xl mx-auto px-6" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))', gap: '4rem', alignItems: 'center' }}>

        {/* Text side */}
        <div className="reveal">
          <p style={{ fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--red)', marginBottom: '1rem' }}>
            Nuestro Taller
          </p>
          <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
            Ven a<br />visitarnos
          </h2>
          <p style={{ fontSize: '0.95rem', color: 'var(--red)', lineHeight: 1.75, marginBottom: '1.25rem', fontWeight: 500 }}>
            Somos Motofriendss, tu taller de motos de confianza en el barrio de Tetuán, Madrid. Llevan más de 15 años cuidando de motocicletas de todas las marcas y cilindradas.
          </p>
          <p style={{ fontSize: '0.9rem', color: '#555', lineHeight: 1.75, marginBottom: '2rem' }}>
            Desde el mantenimiento preventivo más básico hasta la reparación de averías complejas, nuestro equipo de mecánicos certificados trabaja con precisión, transparencia y pasión por las dos ruedas. Presupuesto siempre gratuito y sin compromiso.
          </p>
          <a href={WA_HREF} target="_blank" rel="noopener noreferrer" className="btn-red">
            Reserva tu Visita
          </a>
        </div>

        {/* Image side */}
        <div className="reveal" style={{ position: 'relative' }}>
          <img
            src={`${import.meta.env.BASE_URL}moto_about.png`}
            alt="Interior del taller Motofriendss en Madrid"
            loading="lazy"
            decoding="async"
            style={{
              width: '100%',
              aspectRatio: '4/3',
              objectFit: 'cover',
              display: 'block',
              filter: 'grayscale(100%)',
            }}
          />
          {/* Red border accent */}
          <div style={{
            position: 'absolute',
            bottom: '-12px',
            right: '-12px',
            width: '60%',
            height: '60%',
            border: '4px solid var(--red)',
            zIndex: -1,
          }} />
        </div>
      </div>
    </section>
  );
}
