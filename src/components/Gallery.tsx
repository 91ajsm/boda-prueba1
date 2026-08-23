import { useCallback, useEffect, useRef, useState } from "react";
import { GALLERY } from "../data";
import { SmartImage } from "./Reveal";
import SectionHeading from "./SectionHeading";
import { ChevronIcon, CloseIcon } from "./Icons";

/**
 * Gallery — muro de fotografías con mampostería responsiva,
 * revelado de caption al pasar el cursor y lightbox accesible
 * (navegación con teclado, foco gestionado, bloqueo de scroll).
 */
export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [imgLoaded, setImgLoaded] = useState(false);
  const lastFocused = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const open = (index: number) => {
    lastFocused.current = document.activeElement as HTMLElement;
    setLightbox(index);
  };

  const close = useCallback(() => {
    setLightbox(null);
    lastFocused.current?.focus();
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => {
      setLightbox((cur) => (cur === null ? cur : (cur + dir + GALLERY.length) % GALLERY.length));
      setImgLoaded(false);
    },
    [],
  );

  /* Teclado: Escape cierra, flechas navegan. */
  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, close, step]);

  const current = lightbox !== null ? GALLERY[lightbox] : null;

  return (
    <section id="galeria" aria-labelledby="galeria-titulo" className="relative scroll-mt-24 bg-cocoa py-24 sm:py-32">
      {/* Viñeta superior suave para transición desde la sección clara */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-paper/10 to-transparent" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 id="galeria-titulo" className="sr-only">
          Galería de fotografías
        </h2>
        <SectionHeading script="Momentos" title="Galería" light />
        <p className="mx-auto mt-6 max-w-2xl text-center text-[0.95rem] leading-relaxed text-cream/70">
          Instantes que ya son memoria. Toca cualquier fotografía para verla de cerca.
        </p>

        {/* Mampostería responsiva */}
        <div className="mt-14 columns-2 gap-4 sm:gap-5 lg:columns-3">
          {GALLERY.map((item, i) => (
            <figure key={item.src} className="group relative mb-4 break-inside-avoid sm:mb-5">
              <button
                type="button"
                onClick={() => open(i)}
                className="img-zoom relative block w-full overflow-hidden border border-gold/20 text-left transition-all duration-300 ease-out hover:border-gold/70 hover:shadow-[var(--shadow-gold)] focus-visible:border-gold"
                aria-label={`Ampliar fotografía: ${item.caption}`}
              >
                <SmartImage src={item.src} alt={item.alt} ratio={i % 3 === 1 ? "3 / 4" : i % 3 === 2 ? "1 / 1" : "4 / 5"} imgClassName="transition-transform duration-700 group-hover:scale-105" />
                {/* Caption revelado al hover/focus */}
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-cocoa/95 via-cocoa/60 to-transparent px-5 pb-4 pt-12 opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  <span className="font-script text-2xl text-gold">{item.caption}</span>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>

      {/* ——— Lightbox ——— */}
      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Fotografía ampliada: ${current.caption}`}
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-cocoa/95 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          {/* Barra superior: contador + cerrar */}
          <div className="mb-4 flex w-full max-w-4xl items-center justify-between text-cream/80">
            <p className="text-xs uppercase tracking-[0.3em]" aria-live="polite">
              {lightbox! + 1} / {GALLERY.length}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              className="btn-ghost border-cream/40 px-4 py-2 text-[0.65rem] text-cream hover:bg-cream/10"
              aria-label="Cerrar visor de fotografías"
            >
              <CloseIcon className="h-4 w-4" /> Cerrar
            </button>
          </div>

          {/* Imagen */}
          <div className="relative flex max-h-[72vh] w-full max-w-4xl items-center justify-center">
            {!imgLoaded && <div className="skeleton absolute inset-0" aria-hidden="true" />}
            <img
              key={current.src}
              src={current.src}
              alt={current.alt}
              onLoad={() => setImgLoaded(true)}
              className={`max-h-[72vh] w-auto max-w-full border-4 border-paper/90 object-contain shadow-2xl transition-opacity duration-500 ${
                imgLoaded ? "opacity-100" : "opacity-0"
              }`}
            />
          </div>

          <p className="mt-5 font-script text-3xl text-gold">{current.caption}</p>

          {/* Navegación */}
          <div className="mt-6 flex items-center gap-6">
            <button
              type="button"
              onClick={() => step(-1)}
              className="btn-ghost h-12 w-12 rounded-full border-cream/40 text-cream hover:bg-cream/10"
              aria-label="Fotografía anterior"
            >
              <ChevronIcon className="h-5 w-5 rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              className="btn-ghost h-12 w-12 rounded-full border-cream/40 text-cream hover:bg-cream/10"
              aria-label="Fotografía siguiente"
            >
              <ChevronIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
