import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Story from "./components/Story";
import EventSection from "./components/EventSection";
import Gallery from "./components/Gallery";
import RSVP from "./components/RSVP";
import PracticalInfo from "./components/PracticalInfo";
import LocationSection from "./components/LocationSection";
import Footer from "./components/Footer";
import { WEDDING } from "./data";

/**
 * Marquesina dorada — cinta decorativa con los nombres y la fecha,
 * en movimiento continuo (se detiene con prefers-reduced-motion).
 */
function MarqueeBand() {
  const phrase = `${WEDDING.partnerA} & ${WEDDING.partnerB} · 12 . 09 . 2026 · Valle de Guadalupe · `;
  const row = Array.from({ length: 6 }, () => phrase).join("");
  return (
    <div className="relative z-20 overflow-hidden border-y border-gold-dark/40 bg-gold py-3 text-cocoa" aria-hidden="true">
      <div className="marquee-track">
        <span className="whitespace-nowrap font-display text-sm font-semibold italic tracking-[0.18em] uppercase">{row}</span>
        <span className="whitespace-nowrap font-display text-sm font-semibold italic tracking-[0.18em] uppercase">{row}</span>
      </div>
    </div>
  );
}

/**
 * App — Single Page de la boda: hero con countdown, historia,
 * evento, galería con lightbox, RSVP persistente, info práctica,
 * ubicación con Google Maps y pie con mensaje personalizado.
 */
export default function App() {
  return (
    <div className="min-h-screen bg-paper font-body text-ink">
      {/* Enlace de salto para navegación por teclado */}
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-gold focus:px-5 focus:py-3 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.2em] focus:text-cocoa"
      >
        Saltar al contenido
      </a>

      {/* Textura de papel sobre toda la página */}
      <div className="noise-overlay" aria-hidden="true" />

      <Nav />

      <main id="contenido">
        <Hero />
        <MarqueeBand />
        <Story />
        <EventSection />
        <Gallery />
        <RSVP />
        <PracticalInfo />
        <LocationSection />
      </main>

      <Footer />
    </div>
  );
}
