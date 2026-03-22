import { useEffect, useRef } from 'react';
import { ArrowRight, CheckCircle2, Phone } from 'lucide-react';

const PHONE_HREF = 'tel:[TELEFONO]';
const WA_HREF = 'https://wa.me/[TELEFONO]?text=Quiero%20reservar%20una%20cita%20para%20mi%20coche';

export function HeroElite() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const bg = hero.querySelector<HTMLElement>('.hero-bg');
    if (!bg) return;
    const onScroll = () => {
      bg.style.transform = `translateY(${window.scrollY * 0.3}px) scale(1.1)`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="inicio"
      ref={heroRef}
      aria-label="Sección principal del taller"
      style={{
        position: 'relative',
        height: '100svh',
        minHeight: 640,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Background — LCP, preloaded in <head> */}
      <div
        className="hero-bg"
        style={{
          position: 'absolute',
          inset: '-10%',
          backgroundImage: `url(${import.meta.env.BASE_URL}taller_hero_bg.png)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 40%',
          willChange: 'transform',
          transform: 'scale(1.1)',
          imageRendering: 'crisp-edges',
        }}
        role="img"
        aria-label="Coche deportivo iluminado en taller oscuro"
      />

      {/* Gradient overlay — stronger on bottom for readability */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to bottom, rgba(14,14,14,0.55) 0%, rgba(14,14,14,0.72) 50%, rgba(14,14,14,0.92) 100%)',
        }}
      />
      {/* Left vignette for extra contrast on text */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 80% 100% at 30% 50%, rgba(14,14,14,0.6) 0%, transparent 70%)',
        }}
      />

      {/* Content — centrado en mobile, izquierda en desktop */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: 1280,
          margin: '0 auto',
          padding: 'clamp(5rem, 10vw, 8rem) clamp(1.5rem, 5vw, 6rem) clamp(3rem, 6vw, 5rem)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 0,
        }}
      >
        {/* Urgency badge */}
        <div
          className="animate-fade-up"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'rgba(255,107,0,0.12)',
            border: '1px solid rgba(255,107,0,0.35)',
            borderRadius: 9999,
            padding: '0.35rem 1rem',
            marginBottom: '1.75rem',
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              backgroundColor: '#22c55e',
              display: 'block',
              boxShadow: '0 0 0 3px rgba(34,197,94,0.3)',
              flexShrink: 0,
            }}
          />
          <span
            style={{
              color: '#FF9A4A',
              fontSize: '0.7rem',
              fontFamily: "'Sora', sans-serif",
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            }}
          >
            Disponible hoy · Respuesta en menos de 5 min
          </span>
        </div>

        {/* H1 */}
        <h1
          className="animate-fade-up delay-100"
          style={{
            fontSize: 'var(--fs-hero)',
            color: 'var(--c-white)',
            marginBottom: '1.25rem',
            lineHeight: 1.0,
            letterSpacing: '-0.045em',
            maxWidth: '12ch',
          }}
        >
          Tu coche<br />
          <span style={{ color: 'var(--c-accent)' }}>reparado,</span><br />
          hoy.
        </h1>

        {/* Subtitle */}
        <p
          className="animate-fade-up delay-200"
          style={{
            fontSize: 'clamp(1rem, 1.6vw, 1.2rem)',
            color: 'rgba(240,240,240,0.78)',
            maxWidth: '42ch',
            lineHeight: 1.65,
            marginBottom: '2.25rem',
          }}
        >
          Diagnóstico en 30 min, presupuesto sin coste y garantía por escrito en cada reparación.
        </p>

        {/* CTA Group */}
        <div
          className="animate-fade-up delay-300"
          style={{ display: 'flex', flexWrap: 'wrap', gap: '0.875rem', alignItems: 'center', marginBottom: '2.5rem' }}
        >
          <a
            id="hero-cta-primary"
            href={WA_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta"
            style={{ fontSize: '1rem', padding: '0.9rem 2rem' }}
            aria-label="Reservar cita vía WhatsApp"
          >
            Reservar mi cita ahora
            <ArrowRight size={17} strokeWidth={2.5} />
          </a>
          <a
            id="hero-cta-secondary"
            href={PHONE_HREF}
            className="btn-ghost"
            style={{ fontSize: '1rem', padding: '0.9rem 1.75rem' }}
            aria-label="Llamar directamente al taller"
          >
            <Phone size={15} strokeWidth={2} />
            Llamar al taller
          </a>
        </div>

        {/* Trust signals */}
        <div
          className="animate-fade-up delay-400"
          style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem' }}
        >
          {['Presupuesto gratuito', 'Garantía por escrito', '⭐ 4.9 en Google'].map((label) => (
            <div
              key={label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                color: 'rgba(240,240,240,0.65)',
                fontSize: '0.8rem',
              }}
            >
              <CheckCircle2 size={13} style={{ color: 'var(--c-accent)', flexShrink: 0 }} />
              {label}
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="animate-fade-in delay-500"
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.4rem',
          color: 'rgba(255,255,255,0.35)',
          fontSize: '0.65rem',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          fontFamily: "'Sora', sans-serif",
        }}
      >
        <span>Scroll</span>
        <div
          style={{
            width: 1,
            height: 36,
            background: 'linear-gradient(to bottom, rgba(255,107,0,0.7), transparent)',
          }}
        />
      </div>
    </section>
  );
}
