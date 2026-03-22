import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 15, suffix: '+', label: 'Años de experiencia' },
  { value: 3200, suffix: '+', label: 'Vehículos reparados' },
  { value: 4.9, suffix: '/5', label: 'Valoración en Google', decimal: true },
];

function useCountUp(target: number, duration = 1500, decimal = false) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started) return;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      setCount(decimal ? Math.round(current * 10) / 10 : Math.floor(current));
      if (current >= target) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [started, target, duration, decimal]);

  return { count, setStarted };
}

function StatItem({ value, suffix, label, decimal }: typeof stats[0]) {
  const ref = useRef<HTMLDivElement>(null);
  const { count, setStarted } = useCountUp(value, 1400, decimal);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setStarted(true); obs.disconnect(); } },
      { threshold: 0.6 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [setStarted]);

  return (
    <div
      ref={ref}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.25rem',
        flex: 1,
        minWidth: 120,
      }}
    >
      <span
        className="font-num"
        style={{
          fontFamily: "'Sora', sans-serif",
          fontWeight: 800,
          fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
          letterSpacing: '-0.04em',
          color: 'var(--c-white)',
          lineHeight: 1,
        }}
      >
        {count}{suffix}
      </span>
      <span
        style={{
          fontSize: 'var(--fs-sm)',
          color: 'var(--c-muted)',
          textAlign: 'center',
          fontWeight: 500,
        }}
      >
        {label}
      </span>
    </div>
  );
}

export function TrustBarElite() {
  return (
    <section
      id="confianza"
      aria-label="Métricas de confianza"
      style={{ backgroundColor: 'var(--c-surface)', borderTop: '1px solid var(--c-border)', borderBottom: '1px solid var(--c-border)' }}
    >
      <div
        className="section-wrap"
        style={{
          paddingTop: 'clamp(2.5rem, 4vw, 3.5rem)',
          paddingBottom: 'clamp(2.5rem, 4vw, 3.5rem)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: 'clamp(2rem, 6vw, 5rem)',
        }}
      >
        {stats.map((s) => (
          <StatItem key={s.label} {...s} />
        ))}
      </div>
    </section>
  );
}
