/* ============================================================
   Contenido central de la boda — Valentina & Alejandro
   Toda la información editable vive en este archivo.
   ============================================================ */

/** Fotografías generadas para el sitio (tonos cálidos, dorado/crema). */
export const IMAGES = {
  hero: "https://image.qwenlm.ai/generated-images/3ecb03a7-d7cf-4677-9634-942421aee287/_result.png",
  historia1: "https://image.qwenlm.ai/generated-images/2817f688-d2c7-4884-8805-5472808503c3/_result.png",
  historia2: "https://image.qwenlm.ai/generated-images/3a51f739-674f-4c28-864a-47bcbaf67738/_result.png",
  historia3: "https://image.qwenlm.ai/generated-images/6e3e8b05-ca07-45ef-b621-0fbe258d1c44/_result.png",
  galeria1: "https://image.qwenlm.ai/generated-images/5efb584d-8150-4f78-8029-28491f3d8513/_result.png",
  galeria2: "https://image.qwenlm.ai/generated-images/d124e1f5-ca42-488c-9332-3cbdcf0189a9/_result.png",
  galeria3: "https://image.qwenlm.ai/generated-images/fcd3d140-0f70-408e-b6e1-551697620cfb/_result.png",
  galeria4: "https://image.qwenlm.ai/generated-images/195d4baa-0b38-4ccf-a4d4-2cf324a1fae9/_result.png",
  galeria5: "https://image.qwenlm.ai/generated-images/93e6b3c6-e45b-41f4-a6bd-d1eed43d9ad5/_result.png",
  galeria6: "https://image.qwenlm.ai/generated-images/07fd4f3b-edf2-44e9-88ba-64734b85fc9f/_result.png",
} as const;

/** Datos principales de la pareja y el evento. */
export const WEDDING = {
  partnerA: "Valentina",
  partnerB: "Alejandro",
  apellidoA: "Herrera",
  apellidoB: "Fuentes",
  /** Fecha local del evento: sábado 12 de septiembre de 2026, 17:00 (UTC-7). */
  dateISO: "2026-09-12T17:00:00-07:00",
  dateLabel: "Sábado 12 de septiembre de 2026",
  timeLabel: "5:00 de la tarde",
  venue: "Hacienda San Cristóbal",
  region: "Valle de Guadalupe · Baja California",
  hashtag: "#ValentinaYAlejandro",
  coordinates: { lat: 32.6554, lng: -116.6345 },
} as const;

/** Enlace de Google Maps para el iframe embebido y para indicaciones. */
export const MAP = {
  embed: `https://www.google.com/maps?q=${WEDDING.coordinates.lat},${WEDDING.coordinates.lng}&z=14&output=embed`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${WEDDING.coordinates.lat},${WEDDING.coordinates.lng}`,
  place: `https://www.google.com/maps/search/?api=1&query=${WEDDING.coordinates.lat},${WEDDING.coordinates.lng}`,
} as const;

/** Navegación principal (anclas a secciones). */
export const NAV_LINKS = [
  { id: "inicio", label: "Inicio" },
  { id: "historia", label: "Historia" },
  { id: "evento", label: "Evento" },
  { id: "galeria", label: "Galería" },
  { id: "rsvp", label: "RSVP" },
  { id: "info", label: "Info" },
  { id: "ubicacion", label: "Ubicación" },
] as const;

export interface TimelineItem {
  date: string;
  title: string;
  text: string;
  image: string;
  alt: string;
}

/** La historia de la pareja, capítulo a capítulo. */
export const TIMELINE: TimelineItem[] = [
  {
    date: "14 · Octubre · 2018",
    title: "El primer café",
    text: "Un martes cualquiera en el café de la esquina se volvió inolvidable: dos cafés fríos por hablar demasiado y la certeza silenciosa de que queríamos repetirlo todo.",
    image: IMAGES.historia1,
    alt: "Dos tazas de café sobre una mesa de madera en un café acogedor",
  },
  {
    date: "24 · Diciembre · 2025",
    title: "La pregunta",
    text: "Entre luces de invierno y con el corazón latiéndole a destiempo, Alejandro se arrodilló. Valentina dijo que sí antes de que él terminara la frase.",
    image: IMAGES.historia2,
    alt: "Mano sosteniendo una caja de anillo abierta al atardecer",
  },
  {
    date: "14 · Febrero · 2026",
    title: "La celebración",
    text: "Lo contamos con bengalas: familia y amigos brillando alrededor nuestro, brindando por lo que viene. Esa noche entendimos que el amor se multiplica cuando se comparte.",
    image: IMAGES.historia3,
    alt: "Invitados celebrando de noche con bengalas encendidas",
  },
  {
    date: "12 · Septiembre · 2026",
    title: "El gran día",
    text: "Entre viñedos y muros de adobe nos daremos el sí definitivo. Solo falta un detalle para que sea perfecto: que tú estés ahí.",
    image: IMAGES.galeria6,
    alt: "Patio de hacienda iluminado con luces colgantes al atardecer",
  },
];

