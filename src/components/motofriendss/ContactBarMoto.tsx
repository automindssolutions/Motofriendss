import { Phone, MessageCircle, Clock } from 'lucide-react';

export function ContactBarMoto() {
  return (
    <section id="contacto" style={{ backgroundColor: 'var(--red)', padding: 'clamp(2rem, 5vw, 3rem) 1.5rem' }}>
      <div
        className="max-w-5xl mx-auto"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
          gap: 'clamp(1.5rem, 3vw, 0px)',
          alignItems: 'center',
        }}
      >
        {/* TELÉFONO */}
        <a
          href="tel:673098204"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'white',
            textDecoration: 'none',
            textAlign: 'center',
            padding: '1rem 1.5rem',
          }}
        >
          <Phone size={30} strokeWidth={1.5} />
          <p style={{ fontSize: '0.68rem', fontWeight: 800, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.8, margin: 0 }}>
            Llámanos
          </p>
          <p style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.3rem)', fontWeight: 900, margin: 0, letterSpacing: '-0.01em' }}>673 098 204</p>
        </a>

        {/* WHATSAPP */}
        <a
          href="https://wa.me/34673098204?text=Hola%2C%20quiero%20reservar%20cita%20en%20Motofriendss"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'white',
            textDecoration: 'none',
            textAlign: 'center',
            padding: '1rem 1.5rem',
          }}
        >
          <MessageCircle size={30} strokeWidth={1.5} />
          <p style={{ fontSize: '0.68rem', fontWeight: 800, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.8, margin: 0 }}>
            Reserva tu cita
          </p>
          <p style={{ fontSize: 'clamp(1rem, 2vw, 1.1rem)', fontWeight: 900, margin: 0 }}>WhatsApp</p>
        </a>

        {/* HORARIO */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'white',
            textAlign: 'center',
            padding: '1rem 1.5rem',
          }}
        >
          <Clock size={30} strokeWidth={1.5} />
          <p style={{ fontSize: '0.68rem', fontWeight: 800, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.8, margin: 0 }}>
            Horario
          </p>
          <p style={{ fontSize: '0.95rem', fontWeight: 700, margin: 0 }}>Lun–Vie: 9:00–19:00</p>
          <p style={{ fontSize: '0.88rem', fontWeight: 600, opacity: 0.85, margin: 0 }}>Sáb: 9:00–14:00</p>
        </div>
      </div>
    </section>
  );
}
