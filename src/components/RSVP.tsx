import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { MENU_OPTIONS, RSVP_STORAGE_KEY, WEDDING } from "../data";
import { Reveal } from "./Reveal";
import SectionHeading from "./SectionHeading";
import { ArrowIcon, CalendarIcon, CheckIcon, CornerFrame, EnvelopeIcon, HeartIcon } from "./Icons";

/* ---------- Tipos ---------- */
interface RsvpData {
  nombre: string;
  email: string;
  asistencia: "si" | "no" | "";
  acompanantes: number;
  menu: string;
  alergias: string;
  cancion: string;
}

type Errors = Partial<Record<"nombre" | "email" | "asistencia" | "menu", string>>;

const EMPTY: RsvpData = { nombre: "", email: "", asistencia: "", acompanantes: 0, menu: "", alergias: "", cancion: "" };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Valida los campos y devuelve un mapa de errores. */
function validate(d: RsvpData): Errors {
  const errs: Errors = {};
  if (d.nombre.trim().length < 3) errs.nombre = "Escribe tu nombre completo.";
  if (!EMAIL_RE.test(d.email.trim())) errs.email = "Escribe un correo válido para poder responderte.";
  if (d.asistencia === "") errs.asistencia = "Cuéntanos si podrás acompañarnos.";
  if (d.asistencia === "si" && d.menu === "") errs.menu = "Elige una opción de menú.";
  return errs;
}

/** Lee una respuesta guardada en localStorage (si existe). */
function readStored(): RsvpData | null {
  try {
    const raw = localStorage.getItem(RSVP_STORAGE_KEY);
    if (!raw) return null;
    return { ...EMPTY, ...(JSON.parse(raw) as RsvpData) };
  } catch {
    return null;
  }
}

/* ---------- Campos reutilizables ---------- */
function Label({ htmlFor, children, required }: { htmlFor: string; children: ReactNode; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-brown-deep">
      {children}
      {required && <span className="ml-1 text-gold-dark" aria-hidden="true">*</span>}
    </label>
  );
}

