/* ============================================================
   Iconografía propia — SVG en línea, trazo fino, estilo editorial.
   Todos heredan el color con currentColor.
   ============================================================ */

interface IconProps {
  className?: string;
  strokeWidth?: number;
}

const base = (className?: string) => className ?? "w-6 h-6";

/* — Anillos entrelazados — */
export function RingsIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={base(className)}>
      <circle cx="12.5" cy="18" r="8" stroke="currentColor" strokeWidth={strokeWidth} />
      <circle cx="20.5" cy="14" r="8" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="M20.5 3.4 18.6 6h3.8L20.5 3.4Z" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" />
    </svg>
  );
}

/* — Copa de cava — */
export function GlassIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={base(className)}>
      <path d="M11 4h10c0 7-2 11-5 11S11 11 11 4Z" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" />
      <path d="M16 15v11M11.5 27h9" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
      <circle cx="14.6" cy="8" r="0.9" fill="currentColor" />
      <circle cx="17.4" cy="10.4" r="0.7" fill="currentColor" />
    </svg>
  );
}

/* — Cóctel — */
export function CocktailIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={base(className)}>
      <path d="M6 6h20L16 18 6 6Z" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" />
      <path d="M16 18v8M10.5 26h11" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
      <path d="M9.5 10h13" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
      <path d="M22 4l4-2" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
      <circle cx="13" cy="13.6" r="1" fill="currentColor" />
    </svg>
  );
}

/* — Cubiertos (cena) — */
export function DinnerIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={base(className)}>
      <circle cx="16" cy="16" r="10.5" stroke="currentColor" strokeWidth={strokeWidth} />
      <circle cx="16" cy="16" r="5.5" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="M16 2.5v3M16 26.5v3" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  );
}

/* — Nota musical (baile) — */
export function DanceIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={base(className)}>
      <path d="M12 24V7l13-3v17" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" />
      <ellipse cx="8.5" cy="24.5" rx="3.5" ry="2.8" stroke="currentColor" strokeWidth={strokeWidth} />
      <ellipse cx="21.5" cy="21.5" rx="3.5" ry="2.8" stroke="currentColor" strokeWidth={strokeWidth} />
    </svg>
  );
}

/* — Taco (tornafiesta) — */
export function TacoIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={base(className)}>
      <path d="M4 22a12 12 0 0 1 24 0v3H4v-3Z" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" />
      <path d="M4 25h24" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
      <circle cx="11" cy="18" r="1.1" fill="currentColor" />
      <circle cx="16" cy="15" r="1.1" fill="currentColor" />
      <circle cx="21" cy="18" r="1.1" fill="currentColor" />
    </svg>
  );
}

/* — Arco floral (ceremonia) — */
export function ArchIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={base(className)}>
      <path d="M7 28V14a9 9 0 0 1 18 0v14" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
      <path d="M4.5 28h23" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
      <circle cx="9" cy="12" r="1.6" stroke="currentColor" strokeWidth={strokeWidth} />
      <circle cx="13" cy="7.4" r="1.6" stroke="currentColor" strokeWidth={strokeWidth} />
      <circle cx="19.4" cy="7" r="1.6" stroke="currentColor" strokeWidth={strokeWidth} />
      <circle cx="23.6" cy="11.4" r="1.6" stroke="currentColor" strokeWidth={strokeWidth} />
    </svg>
  );
}

/* — Pin de mapa — */
export function PinIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={base(className)}>
      <path
        d="M16 28s9.5-9.2 9.5-16.2a9.5 9.5 0 1 0-19 0C6.5 18.8 16 28 16 28Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <circle cx="16" cy="11.5" r="3.4" stroke="currentColor" strokeWidth={strokeWidth} />
    </svg>
  );
}

/* — Calendario — */
export function CalendarIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={base(className)}>
      <rect x="5" y="7" width="22" height="20" rx="2.5" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="M5 13h22M11 4.5V9M21 4.5V9" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
      <path d="M12.5 19.5 15 22l5-5" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* — Reloj — */
export function ClockIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={base(className)}>
      <circle cx="16" cy="16" r="11.5" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="M16 9.5V16l4.5 3" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* — Percha (dress code) — */
export function HangerIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={base(className)}>
      <path
        d="M16 6a2.6 2.6 0 1 0-2.6-2.6M16 6l12 9.4a2 2 0 0 1-1.2 3.6H5.2A2 2 0 0 1 4 15.4L16 6Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M8 24h16" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  );
}

