import { type ReactNode, type CSSProperties, useState } from "react";
import { useInView } from "../hooks";

interface RevealProps {
  children: ReactNode;
  /** Retraso de la transición en ms (para escalonar elementos). */
  delay?: number;
  /** Dirección de entrada: por defecto desde abajo. */
  variant?: "up" | "left" | "right" | "scale";
  className?: string;
  as?: "div" | "section" | "li" | "figure" | "article" | "span";
  style?: CSSProperties;
}

/**
 * Reveal — envuelve contenido y lo revela con una transición suave
 * cuando entra al viewport (Intersection Observer, una sola vez).
 */
export function Reveal({ children, delay = 0, variant = "up", className = "", as = "div", style }: RevealProps) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const Tag = as as "div";
  const variantClass = variant === "up" ? "" : `from-${variant}`;

  return (
    <Tag
      ref={ref}
      className={`reveal ${variantClass} ${inView ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </Tag>
  );
}

/**
 * MaskText — revelado con máscara de línea, ideal para títulos:
 * el texto emerge desde dentro de un recorte horizontal.
 */
export function MaskText({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const [ref, inView] = useInView<HTMLSpanElement>();
  return (
    <span ref={ref} className={`mask ${inView ? "is-visible" : ""} ${className}`}>
      <span className="mask-inner" style={{ transitionDelay: `${delay}ms` }}>
        {children}
      </span>
    </span>
  );
}

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  /** aspect-ratio CSS para reservar espacio y evitar saltos de layout. */
  ratio?: string;
  eager?: boolean;
}

/**
 * SmartImage — imagen con estado de carga: skeleton shimmer hasta que
 * termina de descargar y fundido suave de entrada. Reserva espacio con
 * aspect-ratio para evitar saltos de layout (buen CLS en Lighthouse).
 */
export function SmartImage({ src, alt, className = "", imgClassName = "", ratio = "3 / 4", eager = false }: SmartImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#ece0cb] ${className}`} style={{ aspectRatio: ratio }}>
      {!loaded && !failed && <div className="absolute inset-0 skeleton" aria-hidden="true" />}
      {failed ? (
        <div className="absolute inset-0 flex items-center justify-center p-6 text-center text-sm italic text-brown/70" role="img" aria-label={alt}>
          {alt}
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            loaded ? "opacity-100" : "opacity-0"
          } ${imgClassName}`}
        />
      )}
    </div>
  );
}