function FieldError({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs font-medium text-[#a4442e]">
      {msg}
    </p>
  );
}

/**
 * RSVP — confirmación de asistencia con validación en vivo,
 * persistencia en localStorage y estado de éxito animado.
 */
export default function RSVP() {
  const [data, setData] = useState<RsvpData>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "saved">("idle");
  const [saved, setSaved] = useState<RsvpData | null>(null);
  const [liveMsg, setLiveMsg] = useState("");

  /* Carga una respuesta previa al montar. */
  useEffect(() => {
    const stored = readStored();
    if (stored && stored.nombre) {
      setSaved(stored);
      setStatus("saved");
    }
  }, []);

  const set = <K extends keyof RsvpData>(key: K, value: RsvpData[K]) => {
    setData((d) => ({ ...d, [key]: value }));
    /* Limpia el error del campo al corregirlo. */
    setErrors((e) => (e[key as keyof Errors] ? { ...e, [key as keyof Errors]: undefined } : e));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(data);
    setErrors(errs);
    const keys = Object.keys(errs) as (keyof Errors)[];
    if (keys.length > 0) {
      setLiveMsg(`Hay ${keys.length} campo${keys.length > 1 ? "s" : ""} por corregir, revisa lo marcado en rojo.`);
      document.getElementById(`campo-${keys[0]}`)?.focus();
      return;
    }
    setLiveMsg("Enviando tu confirmación…");
    setStatus("sending");
    /* Simula el envío y persiste la respuesta en el dispositivo. */
    window.setTimeout(() => {
      try {
        localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(data));
      } catch {
        /* almacenamiento no disponible: la confirmación sigue en pantalla */
      }
      setSaved(data);
      setStatus("saved");
      setLiveMsg(data.asistencia === "si" ? "¡Gracias! Tu asistencia quedó confirmada." : "Gracias por avisarnos, te echaremos de menos.");
    }, 900);
  };

  const editResponse = () => {
    if (saved) setData(saved);
    setStatus("idle");
    setLiveMsg("Editando tu respuesta anterior.");
  };

  return (
    <section id="rsvp" aria-labelledby="rsvp-titulo" className="relative scroll-mt-24 overflow-hidden bg-paper py-24 sm:py-32">
      {/* Corazón en marca de agua */}
      <div className="pointer-events-none absolute left-[-120px] bottom-0 text-gold/10" aria-hidden="true">
        <HeartIcon className="h-[340px] w-[340px]" strokeWidth={0.6} />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <h2 id="rsvp-titulo" className="sr-only">
          Confirmación de asistencia
        </h2>
        <SectionHeading script="¿Nos acompañas?" title="RSVP" />

        <div className="mt-14 grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          {/* Columna informativa */}
          <Reveal variant="left" className="lg:pt-4">
            <p className="font-script text-4xl text-gold-dark">Tu presencia es el mejor regalo</p>
            <p className="mt-5 leading-relaxed text-ink-soft">
              Estamos preparando cada detalle para {WEDDING.dateLabel.toLowerCase()} y nos encantaría contar contigo. Confírmanos antes
              del <strong className="font-semibold text-ink">1 de agosto de 2026</strong> para reservarte tu lugar en la mesa.
            </p>

            <ul className="mt-9 space-y-5 text-sm text-ink">
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/60 text-gold-dark">
                  <CalendarIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-lg font-semibold">Fecha límite</p>
                  <p className="text-ink-soft">Sábado 1 de agosto de 2026</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/60 text-gold-dark">
                  <HeartIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-lg font-semibold">Acompañantes</p>
                  <p className="text-ink-soft">Puedes registrar hasta 4 invitados en tu confirmación</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/60 text-gold-dark">
                  <EnvelopeIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-lg font-semibold">¿Dudas?</p>
                  <p className="text-ink-soft">
                    Escríbenos a{" "}
                    <a href="mailto:rsvp@valentinayalejandro.mx" className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-4 transition-colors hover:text-ink">
                      rsvp@valentinayalejandro.mx
                    </a>
                  </p>
                </div>
              </li>
            </ul>
          </Reveal>

          {/* Formulario / estado de éxito */}
          <Reveal variant="right" delay={120}>
            <div className="relative border border-gold/40 bg-cream-soft p-7 shadow-[var(--shadow-soft)] sm:p-10">
              <CornerFrame />

              {/* Región de estado para lectores de pantalla */}
              <p className="sr-only" aria-live="polite">
                {liveMsg}
              </p>

              {status === "saved" && saved ? (
                /* ——— Estado de éxito ——— */
                <div className="text-center">
                  <svg viewBox="0 0 96 96" className="mx-auto h-24 w-24 text-gold-deep" aria-hidden="true">
                    <circle cx="48" cy="48" r="40" fill="none" stroke="currentColor" strokeWidth="2.5" className="draw-ring" strokeLinecap="round" transform="rotate(-90 48 48)" />
                    <path d="M30 49.5 43 62l23-26" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" className="draw-check" />
                  </svg>
                  <p className="mt-5 font-script text-5xl text-gold-dark">
                    {saved.asistencia === "si" ? "¡Nos vemos ahí!" : "Te extrañaremos"}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                    {saved.asistencia === "si"
                      ? "Tu lugar en la mesa está reservado. Guardamos tu respuesta en este dispositivo."
                      : "Gracias por avisarnos con tiempo. Brindaremos también por ti."}
                  </p>

                  {/* Resumen de la respuesta */}
                  <dl className="mx-auto mt-8 max-w-sm space-y-3 border-t border-brown/25 pt-6 text-left text-sm">
                    {[
                      ["Nombre", saved.nombre],
                      ["Correo", saved.email],
                      ["Asistencia", saved.asistencia === "si" ? "Sí asistiré" : "No podré ir"],
                      ...(saved.asistencia === "si"
                        ? ([
                            ["Acompañantes", String(saved.acompanantes)],
                            ["Menú", saved.menu || "—"],
                          ] as [string, string][])
                        : []),
                      ...(saved.cancion ? ([["Canción pedida", saved.cancion]] as [string, string][]) : []),
                    ].map(([k, v]) => (
                      <div key={k} className="flex items-baseline justify-between gap-6">
                        <dt className="shrink-0 text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-brown">{k}</dt>
                        <dd className="text-right font-medium text-ink">{v}</dd>
                      </div>
                    ))}
                  </dl>

                  <button type="button" onClick={editResponse} className="btn-ghost mt-9 px-7 py-3 text-[0.66rem] text-brown-deep">
                    Editar mi respuesta
                  </button>
                </div>
              ) : (
                /* ——— Formulario ——— */
                <form onSubmit={onSubmit} noValidate>
                  <p className="font-display text-2xl font-semibold text-ink">Confirma tu asistencia</p>
                  <p className="mt-1.5 text-xs uppercase tracking-[0.2em] text-brown">Los campos con * son obligatorios</p>

                  <div className="mt-8 space-y-7">
                    {/* Nombre */}
                    <div>
                      <Label htmlFor="campo-nombre" required>
                        Nombre completo
                      </Label>
                      <input
                        id="campo-nombre"
                        type="text"
                        autoComplete="name"
                        className="field-input"
                        placeholder="Ej. María Fernanda López"
                        value={data.nombre}
                        onChange={(e) => set("nombre", e.target.value)}
                        aria-invalid={errors.nombre ? true : undefined}
                        aria-describedby={errors.nombre ? "err-nombre" : undefined}
                      />
                      <FieldError id="err-nombre" msg={errors.nombre} />
                    </div>

                    {/* Correo */}
                    <div>
                      <Label htmlFor="campo-email" required>
                        Correo electrónico
                      </Label>
                      <input
                        id="campo-email"
                        type="email"
                        autoComplete="email"
                        className="field-input"
                        placeholder="tucorreo@ejemplo.com"
                        value={data.email}
                        onChange={(e) => set("email", e.target.value)}
                        aria-invalid={errors.email ? true : undefined}
                        aria-describedby={errors.email ? "err-email" : undefined}
                      />
                      <FieldError id="err-email" msg={errors.email} />
                    </div>

                    {/* Asistencia */}
                    <fieldset aria-describedby={errors.asistencia ? "err-asistencia" : undefined}>
                      <legend className="mb-3 text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-brown-deep">
                        ¿Contamos contigo? <span className="text-gold-dark" aria-hidden="true">*</span>
                      </legend>
                      <div className="grid grid-cols-2 gap-3">
                        {(
                          [
                            { value: "si", label: "Sí, asistiré" },
                            { value: "no", label: "No podré ir" },
                          ] as const
                        ).map((opt) => {
                          const checked = data.asistencia === opt.value;
                          return (
                            <label
                              key={opt.value}
                              className={`flex cursor-pointer items-center justify-center gap-2 border px-4 py-3.5 text-sm font-semibold transition-all duration-300 ease-out ${
                                checked
                                  ? "scale-[1.03] border-gold bg-gold text-cocoa shadow-[var(--shadow-gold)]"
                                  : "border-brown/30 bg-paper text-brown-deep hover:border-gold/60 hover:shadow-md"
                              }`}
                            >
                              <input
                                type="radio"
                                name="asistencia"
                                value={opt.value}
                                checked={checked}
                                onChange={() => set("asistencia", opt.value)}
                                className="sr-only"
                              />
                              {checked && <CheckIcon className="h-4 w-4" />}
                              {opt.label}
                            </label>
                          );
                        })}
                      </div>
                      <FieldError id="err-asistencia" msg={errors.asistencia} />
                    </fieldset>

                    {/* Campos condicionales: solo si asiste */}
                    {data.asistencia === "si" && (
                      <div className="space-y-7 border-l-2 border-gold/50 pl-5">
                        <div>
                          <Label htmlFor="campo-acompanantes">Acompañantes</Label>
                          <select
                            id="campo-acompanantes"
                            className="field-input cursor-pointer"
                            value={data.acompanantes}
                            onChange={(e) => set("acompanantes", Number(e.target.value))}
                          >
                            {[0, 1, 2, 3, 4].map((n) => (
                              <option key={n} value={n}>
                                {n === 0 ? "Solo yo" : `${n} acompañante${n > 1 ? "s" : ""}`}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <Label htmlFor="campo-menu" required>
                            Elección de menú
                          </Label>
                          <select
                            id="campo-menu"
                            className={`field-input cursor-pointer ${errors.menu ? "border-[#a4442e]" : ""}`}
                            value={data.menu}
                            onChange={(e) => set("menu", e.target.value)}
                            aria-invalid={errors.menu ? true : undefined}
                            aria-describedby={errors.menu ? "err-menu" : undefined}
                          >
                            <option value="" disabled>
                              Elige una opción
                            </option>
                            {MENU_OPTIONS.map((m) => (
                              <option key={m} value={m}>
                                {m}
                              </option>
                            ))}
                          </select>
                          <FieldError id="err-menu" msg={errors.menu} />
                        </div>

                        <div>
                          <Label htmlFor="campo-alergias">Alergias o restricciones</Label>
                          <textarea
                            id="campo-alergias"
                            rows={2}
                            className="field-input resize-none"
                            placeholder="Ej. alergia a mariscos, sin gluten…"
                            value={data.alergias}
                            onChange={(e) => set("alergias", e.target.value)}
                          />
                        </div>

                        <div>
                          <Label htmlFor="campo-cancion">Una canción que te haga bailar</Label>
                          <input
                            id="campo-cancion"
                            type="text"
                            className="field-input"
                            placeholder="La pondremos en la fiesta"
                            value={data.cancion}
                            onChange={(e) => set("cancion", e.target.value)}
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Envío */}
                  <button type="submit" disabled={status === "sending"} className="btn-gold mt-10 w-full py-4 text-xs disabled:cursor-wait disabled:opacity-70">
                    {status === "sending" ? (
                      <>
                        <span className="spinner inline-block h-4 w-4 rounded-full border-2 border-cocoa/30 border-t-cocoa" aria-hidden="true" />
                        Enviando…
                      </>
                    ) : (
                      <>
                        Enviar confirmación <ArrowIcon className="h-4 w-4" />
                      </>
                    )}
                  </button>
                  <p className="mt-4 text-center text-[0.7rem] text-brown">Tu respuesta se guarda de forma segura en este dispositivo.</p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