export interface ScheduleItem {
  time: string;
  title: string;
  note: string;
  icon: "glass" | "rings" | "cocktail" | "dinner" | "dance" | "taco";
}

/** Orden del día durante la celebración. */
export const SCHEDULE: ScheduleItem[] = [
  { time: "4:30 PM", title: "Recepción de invitados", note: "Copa de cava y bienvenida en el jardín", icon: "glass" },
  { time: "5:00 PM", title: "Ceremonia", note: "Palabras, anillos y síes bajo el arco floral", icon: "rings" },
  { time: "6:00 PM", title: "Cóctel", note: "Vinos del Valle y bocados al atardecer", icon: "cocktail" },
  { time: "8:00 PM", title: "Cena", note: "Tres tiempos con maridaje local", icon: "dinner" },
  { time: "10:00 PM", title: "Primer baile y fiesta", note: "Que nadie guarde los pasos", icon: "dance" },
  { time: "1:00 AM", title: "Tornafiesta", note: "Taquitos de medianoche para los valientes", icon: "taco" },
];

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
}

/** Galería de momentos. */
export const GALLERY: GalleryItem[] = [
  { src: IMAGES.galeria1, alt: "Sillas blancas frente a un arco floral en el jardín", caption: "Todo listo para el sí" },
  { src: IMAGES.galeria2, alt: "Anillos de oro entrelazados sobre un libro antiguo", caption: "Dos promesas, un mismo camino" },
  { src: IMAGES.galeria3, alt: "Centro de mesa floral con velas encendidas", caption: "Luz cálida para una noche larga" },
  { src: IMAGES.galeria4, alt: "Pareja bailando al atardecer bajo luces colgantes", caption: "Nuestro primer baile, ensayado a escondidas" },
  { src: IMAGES.galeria5, alt: "Montaje de mesa elegante con cubiertos dorados", caption: "La mesa donde brindaremos contigo" },
  { src: IMAGES.galeria6, alt: "Patio de hacienda con luces cálidas al caer la noche", caption: "La hacienda al caer la tarde" },
];

/** Paleta sugerida para el código de vestimenta. */
export const DRESS_COLORS = [
  { name: "Oliva", hex: "#6B6B45" },
  { name: "Borgoña", hex: "#7A2E3B" },
  { name: "Azul noche", hex: "#2E3A55" },
  { name: "Dorado", hex: "#C9A227" },
  { name: "Champán", hex: "#EAD9B7" },
] as const;

export interface Hotel {
  name: string;
  distance: string;
  phone: string;
  note: string;
}

/** Hoteles recomendados para los invitados. */
export const HOTELS: Hotel[] = [
  { name: "Hotel Casa de Adobe", distance: "2.5 km de la hacienda", phone: "+52 646 155 2010", note: "Desayuno incluido · Código BODA-VA" },
  { name: "Viñas del Valle Boutique", distance: "4 km de la hacienda", phone: "+52 646 155 3842", note: "Spa y terraza al viñedo · 15% dto." },
  { name: "Hacienda del Río Resort", distance: "6 km de la hacienda", phone: "+52 646 155 7719", note: "Transporte compartido al evento" },
];

/** Cuenta para regalo (lluvia de sobres). */
export const GIFT_ACCOUNT = {
  bank: "Banco del Valle",
  clabe: "0123 4567 8901 2345 67",
} as const;

/** Opciones de menú del formulario RSVP. */
export const MENU_OPTIONS = ["Res al vino tinto", "Pescado del día", "Vegetariano", "Vegano"] as const;

/** Clave de almacenamiento local para las respuestas RSVP. */
export const RSVP_STORAGE_KEY = "rsvp-valentina-alejandro-2026";
