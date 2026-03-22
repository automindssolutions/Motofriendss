// Red horizontal strip with 3 service categories — immediately below hero
const strips = [
  { title: 'Mecánica Integral', desc: 'Motores, transmisiones, suspensiones y todo el mantenimiento de tu moto.' },
  { title: 'Accesorios y Equipación', desc: 'Instalación de accesorios, escapes, sistemas de iluminación y más.' },
  { title: 'Reparación de Averías', desc: 'Servicio urgente para cualquier avería eléctrica o mecánica.' },
];

export function RedStripMoto() {
  return (
    <section id="servicios" style={{ backgroundColor: 'var(--red)', padding: '2.5rem 0' }}>
      <div className="max-w-6xl mx-auto px-6" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 0 }}>
        {strips.map((s, i) => (
          <div
            key={s.title}
            style={{
              padding: '1.5rem 2rem',
              borderRight: i < strips.length - 1 ? '1px solid rgba(255,255,255,0.2)' : 'none',
            }}
          >
            <h3 style={{
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 800,
              fontSize: '0.9rem',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: 'white',
              marginBottom: '0.625rem',
            }}>
              {s.title}
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.82)', lineHeight: 1.6, fontWeight: 500 }}>
              {s.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
