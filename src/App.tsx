import { useEffect } from 'react';
import Lenis from 'lenis';
import { NavbarMoto } from './components/motofriendss/NavbarMoto';
import { HeroMoto } from './components/motofriendss/HeroMoto';
import { RedStripMoto } from './components/motofriendss/RedStripMoto';
import { AboutMoto } from './components/motofriendss/AboutMoto';
import { ValuesMoto } from './components/motofriendss/ValuesMoto';
import { ReviewsMoto } from './components/motofriendss/ReviewsMoto';
import { ContactBarMoto } from './components/motofriendss/ContactBarMoto';
import { FooterMoto } from './components/motofriendss/FooterMoto';
import { WhatsAppMoto } from './components/motofriendss/WhatsAppMoto';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });
    function raf(time: number) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900 w-full overflow-x-hidden" style={{ fontFamily: 'Montserrat, sans-serif' }}>
      <NavbarMoto />
      <main>
        <HeroMoto />
        <RedStripMoto />
        <AboutMoto />
        <ValuesMoto />
        <ReviewsMoto />
        <ContactBarMoto />
      </main>
      <FooterMoto />
      <WhatsAppMoto />
    </div>
  );
}

export default App;
