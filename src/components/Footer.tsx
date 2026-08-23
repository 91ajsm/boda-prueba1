import { NAV_LINKS, WEDDING } from "../data";
import { scrollToId, usePrefersReducedMotion } from "../hooks";
import { Flourish, HeartIcon } from "./Icons";

/**
 * Footer — mensaje personalizado en caligrafía, monograma,
 * enlaces rápidos y botón para volver arriba.
 */
export default function Footer() {
  const reduced = usePrefersReducedMotion();

  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-cocoa py-20 text-cream">
      {/* Borde dorado superior */}
      <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-gold to-transparent" aria-hidden="true" />

      {/* Marca de agua tipográfica */}
      <p className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[26vw] font-bold leading-none text-cream/[0.04]" aria-hidden="true">
        V&amp;A
      </p>

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <Flourish className="mx-auto h-5 w-44 text-gold/70" />

        <p className="mt-8 font-script text-4xl leading-snug text-gold sm:text-6xl">
          Gracias por ser parte
          <br />
          de nuestra historia
        </p>

        <p className="mt-8 font-display text-2xl font-semibold tracking-wide text-cream sm:text-3xl">
          {WEDDING.partnerA} {WEDDING.apellidoA} <span className="font-script text-gold">&amp;</span> {WEDDING.partnerB} {WEDDING.apellidoB}
        </p>
        <p className="mt-3 text-[0.7rem] font-medium uppercase tracking-[0.34em] text-cream/70">
          {WEDDING.dateLabel} · {WEDDING.region}
        </p>

        {/* Hashtag del evento */}
        <a
          href="#galeria"
          onClick={(e) => {
            e.preventDefault();
            scrollToId("galeria");
          }}
          className="mt-8 inline-flex items-center gap-2 border border-gold/50 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.24em] text-gold transition-all duration-300 ease-out hover:scale-105 hover:bg-gold hover:text-cocoa hover:shadow-[var(--shadow-gold)]"
        >
          <HeartIcon className="h-4 w-4" /> {WEDDING.hashtag}
        </a>

        {/* Enlaces rápidos */}
        <nav aria-label="Enlaces de pie de página" className="mt-12">
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {NAV_LINKS.slice(1).map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId(l.id);
                  }}
                  className="nav-link text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-cream/75 transition-colors duration-300 hover:text-gold"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Volver arriba */}
        <button
          type="button"
          onClick={backToTop}
          aria-label="Volver al inicio de la página"
          className="group mx-auto mt-12 flex h-14 w-14 items-center justify-center rounded-full border border-gold/60 text-gold transition-all duration-300 ease-out hover:scale-110 hover:bg-gold hover:text-cocoa hover:shadow-[var(--shadow-gold)]"
        >
          <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-6 w-6 transition-transform duration-300 group-hover:-translate-y-0.5">
            <path d="M16 25V7M8.5 14.5 16 7l7.5 7.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="mt-12 border-t border-cream/15 pt-7 text-[0.66rem] uppercase tracking-[0.22em] text-cream/50">
          <p>
            Hecho con <HeartIcon className="inline h-3.5 w-3.5 text-gold" /> y vino del Valle · {WEDDING.hashtag}
          </p>
          <p className="mt-2">© 2026 Valentina &amp; Alejandro — Todos los momentos reservados</p>
        </div>
      </div>
    </footer>
  );
}
