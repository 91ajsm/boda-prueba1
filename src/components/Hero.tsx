import { useEffect, useRef } from "react";
import { IMAGES, WEDDING } from "../data";
import { useCountdown, usePrefersReducedMotion } from "../hooks";
import { CornerFrame, PetalShape } from "./Icons";

/* Configuración de los pétalos que caen en el hero. */
const PETALS = [
  { left: "6%", size: 18, delay: 0, duration: 14, color: "text-gold/70" },
  { left: "18%", size: 12, delay: 3.2, duration: 17, color: "text-cream/60" },
  { left: "31%", size: 22, delay: 6.5, duration: 13, color: "text-gold/50" },
  { left: "55%", size: 14, delay: 1.8, duration: 16, color: "text-cream/50" },
  { left: "70%", size: 20, delay: 8.4, duration: 12.5, color: "text-gold/60" },
  { left: "84%", size: 13, delay: 4.6, duration: 18, color: "text-cream/70" },
  { left: "93%", size: 17, delay: 10, duration: 14.5, color: "text-gold/50" },
];

/** Unidad del countdown: cada dígito "voltea" al cambiar (animación flip). */
function FlipUnit({ value, label }: { value: number; label: string }) {
  const str = String(value).padStart(2, "0");
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flip-wrap flex gap-1">
        {str.split("").map((ch, i) => (
          <span
            key={`${i}-${ch}`}
            className="flip-card h-12 w-9 rounded-[4px] border border-cream/25 bg-cocoa/45 font-display text-2xl font-semibold text-cream shadow-[inset_0_1px_0_rgba(254,254,254,0.15)] sm:h-16 sm:w-12 sm:text-4xl"
          >
            {ch}
          </span>
        ))}
      </div>
      <span className="text-[0.62rem] font-medium uppercase tracking-[0.3em] text-cream/80 sm:text-xs">{label}</span>
    </div>
  );
}

function Colon() {
  return (
    <span className="colon-pulse hidden pb-7 font-display text-3xl text-gold sm:block" aria-hidden="true">
      :
    </span>
  );
}

/**
 * Hero — apertura a pantalla completa: fotografía con parallax sutil,
 * pétalos cayendo, monograma, nombres, fecha y countdown con flip.
 */
export default function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { days, hours, minutes, seconds, done } = useCountdown(WEDDING.dateISO);

  /* Parallax sutil: la imagen se desplaza más lento que el scroll. */
  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (bgRef.current) {
          bgRef.current.style.transform = `translate3d(0, ${window.scrollY * 0.28}px, 0)`;
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <section id="inicio" aria-label="Presentación de la boda" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-cocoa">
      {/* Imagen de fondo con parallax + respiración Ken Burns */}
      <div ref={bgRef} className="absolute inset-[-6%] will-change-transform">
        <img
          src={IMAGES.hero}
          alt="Silueta de Valentina y Alejandro bajo un arco floral al atardecer"
          className={`h-full w-full object-cover ${reduced ? "" : "kenburns"}`}
          loading="eager"
          fetchPriority="high"
        />
      </div>

      {/* Veladuras para legibilidad del texto */}
      <div className="absolute inset-0 bg-gradient-to-b from-cocoa/70 via-cocoa/25 to-cocoa/75" aria-hidden="true" />
      <div className="absolute inset-0" aria-hidden="true" style={{ boxShadow: "inset 0 0 180px rgba(35,27,16,0.8)" }} />

      {/* Pétalos cayendo (decorativo) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {PETALS.map((p, i) => (
          <span
            key={i}
            className={`petal ${p.color}`}
            style={{ left: p.left, width: p.size, animationDelay: `${p.delay}s`, animationDuration: `${p.duration}s` }}
          >
            <PetalShape className="h-auto w-full opacity-90" />
          </span>
        ))}
      </div>

      {/* Marco ornamental */}
      <div className="pointer-events-none absolute inset-4 sm:inset-6" aria-hidden="true">
        <CornerFrame className="!w-10 !h-10 border-cream/60" />
      </div>

      {/* Contenido */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6 pb-24 pt-28 text-center text-cream">
        {/* Sello monograma */}
        <div className="float-soft mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-gold/70 shadow-[0_0_0_6px_rgba(212,175,55,0.12)]">
          <span className="font-script text-3xl text-gold">V·A</span>
        </div>

        <p className="font-script text-5xl text-gold sm:text-6xl">Nos casamos</p>

        <h1 className="mt-4 font-display font-bold leading-[1.02]">
          <span className="block text-5xl tracking-wide sm:text-7xl lg:text-8xl">{WEDDING.partnerA}</span>
          <span className="my-1 block font-script text-4xl font-normal text-gold sm:my-0 sm:text-5xl">&amp;</span>
          <span className="block text-5xl tracking-wide sm:text-7xl lg:text-8xl">{WEDDING.partnerB}</span>
        </h1>

        <div className="mt-7 flex items-center gap-4 text-[0.7rem] font-medium uppercase tracking-[0.34em] text-cream/90 sm:text-xs">
          <span className="h-px w-10 bg-gold/70 sm:w-16" aria-hidden="true" />
          <p>
            {WEDDING.dateLabel} · {WEDDING.region}
          </p>
          <span className="h-px w-10 bg-gold/70 sm:w-16" aria-hidden="true" />
        </div>

        {/* Cuenta regresiva */}
        <div className="mt-12" aria-label={`Cuenta regresiva para el ${WEDDING.dateLabel}`}>
          {done ? (
            <p className="font-script text-5xl text-gold sm:text-6xl">¡Llegó el gran día!</p>
          ) : (
            <div className="flex items-center justify-center gap-2 sm:gap-3" aria-hidden="true">
              <FlipUnit value={days} label="Días" />
              <Colon />
              <FlipUnit value={hours} label="Horas" />
              <Colon />
              <FlipUnit value={minutes} label="Min" />
              <Colon />
              <FlipUnit value={seconds} label="Seg" />
            </div>
          )}
        </div>

        <a
          href="#rsvp"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("rsvp")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
          }}
          className="btn-gold mt-12 px-9 py-4 text-xs"
        >
          Confirma tu asistencia
        </a>
      </div>

      {/* Indicador de scroll */}
      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-center text-cream/80" aria-hidden="true">
        <p className="mb-3 text-[0.6rem] uppercase tracking-[0.4em]">Descubre</p>
        <span className="mx-auto block h-12 w-px overflow-hidden bg-cream/25">
          <span className="scroll-drop block h-full w-full bg-gold" />
        </span>
      </div>
    </section>
  );
}
