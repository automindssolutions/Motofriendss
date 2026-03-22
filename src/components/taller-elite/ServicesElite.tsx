import { useEffect, useRef } from 'react';
import { Wrench, Gauge, RotateCcw, Zap, ShieldCheck, Car } from 'lucide-react';
import { ArrowRight } from 'lucide-react';

const WA_BASE = 'https://wa.me/[TELEFONO]?text=';

const services = [
  {
    id: 'cambio-aceite',
    icon: Wrench,
    tag: 'Más solicitado',
    title: 'Cambio de Aceite y Filtros',
    headline: 'Motor protegido, coche sano',
    description:
      'Aceite de alta calidad (mineral, semisintético o sintético) según las especificaciones del fabricante. Incluimos filtro de aceite, revisión de niveles y reset del intervalo de mantenimiento.',
    ctaText: 'Pedir cita para el aceite',
    waMsg: 'Hola%2C%20quiero%20pedir%20cita%20para%20un%20cambio%20de%20aceite%20y%20filtros',
  },
  {
    id: 'frenos',
    icon: ShieldCheck,
    tag: 'Seguridad',
    title: 'Frenos y Sistema de Frenada',
    headline: 'Para cuando más importa',
    description:
      'Revisamos pastillas, discos, latiguillos y líquido de frenos. Te avisamos antes de que lleguen al límite y trabajamos con piezas de calidad equivalente a las originales, con garantía por escrito.',
    ctaText: 'Revisar mis frenos hoy',
    waMsg: 'Hola%2C%20quiero%20revisar%20los%20frenos%20de%20mi%20coche',
  },
  {
    id: 'diagnostico',
    icon: Gauge,
    tag: 'En 30 minutos',
    title: 'Diagnóstico Electrónico',
    headline: 'Sé qué falla, sin adivinar',
    description:
      'Escáner multimarca de última generación compatible con todos los vehículos. Identificamos cualquier avería: motor, ABS, airbag, climatización y más. Diagnóstico gratuito con presupuesto sin compromiso.',
    ctaText: 'Pedir diagnóstico gratis',
    waMsg: 'Hola%2C%20quiero%20pedir%20un%20diagn%C3%B3stico%20electr%C3%B3nico%20gratuito',
  },
  {
    id: 'preITV',
    icon: Car,
    tag: 'Aprueba a la primera',
    title: 'Pre-ITV y Puesta a Punto',
    headline: 'Sin sustos en la ITV',
    description:
      'Revisión completa antes de llevar el coche a la ITV. Comprobamos luces, neumáticos, suspensión, gases de escape, frenos y todo lo que el técnico va a verificar. Si hay algo a corregir, lo hacemos en el momento.',
    ctaText: 'Preparar mi ITV',
    waMsg: 'Hola%2C%20quiero%20preparar%20mi%20coche%20para%20la%20ITV',
  },
  {
    id: 'neumaticos',
    icon: RotateCcw,
    tag: 'Agarre y seguridad',
    title: 'Neumáticos y Alineación',
    headline: 'Ruedas nuevas, coche diferente',
    description:
      'Venta e instalación de neumáticos de todas las marcas y medidas. Equilibrado de ruedas, alineación de dirección (geometría) y rotación de neumáticos. Servicio rápido, habitualmente en menos de una hora.',
    ctaText: 'Ver opciones de neumáticos',
    waMsg: 'Hola%2C%20quiero%20consultar%20sobre%20neum%C3%A1ticos%20para%20mi%20coche',
  },
  {
    id: 'electricidad',
    icon: Zap,
    tag: 'Especialistas',
    title: 'Electricidad y Baterías',
    headline: 'Del cableado a la batería',
    description:
      'Reparación de averías eléctricas, sustitución de batería, alternador y motor de arranque. Revisamos el sistema eléctrico completo: sensores, centralitas, fusibles y sistema de carga. Sin componentes quemados sin detectar.',
    ctaText: 'Checar el sistema eléctrico',
    waMsg: 'Hola%2C%20tengo%20una%20avería%20eléctrica%20en%20mi%20coche',
  },
];

