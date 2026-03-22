import { useEffect, useRef } from 'react';

const WA_HREF = 'https://wa.me/34673098204?text=Hola%2C%20quiero%20reservar%20una%20cita%20en%20Motofriendss';

export function HeroMoto() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const bg = el.querySelector<HTMLElement>('.hero-bg');
    if (!bg) return;
    const onScroll = () => { bg.style.transform = `translateY(${window.scrollY * 0.28}px) scale(1.08)`; };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section id="inicio" ref={ref} style={{ position: 'relative', height: '88vh', minHeight: 560, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      {/* B&W background image */}
      <div
        className="hero-bg"
        style={{
          position: 'absolute', inset: '-8%',
          backgroundImage: `url(${import.meta.env.BASE_URL}moto_hero.png)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transform: 'scale(1.08)',
          filter: 'grayscale(100%) brightness(0.6)',
          willChange: 'transform',
        }}
      />
      {/* Dark overlay */}
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.48)' }} />

      {/* Content — centered like Wix template */}
      <div className="anim-fade-up" style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 1.5rem', maxWidth: 860 }}>
        {/* Red accent bar */}
        <div style={{ width: 56, height: 4, backgroundColor: 'var(--red)', margin: '0 auto 1.75rem' }} />

        <h1 style={{
          fontFamily: 'Montserrat, sans-serif',
          fontWeight: 900,
          fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
          textTransform: 'uppercase',
          letterSpacing: '-0.03em',
          color: 'white',
          lineHeight: 1.05,
          marginBottom: '1.25rem',
        }}>
          Servicios de<br />
          <span style={{ color: 'var(--red)' }}>Reparación</span>
        </h1>

        <p className="anim-fade-up d1" style={{
          color: 'rgba(255,255,255,0.85)',
          fontSize: 'clamp(0.95rem, 1.8vw, 1.15rem)',
          fontWeight: 500,
          marginBottom: '2.5rem',
          maxWidth: '52ch',
          margin: '0 auto 2.5rem',
          lineHeight: 1.65,
        }}>
          Especialistas en motos en Tetuán, Madrid. Diagnóstico experto, reparaciones garantizadas y atención de primera.
        </p>

        <div className="anim-fade-up d2" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="#servicios" className="btn-red">Nuestros Servicios</a>
          <a href={WA_HREF} target="_blank" rel="noopener noreferrer" className="btn-outline">Reservar Cita</a>
        </div>
      </div>
    </section>
  );
}
