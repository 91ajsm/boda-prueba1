import { useState, type ReactNode } from "react";
import { DRESS_COLORS, GIFT_ACCOUNT, HOTELS, WEDDING } from "../data";
import { Reveal } from "./Reveal";
import SectionHeading from "./SectionHeading";
import { BedIcon, BusIcon, CheckIcon, CopyIcon, CornerFrame, EnvelopeIcon, HangerIcon, HeartIcon, PhoneIcon, SunIcon } from "./Icons";

/** Botón que copia la CLABE al portapapeles con feedback visual. */
function CopyClabe() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(GIFT_ACCOUNT.clabe.replace(/\s/g, ""));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      /* portapapeles bloqueado: el texto sigue visible para copiar manual */
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex items-center gap-2 border px-4 py-2.5 text-[0.66rem] font-semibold uppercase tracking-[0.18em] transition-all duration-300 ease-out ${
        copied
          ? "border-gold bg-gold text-cocoa shadow-[var(--shadow-gold)]"
          : "border-brown/40 text-brown-deep hover:scale-105 hover:border-gold hover:shadow-md"
      }`}
      aria-live="polite"
    >
      {copied ? <CheckIcon className="h-4 w-4" /> : <CopyIcon className="h-4 w-4" />}
      {copied ? "¡Copiada!" : "Copiar CLABE"}
    </button>
  );
}

/** Encabezado de cada bloque de información. */
function BlockTitle({ icon, title, kicker }: { icon: ReactNode; title: string; kicker: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-paper text-gold-dark">
        {icon}
      </span>
      <div>
        <p className="text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-gold-dark">{kicker}</p>
        <h3 className="font-display text-2xl font-semibold text-ink">{title}</h3>
      </div>
    </div>
  );
}

/**
 * PracticalInfo — dress code con paleta sugerida, mesa de regalos,
 * alojamiento recomendado, transporte y clima. Distribución asimétrica.
 */
export default function PracticalInfo() {
  return (
    <section id="info" aria-labelledby="info-titulo" className="relative scroll-mt-24 bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 id="info-titulo" className="sr-only">
          Información práctica
        </h2>
        <SectionHeading script="Detalles" title="Info Práctica" />
        <p className="mx-auto mt-6 max-w-2xl text-center text-[0.95rem] leading-relaxed text-ink-soft">
          Todo lo que necesitas saber para llegar, vestirte y disfrutar sin pendientes.
        </p>

        <div className="mt-16 grid gap-8 lg:grid-cols-5">
          {/* ——— Dress code (bloque grande) ——— */}
          <Reveal className="lg:col-span-3">
            <article className="relative h-full border border-brown/25 bg-cream-soft p-8 transition-all duration-300 ease-out hover:border-gold/60 hover:shadow-[var(--shadow-soft)] sm:p-10">
              <CornerFrame />
              <BlockTitle icon={<HangerIcon className="h-6 w-6" />} kicker="¿Qué me pongo?" title="Código de vestimenta" />
              <p className="mt-5 leading-relaxed text-ink-soft">
                La celebración será <strong className="font-semibold text-ink">etiqueta formal</strong>: trajes oscuros o en tonos tierra y
                vestidos largos o de cóctel. El valle pone el paisaje; tú pones la elegancia.
              </p>

              <p className="mt-7 text-[0.66rem] font-semibold uppercase tracking-[0.26em] text-brown-deep">Paleta sugerida</p>
              <ul className="mt-4 flex flex-wrap gap-5" aria-label="Colores sugeridos para vestir">
                {DRESS_COLORS.map((c) => (
                  <li key={c.name} className="group flex flex-col items-center gap-2">
                    <span
                      className="h-12 w-12 rounded-full border-2 border-paper shadow-md transition-transform duration-300 ease-out group-hover:scale-110 group-hover:shadow-lg"
                      style={{ backgroundColor: c.hex }}
                      aria-hidden="true"
                    />
                    <span className="text-[0.62rem] font-medium uppercase tracking-[0.14em] text-brown-deep transition-colors group-hover:text-gold-dark">
                      {c.name}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-8 flex items-start gap-3 border-t border-brown/20 pt-6 font-script text-2xl leading-snug text-brown">
                <HeartIcon className="mt-1.5 h-5 w-5 shrink-0 text-gold-deep" />
                El blanco y el marfil están reservados para la novia.
              </p>
            </article>
          </Reveal>

          {/* ——— Columna derecha: regalos + clima ——— */}
          <div className="flex flex-col gap-8 lg:col-span-2">
            <Reveal delay={100}>
              <article className="relative border border-brown/25 bg-cream-soft p-8 transition-all duration-300 ease-out hover:border-gold/60 hover:shadow-[var(--shadow-soft)]">
                <BlockTitle icon={<EnvelopeIcon className="h-6 w-6" />} kicker="Mesa de regalos" title="Lluvia de sobres" />
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                  Tu presencia es lo primero; si además deseas tener un detalle, agradeceremos un sobre el día de la boda o una
                  transferencia a:
                </p>
                <div className="mt-5 border border-brown/25 bg-paper px-5 py-4">
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-brown">{GIFT_ACCOUNT.bank} · CLABE</p>
                  <p className="mt-1 select-all font-display text-lg font-semibold tracking-wide text-ink">{GIFT_ACCOUNT.clabe}</p>
                </div>
                <div className="mt-4">
                  <CopyClabe />
                </div>
              </article>
            </Reveal>

            <Reveal delay={180}>
              <article className="border border-brown/25 bg-cream-soft p-8 transition-all duration-300 ease-out hover:border-gold/60 hover:shadow-[var(--shadow-soft)]">
                <BlockTitle icon={<SunIcon className="h-6 w-6" />} kicker="El clima del valle" title="Sol de día, fresco de noche" />
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                  Septiembre en {WEDDING.region.split("·")[0].trim()}: días de <strong className="font-semibold text-ink">26&nbsp;°C</strong> y
                  noches de <strong className="font-semibold text-ink">15&nbsp;°C</strong>. La ceremonia es al atardecer: trae un chal o saco
                  para la fiesta bajo las estrellas.
                </p>
              </article>
            </Reveal>
          </div>

          {/* ——— Alojamiento (ancho completo) ——— */}
          <Reveal delay={120} className="lg:col-span-3">
            <article className="h-full border border-brown/25 bg-cream-soft p-8 transition-all duration-300 ease-out hover:border-gold/60 hover:shadow-[var(--shadow-soft)] sm:p-10">
              <BlockTitle icon={<BedIcon className="h-6 w-6" />} kicker="¿Dónde dormir?" title="Alojamiento recomendado" />
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                Reservamos tarifas especiales mencionando el código <strong className="font-semibold text-gold-dark">BODA-VA</strong>.
              </p>
              <ul className="mt-6 divide-y divide-brown/20">
                {HOTELS.map((h) => (
                  <li key={h.name} className="flex flex-wrap items-center justify-between gap-3 py-4">
                    <div>
                      <p className="font-display text-lg font-semibold text-ink">{h.name}</p>
                      <p className="text-xs text-ink-soft">
                        {h.distance} · {h.note}
                      </p>
                    </div>
                    <a
                      href={`tel:${h.phone.replace(/\s/g, "")}`}
                      className="btn-ghost px-4 py-2.5 text-[0.62rem] text-brown-deep hover:text-gold-dark"
                      aria-label={`Llamar a ${h.name}`}
                    >
                      <PhoneIcon className="h-4 w-4" /> {h.phone}
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          {/* ——— Transporte ——— */}
          <Reveal delay={200} className="lg:col-span-2">
            <article className="h-full border border-brown/25 bg-cream-soft p-8 transition-all duration-300 ease-out hover:border-gold/60 hover:shadow-[var(--shadow-soft)]">
              <BlockTitle icon={<BusIcon className="h-6 w-6" />} kicker="Transporte" title="Llega sin manejar" />
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                Habrá <strong className="font-semibold text-ink">transporte gratuito</strong> desde la Plaza Central del Valle:
              </p>
              <ul className="mt-5 space-y-3">
                {[
                  ["4:00 PM", "Salida hacia la hacienda"],
                  ["1:00 AM", "Primer regreso"],
                  ["2:30 AM", "Último regreso"],
                ].map(([time, label]) => (
                  <li key={time} className="flex items-center gap-4 border border-brown/20 bg-paper px-4 py-3 transition-transform duration-300 ease-out hover:translate-x-1">
                    <span className="font-display text-lg font-semibold text-gold-dark">{time}</span>
                    <span className="text-sm text-ink-soft">{label}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs leading-relaxed text-ink-soft">
                Si prefieres manejar: hay <strong className="font-semibold text-ink">estacionamiento amplio</strong> dentro de la hacienda.
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
