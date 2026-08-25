import { Reveal, MaskText } from "./Reveal";
import { Flourish } from "./Icons";

interface SectionHeadingProps {
  /** Palabra de acento en caligrafía Great Vibes. */
  script: string;
  /** Título principal en Playfair Display. */
  title: string;
  id?: string;
  /** Variante clara para fondos oscuros. */
  light?: boolean;
}

/**
 * SectionHeading — cabecera de sección consistente:
 * acento caligráfico + título con máscara de línea + floreo dorado.
 */
export default function SectionHeading({ script, title, light = false }: SectionHeadingProps) {
  return (
    <div className="flex flex-col items-center text-center">
      <Reveal delay={0}>
        <span className={`font-script text-4xl sm:text-5xl ${light ? "text-gold" : "text-gold-dark"}`}>{script}</span>
      </Reveal>
      <h2
        className={`mt-1 font-display text-4xl font-semibold uppercase tracking-[0.08em] sm:text-5xl ${
          light ? "text-cream" : "text-ink"
        }`}
      >
        <MaskText delay={120}>{title}</MaskText>
      </h2>
      <Reveal delay={260} className="mt-5 text-gold-deep">
        <Flourish />
      </Reveal>
    </div>
  );
}
