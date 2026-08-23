import { useEffect, useState } from "react";
import { NAV_LINKS, WEDDING } from "../data";
import { scrollToId, useScrollTop } from "../hooks";

/**
 * Nav — navegación sticky con transparencia sobre el hero,
 * fondo crema al hacer scroll, resaltado de sección activa y
 * menú hamburguesa animado en móvil.
 */
export default function Nav() {
  const top = useScrollTop();
  const scrolled = top > 48;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("inicio");

  /* Resalta el enlace de la sección visible (Intersection Observer). */
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-38% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  /* Bloquea el scroll del body cuando el menú móvil está abierto. */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    /* Pequeña pausa para permitir que el menú se cierre en móvil. */
    window.setTimeout(() => scrollToId(id), open ? 60 : 0);
  };

  const textColor = scrolled ? "text-ink" : "text-cream";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-out ${
          scrolled
            ? "border-b border-gold/25 bg-cream-soft/95 shadow-[0_10px_30px_-18px_rgba(64,51,31,0.4)] backdrop-blur-sm"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav aria-label="Navegación principal" className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          {/* Monograma */}
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              go("inicio");
            }}
            className={`font-script text-3xl leading-none transition-colors duration-300 ${scrolled ? "text-gold-dark" : "text-gold"} hover:opacity-80`}
            aria-label="Ir al inicio — Valentina y Alejandro"
          >
            V<span className="mx-0.5 text-xl align-middle">&amp;</span>A
          </a>

          {/* Enlaces de escritorio */}
          <ul className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={active === link.id ? "true" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    go(link.id);
                  }}
                  className={`nav-link text-[0.72rem] font-semibold uppercase tracking-[0.22em] transition-colors duration-300 ${
                    scrolled ? "text-ink hover:text-gold-dark" : "text-cream hover:text-gold"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => go("rsvp")}
                className="btn-gold px-5 py-2.5 text-[0.68rem]"
              >
                Confirmar
              </button>
            </li>
          </ul>

          {/* Botón hamburguesa (móvil) */}
          <button
            type="button"
            className={`relative z-50 flex h-11 w-11 items-center justify-center lg:hidden ${open ? "text-ink" : textColor}`}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-4 w-7" aria-hidden="true">
              <span
                className={`absolute left-0 top-0 h-[2px] w-full bg-current transition-all duration-300 ${
                  open ? "top-1/2 -translate-y-1/2 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 h-[2px] w-full -translate-y-1/2 bg-current transition-all duration-300 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-[2px] w-full bg-current transition-all duration-300 ${
                  open ? "bottom-1/2 translate-y-1/2 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </nav>
      </header>

      {/* Menú móvil a pantalla completa */}
      <div
        id="menu-movil"
        className={`fixed inset-0 z-40 flex flex-col justify-center bg-cream-soft px-10 transition-all duration-300 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <p className="mb-8 font-script text-4xl text-gold-dark">Nuestra boda</p>
        <ul className="space-y-2">
          {NAV_LINKS.map((link, i) => (
            <li
              key={link.id}
              className="transition-all duration-500 ease-out"
              style={{
                transitionDelay: open ? `${80 + i * 55}ms` : "0ms",
                opacity: open ? 1 : 0,
                transform: open ? "none" : "translateY(16px)",
              }}
            >
              <a
                href={`#${link.id}`}
                tabIndex={open ? 0 : -1}
                aria-current={active === link.id ? "true" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  go(link.id);
                }}
                className={`font-display text-4xl font-medium transition-colors duration-300 ${
                  active === link.id ? "text-gold-dark" : "text-ink hover:text-gold-dark"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div
          className="mt-12 border-t border-brown/25 pt-6 text-xs uppercase tracking-[0.28em] text-brown transition-opacity duration-500"
          style={{ opacity: open ? 1 : 0, transitionDelay: open ? "450ms" : "0ms" }}
        >
          <p>{WEDDING.dateLabel}</p>
          <p className="mt-2 text-gold-dark">{WEDDING.region}</p>
        </div>
      </div>
    </>
  );
}
