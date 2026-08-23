import { TIMELINE } from "../data";
import { Reveal } from "./Reveal";
import { SmartImage } from "./Reveal";
import SectionHeading from "./SectionHeading";
import { CornerFrame, HeartIcon } from "./Icons";

/**
 * Story — línea de tiempo de la pareja: capítulos alternados con
 * fotografía, entrada lateral al hacer scroll y puntos dorados
 * sobre el eje central.
 */
export default function Story() {
  return (
    <section id="historia" aria-labelledby="historia-titulo" className="relative scroll-mt-24 bg-cream-soft py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 id="historia-titulo" className="sr-only">
          Nuestra historia
        </h2>
        <SectionHeading script="Nuestra" title="Historia" />

        <p className="mx-auto mt-6 max-w-2xl text-center text-[0.95rem] leading-relaxed text-ink-soft">
          Ocho años, cuatro capítulos y una certeza: las mejores historias comienzan sin planearse.
        </p>

        {/* Línea de tiempo */}
        <ol className="relative mt-20 space-y-20 md:space-y-24" aria-label="Momentos importantes de la pareja">
          {/* Eje central */}
          <span
            className="absolute bottom-4 left-5 top-2 w-px bg-gradient-to-b from-gold/10 via-gold/60 to-gold/10 md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          {TIMELINE.map((item, i) => {
            const leftSide = i % 2 === 0;
            const isLast = i === TIMELINE.length - 1;
            return (
              <li key={item.title} className="relative">
                {/* Punto sobre el eje */}
                <span
                  className={`absolute left-5 top-2 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-gold bg-cream-soft md:left-1/2 ${
                    isLast ? "dot-live bg-gold" : "bg-gold/70"
                  }`}
                  aria-hidden="true"
                />

                <div className={`ml-12 grid items-center gap-8 md:ml-0 md:grid-cols-2 md:gap-16 ${leftSide ? "" : "md:[direction:rtl]"}`}>
                  {/* Fotografía del capítulo */}
                  <Reveal variant={leftSide ? "left" : "right"} className="md:[direction:ltr]">
                    <figure className="img-zoom group relative max-w-md rotate-[-1.2deg] shadow-[var(--shadow-soft)] transition-transform duration-300 ease-out hover:rotate-0 md:ml-auto">
                      <SmartImage
                        src={item.image}
                        alt={item.alt}
                        ratio="4 / 5"
                        className="border-8 border-paper"
                        imgClassName="transition-transform duration-700 group-hover:scale-[1.05]"
                      />
                      <CornerFrame className="!m-2 inset-2" />
                      <figcaption className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-gold px-4 py-1 font-script text-lg text-cocoa shadow-md">
                        {item.title}
                      </figcaption>
                    </figure>
                  </Reveal>

                  {/* Texto del capítulo */}
                  <Reveal variant={leftSide ? "right" : "left"} delay={140} className="md:[direction:ltr]">
                    <div className={leftSide ? "md:text-right" : "md:text-left"}>
                      <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-gold-dark">{item.date}</p>
                      <h3 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">{item.title}</h3>
                      <p className="mt-4 leading-relaxed text-ink-soft">{item.text}</p>
                      {isLast && (
                        <p className="mt-6 inline-flex items-center gap-2 border border-gold/50 bg-paper px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
                          <HeartIcon className="h-4 w-4 text-gold-deep" /> Te esperamos ahí
                        </p>
                      )}
                    </div>
                  </Reveal>
                </div>
              </li>
            );
          })}
        </ol>

        {/* Cita de cierre */}
        <Reveal delay={100} className="mt-24 text-center">
          <p className="font-script text-4xl leading-snug text-brown sm:text-5xl">“En un mar de personas, te encontré.”</p>
          <p className="mt-4 text-[0.68rem] font-medium uppercase tracking-[0.34em] text-gold-dark">— Valentina &amp; Alejandro</p>
        </Reveal>
      </div>
    </section>
  );
}
