import type { ReactNode } from "react";
import { MAP, SCHEDULE, WEDDING, type ScheduleItem } from "../data";
import { Reveal, MaskText } from "./Reveal";
import SectionHeading from "./SectionHeading";
import { ArchIcon, CalendarIcon, ClockIcon, CornerFrame, CocktailIcon, DanceIcon, DinnerIcon, Flourish, GlassIcon, PinIcon, RingsIcon, TacoIcon } from "./Icons";
import { scrollToId } from "../hooks";

const SCHEDULE_ICONS: Record<ScheduleItem["icon"], (p: { className?: string }) => ReactNode> = {
  glass: (p) => <GlassIcon {...p} />,
  rings: (p) => <RingsIcon {...p} />,
  cocktail: (p) => <CocktailIcon {...p} />,
  dinner: (p) => <DinnerIcon {...p} />,
  dance: (p) => <DanceIcon {...p} />,
  taco: (p) => <TacoIcon {...p} />,
};

/** Card de ceremonia / recepción con medallón, detalles y acciones. */
function EventCard({
  icon,
  kicker,
  title,
  time,
  place,
  description,
  delay,
}: {
  icon: ReactNode;
  kicker: string;
  title: string;
  time: string;
  place: string;
  description: string;
  delay: number;
}) {
  return (
    <Reveal delay={delay} variant="scale" className="h-full">
      <article className="group relative h-full border border-brown/25 bg-paper px-8 pb-10 pt-12 text-center transition-all duration-300 ease-out hover:-translate-y-2 hover:border-gold/60 hover:shadow-[var(--shadow-gold)]">
        <CornerFrame />
        {/* Medallón */}
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-gold/60 text-gold-dark transition-colors duration-300 group-hover:bg-gold group-hover:text-cocoa">
          {icon}
        </div>
        <p className="mt-6 text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-gold-dark">{kicker}</p>
        <h3 className="mt-2 font-display text-3xl font-semibold text-ink">{title}</h3>
        <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">{description}</p>

        <ul className="mx-auto mt-7 max-w-xs space-y-3 text-left text-sm text-ink">
          <li className="flex items-center gap-3">
            <CalendarIcon className="h-5 w-5 shrink-0 text-gold-deep" />
            <span>{WEDDING.dateLabel}</span>
          </li>
          <li className="flex items-center gap-3">
            <ClockIcon className="h-5 w-5 shrink-0 text-gold-deep" />
            <span>{time}</span>
          </li>
          <li className="flex items-center gap-3">
            <PinIcon className="h-5 w-5 shrink-0 text-gold-deep" />
            <span>{place}</span>
          </li>
        </ul>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href={MAP.directions} target="_blank" rel="noopener noreferrer" className="btn-gold px-6 py-3 text-[0.65rem]">
            Cómo llegar
          </a>
          <button type="button" onClick={() => scrollToId("ubicacion")} className="btn-ghost px-6 py-3 text-[0.65rem] text-brown-deep">
            Ver mapa
          </button>
        </div>
      </article>
    </Reveal>
  );
}

/**
 * EventSection — tarjetas de ceremonia y recepción + orden del día
 * hora por hora con iconografía propia.
 */
export default function EventSection() {
  return (
    <section id="evento" aria-labelledby="evento-titulo" className="relative scroll-mt-24 bg-paper py-24 sm:py-32">
      {/* Ornamento de fondo: anillos gigantes en marca de agua */}
      <div className="pointer-events-none absolute right-[-140px] top-16 text-gold/10" aria-hidden="true">
        <RingsIcon className="h-[380px] w-[380px]" strokeWidth={0.7} />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <h2 id="evento-titulo" className="sr-only">
          El evento
        </h2>
        <SectionHeading script="La celebración" title="El Evento" />

        <p className="mx-auto mt-6 max-w-2xl text-center text-[0.95rem] leading-relaxed text-ink-soft">
          Un mismo lugar para todos los momentos: jardines, viñedos y el patio de la hacienda nos acompañarán del brindis a la tornafiesta.
        </p>

        {/* Tarjetas ceremonia + recepción */}
        <div className="mt-16 grid gap-10 md:grid-cols-2 md:gap-12">
          <EventCard
            delay={0}
            icon={<ArchIcon className="h-9 w-9" />}
            kicker="5:00 PM · Jardín principal"
            title="Ceremonia"
            time="17:00 h — puntual, el sol no espera"
            place="Jardín de los Olivos · Hacienda San Cristóbal"
            description="El sí definitivo bajo un arco de flores del valle, con el viñedo de testigo y pañuelos a mano por si acaso."
          />
          <EventCard
            delay={140}
            icon={<GlassIcon className="h-9 w-9" />}
            kicker="6:00 PM · Patio de la hacienda"
            title="Recepción"
            time="18:00 h — hasta que el cuerpo aguante"
            place="Patio Central · Hacienda San Cristóbal"
            description="Cóctel al atardecer, cena de tres tiempos con maridaje local y una pista de baile que no perdona."
          />
        </div>

        {/* Orden del día */}
        <div className="mt-28">
          <div className="flex flex-col items-center text-center">
            <Reveal>
              <span className="font-script text-4xl text-gold-dark">El programa</span>
            </Reveal>
            <h3 className="mt-1 font-display text-3xl font-semibold uppercase tracking-[0.08em] text-ink sm:text-4xl">
              <MaskText delay={120}>Orden del día</MaskText>
            </h3>
            <Reveal delay={240} className="mt-4 text-gold-deep">
              <Flourish className="h-4 w-32" />
            </Reveal>
          </div>

          <ol className="mx-auto mt-14 max-w-3xl" aria-label="Programa del día de la boda">
            {SCHEDULE.map((item, i) => (
              <li key={item.time} className="relative flex gap-5 pb-10 last:pb-0 sm:gap-8">
                {/* Eje vertical */}
                {i < SCHEDULE.length - 1 && (
                  <span className="absolute left-[26px] top-14 h-[calc(100%-3.5rem)] w-px bg-gold/40 sm:left-[30px]" aria-hidden="true" />
                )}
                <Reveal delay={i * 70} className="flex w-full gap-5 sm:gap-8">
                  <div className="flex w-20 shrink-0 flex-col items-end pt-2 sm:w-24">
                    <span className="font-display text-lg font-semibold text-gold-dark sm:text-xl">{item.time}</span>
                  </div>
                  <div className="flex h-13 shrink-0 items-start pt-1">
                    <span className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-gold/60 bg-cream-soft text-gold-dark transition-colors duration-300 hover:bg-gold hover:text-cocoa sm:h-[60px] sm:w-[60px]">
                      {SCHEDULE_ICONS[item.icon]({ className: "h-6 w-6" })}
                    </span>
                  </div>
                  <div className="pt-2">
                    <h4 className="font-display text-xl font-semibold text-ink sm:text-2xl">{item.title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">{item.note}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
