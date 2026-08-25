import { MAP, WEDDING } from "../data";
import { Reveal } from "./Reveal";
import SectionHeading from "./SectionHeading";
import { ArrowIcon, BusIcon, CornerFrame, PinIcon } from "./Icons";

/**
 * LocationSection — mapa de Google embebido con marco ornamental,
 * dirección, indicaciones y notas de transporte.
 */
export default function LocationSection() {
  return (
    <section id="ubicacion" aria-labelledby="ubicacion-titulo" className="relative scroll-mt-24 bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 id="ubicacion-titulo" className="sr-only">
          Ubicación del evento
        </h2>
        <SectionHeading script="Cómo llegar" title="Ubicación" />
        <p className="mx-auto mt-6 max-w-2xl text-center text-[0.95rem] leading-relaxed text-ink-soft">
          A 20 minutos de Ensenada, en pleno corazón vitivinícola de Baja California.
        </p>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
          {/* Mapa embebido */}
          <Reveal variant="left" className="relative">
            <div className="relative border border-gold/40 p-2.5 shadow-[var(--shadow-soft)]">
              <CornerFrame className="!-m-2" />
              <iframe
                title={`Mapa de Google Maps — ${WEDDING.venue}, ${WEDDING.region}`}
                src={MAP.embed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-[380px] w-full border-0 sm:h-[460px]"
                style={{ filter: "sepia(0.18) saturate(0.9)" }}
              />
            </div>
            {/* Etiqueta flotante sobre el mapa */}
            <div className="pointer-events-none absolute -top-5 left-6 bg-gold px-5 py-2 font-script text-xl text-cocoa shadow-md">
              Aquí nos casamos
            </div>
          </Reveal>

          {/* Dirección y acciones */}
          <Reveal variant="right" delay={140}>
            <div className="flex h-full flex-col border border-brown/25 bg-cream-soft p-8 sm:p-10">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/60 bg-paper text-gold-dark">
                <PinIcon className="h-7 w-7" />
              </span>
              <h3 className="mt-6 font-display text-3xl font-semibold text-ink">{WEDDING.venue}</h3>
              <p className="mt-1 text-sm font-medium uppercase tracking-[0.2em] text-gold-dark">{WEDDING.region}</p>

              <address className="mt-6 space-y-2 text-sm not-italic leading-relaxed text-ink-soft">
                <p>Camino a la Misión km 4.5</p>
                <p>Valle de Guadalupe, B.C., México · C.P. 22750</p>
                <p className="font-display text-base text-ink">
                  {WEDDING.coordinates.lat.toFixed(4)}° N, {Math.abs(WEDDING.coordinates.lng).toFixed(4)}° O
                </p>
              </address>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href={MAP.directions} target="_blank" rel="noopener noreferrer" className="btn-gold px-6 py-3.5 text-[0.65rem]">
                  Indicaciones <ArrowIcon className="h-4 w-4" />
                </a>
                <a href={MAP.place} target="_blank" rel="noopener noreferrer" className="btn-ghost px-6 py-3.5 text-[0.65rem] text-brown-deep">
                  Abrir en Maps
                </a>
              </div>

              <div className="mt-auto border-t border-brown/20 pt-6">
                <p className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
                  <BusIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" />
                  El transporte del evento sale de la Plaza Central del Valle a las 4:00 PM. Lleguen con tiempo: el atardecer no se repite.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
