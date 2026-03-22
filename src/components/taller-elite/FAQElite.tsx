import { useEffect, useRef, useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    id: 'faq-1',
    q: '¿Cuánto tiempo tarda una revisión o diagnóstico?',
    a: 'El diagnóstico electrónico tarda entre 20 y 30 minutos. Una revisión completa del vehículo (frenos, aceite, suspensión, luces) se hace en el mismo día si traes el coche por la mañana. Te avisamos en cuanto esté listo.',
  },
  {
    id: 'faq-2',
    q: '¿Hacéis presupuesto sin compromiso?',
    a: 'Sí, siempre. El diagnóstico y el presupuesto son gratuitos y sin ningún tipo de compromiso. No empezamos ningún trabajo hasta que nos das el visto bueno por escrito.',
  },
  {
    id: 'faq-3',
    q: '¿Qué marcas de coche reparáis?',
    a: 'Reparamos cualquier marca: Seat, Volkswagen, Renault, Peugeot, Ford, Opel, BMW, Mercedes, Toyota, Kia, Hyundai y más. Nuestro equipo de diagnóstico es compatible con todos los vehículos del mercado europeo.',
  },
  {
    id: 'faq-4',
    q: '¿Tenéis garantía en las reparaciones?',
    a: 'Sí. Ofrecemos garantía por escrito en todas las reparaciones: 6 meses en piezas y mano de obra. Si algo falla por nuestra parte, lo solucionamos sin coste adicional.',
  },
  {
    id: 'faq-5',
    q: '¿Puedo pagar a plazos o con tarjeta?',
    a: 'Aceptamos efectivo, tarjeta de crédito/débito y Bizum. Para reparaciones de mayor importe, consultanos sobre opciones de financiación sin intereses.',
  },
];

// Inject FAQPage schema dynamically
function FAQSchema() {
  const schemaObj = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaObj) }}
    />
  );
}

export function FAQElite() {
  const [open, setOpen] = useState<string | null>(null);
  const ref = useRef<HTMLElement>(null);

  const toggle = (id: string) => setOpen(prev => prev === id ? null : id);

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
      id="preguntas-frecuentes"
      ref={ref}
      aria-label="Preguntas frecuentes"
      style={{ backgroundColor: 'var(--c-surface)', borderTop: '1px solid var(--c-border)' }}
    >
      <FAQSchema />
      <div className="section-wrap">
        {/* Header */}
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}>
          <div className="section-tag" style={{ marginBottom: '1.25rem' }}>
            ? Preguntas frecuentes
          </div>
          <h2 style={{ fontSize: 'var(--fs-h2)', color: 'var(--c-white)' }}>
            Todo lo que necesitas saber<br />
            <span style={{ color: 'var(--c-accent)' }}>antes de venir</span>
          </h2>
        </div>

        {/* Accordion */}
        <dl
          className="reveal"
          style={{ maxWidth: 760, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
        >
          {faqs.map((faq) => {
            const isOpen = open === faq.id;
            return (
              <div
                key={faq.id}
                style={{
                  background: 'var(--c-surface-2)',
                  border: `1px solid ${isOpen ? 'var(--c-accent)' : 'var(--c-border)'}`,
                  borderRadius: '0.875rem',
                  overflow: 'hidden',
                  transition: 'border-color 300ms',
                }}
              >
                <dt>
                  <button
                    id={faq.id}
                    aria-expanded={isOpen}
                    aria-controls={`${faq.id}-answer`}
                    onClick={() => toggle(faq.id)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      padding: '1.25rem 1.5rem',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                      color: 'var(--c-white)',
                      fontFamily: "'Sora', sans-serif",
                      fontWeight: 600,
                      fontSize: 'clamp(0.9rem, 1.5vw, 1.0625rem)',
                      letterSpacing: '-0.01em',
                      lineHeight: 1.4,
                    }}
                  >
                    <span itemProp="name">{faq.q}</span>
                    <span
                      style={{
                        flexShrink: 0,
                        width: 28,
                        height: 28,
                        borderRadius: '50%',
                        backgroundColor: isOpen ? 'var(--c-accent)' : 'var(--c-border)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'background-color 300ms',
                        color: isOpen ? '#000' : 'var(--c-muted)',
                      }}
                      aria-hidden="true"
                    >
                      {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                    </span>
                  </button>
                </dt>
                <dd
                  id={`${faq.id}-answer`}
                  role="region"
                  aria-labelledby={faq.id}
                  className={`faq-answer${isOpen ? ' open' : ''}`}
                >
                  <p
                    itemProp="text"
                    style={{
                      padding: '0 1.5rem 1.25rem',
                      fontSize: 'var(--fs-sm)',
                      color: 'var(--c-muted)',
                      lineHeight: 1.7,
                    }}
                  >
                    {faq.a}
                  </p>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