/* — Sobre (regalo / lluvia de sobres) — */
export function EnvelopeIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={base(className)}>
      <rect x="4" y="8" width="24" height="17" rx="2" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="m5 10 11 8.5L27 10" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 5.5h4" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  );
}

/* — Cama (alojamiento) — */
export function BedIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={base(className)}>
      <path d="M4 24V8M4 18h24v6M4 18v-3h11v3" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="8.5" cy="12.5" r="2" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="M28 24v-3M4 24v1" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  );
}

/* — Autobús (transporte) — */
export function BusIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={base(className)}>
      <rect x="5" y="5" width="22" height="19" rx="3" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="M5 13h22M5 18h22" stroke="currentColor" strokeWidth={strokeWidth} />
      <circle cx="10" cy="24.5" r="2" stroke="currentColor" strokeWidth={strokeWidth} />
      <circle cx="22" cy="24.5" r="2" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="M9 8.5h4M19 8.5h4" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  );
}

/* — Sol (clima) — */
export function SunIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={base(className)}>
      <circle cx="16" cy="16" r="6" stroke="currentColor" strokeWidth={strokeWidth} />
      <path
        d="M16 3.5v3M16 25.5v3M3.5 16h3M25.5 16h3M7.2 7.2l2.1 2.1M22.7 22.7l2.1 2.1M24.8 7.2l-2.1 2.1M9.3 22.7l-2.1 2.1"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}

/* — Corazón — */
export function HeartIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={base(className)}>
      <path
        d="M16 26.5S5 19.6 5 12.2A6.1 6.1 0 0 1 16 8.4a6.1 6.1 0 0 1 11 3.8c0 7.4-11 14.3-11 14.3Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* — Copiar — */
export function CopyIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={base(className)}>
      <rect x="11" y="11" width="15" height="15" rx="2" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="M6 21V7a2 2 0 0 1 2-2h13" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  );
}

/* — Check — */
export function CheckIcon({ className, strokeWidth = 1.6 }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={base(className)}>
      <path d="m7 17 6 6L25 10" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* — Flecha — */
export function ArrowIcon({ className, strokeWidth = 1.5 }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={base(className)}>
      <path d="M6 16h19M18 8.5 25.5 16 18 23.5" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* — Chevron — */
export function ChevronIcon({ className, strokeWidth = 1.5 }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={base(className)}>
      <path d="m11 6 10 10L11 26" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* — Cerrar — */
export function CloseIcon({ className, strokeWidth = 1.5 }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={base(className)}>
      <path d="m8 8 16 16M24 8 8 24" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  );
}

/* — Teléfono — */
export function PhoneIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={base(className)}>
      <path
        d="M11.5 5.5 8.2 8.8a2 2 0 0 0-.4 2.3c2.7 6 7.4 10.7 13.4 13.4a2 2 0 0 0 2.3-.4l3.3-3.3-5-4.2-2.6 2.1c-2.4-1.2-4.3-3.1-5.5-5.5l2.1-2.6-4.3-5.1Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ============================================================
   Ornamentos — separadores y marcos decorativos
   ============================================================ */

/** Floreo caligráfico usado como separador de secciones. */
export function Flourish({ className = "w-40 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M4 12h74c8 0 10-7 16-7s7 12 16 12 10-12 16-12 8 7 16 7h74"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path d="M110 6.5 114 12l-4 5.5L106 12l4-5.5Z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
    </svg>
  );
}

/** Esquinas ornamentadas para marcos (4 líneas finas en "L"). */
export function CornerFrame({ className = "" }: { className?: string }) {
  const c = "absolute w-7 h-7 border-gold/80 pointer-events-none " + className;
  return (
    <>
      <span aria-hidden="true" className={`${c} top-0 left-0 border-t border-l`} />
      <span aria-hidden="true" className={`${c} top-0 right-0 border-t border-r`} />
      <span aria-hidden="true" className={`${c} bottom-0 left-0 border-b border-l`} />
      <span aria-hidden="true" className={`${c} bottom-0 right-0 border-b border-r`} />
    </>
  );
}

/** Pétalo decorativo (hero). */
export function PetalShape({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 2c4.5 3.2 6.5 7.6 5.2 12.3C15.8 19.4 13 21 12 22c-1-1-3.8-2.6-5.2-7.7C5.5 9.6 7.5 5.2 12 2Z"
        fill="currentColor"
        opacity="0.8"
      />
    </svg>
  );
}