export function ServicesElite() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = el.querySelectorAll<HTMLElement>('.reveal, .reveal-stagger');
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) (e.target as HTMLElement).classList.add('is-visible');
        }),
      { threshold: 0.1 }
    );
    items.forEach((i) => obs.observe(i));
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="servicios"
      ref={ref}
      aria-label="Nuestros servicios"
      style={{ backgroundColor: 'var(--c-bg)' }}
    >
      <div className="section-wrap">
        {/* Header */}
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}>
          <div className="section-tag" style={{ marginBottom: '1.25rem' }}>
            ⚙ Servicios
          </div>
          <h2 style={{ fontSize: 'var(--fs-h2)', color: 'var(--c-white)', marginBottom: '1rem' }}>
            Lo que hacemos,<br />
            <span style={{ color: 'var(--c-accent)' }}>mejor que nadie</span>
          </h2>
          <p
            style={{
              fontSize: 'var(--fs-body)',
              color: 'var(--c-muted)',
              maxWidth: '48ch',
              margin: '0 auto',
              lineHeight: 1.6,
            }}
          >
            Desde el mantenimiento más rutinario hasta la avería más compleja — todo con presupuesto cerrado y garantía por escrito.
          </p>
        </div>

        {/* Cards grid — 3 cols desktop / 2 tablet / 1 mobile */}
        <div
          className="reveal"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: '1.25rem',
          }}
        >
          {services.map((svc) => {
            const Icon = svc.icon;
            return (
              <article
                key={svc.id}
                id={`servicio-${svc.id}`}
                itemScope
                itemType="https://schema.org/Service"
                className="card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Top row: icon + tag */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                  <div
                    style={{
                      width: 46,
                      height: 46,
                      borderRadius: '0.625rem',
                      backgroundColor: 'rgba(255,107,0,0.1)',
                      border: '1px solid rgba(255,107,0,0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={22} style={{ color: 'var(--c-accent)' }} />
                  </div>
                  <span
                    style={{
                      background: 'rgba(255,107,0,0.1)',
                      border: '1px solid rgba(255,107,0,0.2)',
                      color: 'var(--c-accent)',
                      fontSize: '0.65rem',
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      padding: '0.2rem 0.6rem',
                      borderRadius: 9999,
                      fontFamily: "'Sora', sans-serif",
                      alignSelf: 'center',
                    }}
                  >
                    {svc.tag}
                  </span>
                </div>

                {/* Content */}
                <div style={{ flex: 1 }}>
                  <p
                    style={{
                      fontSize: '0.65rem',
                      fontWeight: 700,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'var(--c-muted)',
                      marginBottom: '0.3rem',
                      fontFamily: "'Sora', sans-serif",
                    }}
                  >
                    {svc.title}
                  </p>
                  <h3
                    itemProp="name"
                    style={{
                      fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)',
                      color: 'var(--c-white)',
                      marginBottom: '0.625rem',
                      letterSpacing: '-0.03em',
                      lineHeight: 1.2,
                    }}
                  >
                    {svc.headline}
                  </h3>
                  <p
                    itemProp="description"
                    style={{ fontSize: 'var(--fs-sm)', color: 'var(--c-muted)', lineHeight: 1.65 }}
                  >
                    {svc.description}
                  </p>
                </div>

                {/* CTA */}
                <a
                  href={`${WA_BASE}${svc.waMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={svc.ctaText}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    color: 'var(--c-accent)',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    fontFamily: "'Sora', sans-serif",
                    textDecoration: 'none',
                    transition: 'gap 200ms',
                    marginTop: 'auto',
                    paddingTop: '0.5rem',
                    borderTop: '1px solid var(--c-border)',
                  }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.gap = '0.65rem')}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.gap = '0.4rem')}
                >
                  {svc.ctaText}
                  <ArrowRight size={14} strokeWidth={2.5} />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
