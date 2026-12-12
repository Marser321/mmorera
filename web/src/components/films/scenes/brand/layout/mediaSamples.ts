import { safeArea, type Box, type FilmFormatName } from "@/lib/filmLayout";

/**
 * Datos de ejemplo de las escenas de medios (puro): los usan las demos del
 * laboratorio y los tests de geometría, así se verifica exactamente lo que se
 * ve. Los medios son de los productos propios (Sobremesa, Oficio y el gimnasio),
 * con su medida nativa; los textos son de ejemplo y las demos los rotulan como tales.
 */

export const MEDIA_ASSETS = {
  plate: { src: "/portfolio/sobremesa/mesas.mp4", w: 1280, h: 720, fps: 30, seconds: 12.7 },
  platePoster: "/portfolio/sobremesa/mesas.webp",
  plateAlt: { src: "/portfolio/gimnasio-premium/comunidad.mp4", w: 960, h: 540, fps: 24, seconds: 12.29 },
  plateAltPoster: "/portfolio/gimnasio-premium/comunidad.webp",
  still1: { src: "/portfolio/oficio/fachada-cerrada.webp", w: 1280, h: 720 },
  still2: { src: "/portfolio/sobremesa/fuegos.webp", w: 1280, h: 720 },
  still3: { src: "/portfolio/gimnasio-premium/sala.webp", w: 1280, h: 720 },
  shot1: { src: "/portfolio/gallery/oficio/web-mobile.webp", w: 600, h: 1298 },
  shot2: { src: "/portfolio/gallery/oficio/operacion-mobile.webp", w: 600, h: 1298 },
  shot3: { src: "/portfolio/gallery/oficio/caja-mobile.webp", w: 600, h: 1298 },
  siteCapture: { src: "/portfolio/gallery/oficio/caja-desktop.webp", w: 1440, h: 900 },
  siteReel: { src: "/portfolio/oficio/teaser.mp4", w: 1280, h: 720, fps: 30, seconds: 14 },
  siteReelPoster: "/portfolio/oficio/fachada-abierta.webp",
} as const;

export const MEDIA_SAMPLE_LABEL = { es: "Datos de ejemplo", en: "Sample data" } as const;

export type MediaLanguage = keyof typeof MEDIA_SAMPLE_LABEL;

export type MediaSample = {
  plateCaption: { kicker?: string; text: string };
  beats: Array<{ kicker?: string; text: string }>;
  formula: { kicker?: string; text: string };
  mechanism: Array<{ title: string; body?: string }>;
  steps: string[];
  phoneSteps: string[];
};

export const MEDIA_SAMPLES: Record<MediaLanguage, MediaSample> = {
  es: {
    plateCaption: { kicker: "La llegada", text: "La mesa está lista antes de que llegues." },
    beats: [
      { kicker: "El titular", text: "Tu restaurante, con la reserva y la *comanda* en el mismo lugar." },
      { kicker: "La casa", text: "Cada local es distinto.\nSu carta necesita *contexto*." },
      { kicker: "La confianza", text: "Precios claros y una carta en tu idioma." },
      { text: "El servicio define la *tecnología*." },
    ],
    formula: { kicker: "La regla de la casa", text: "Lo que se pide en la mesa llega a la *cocina*." },
    mechanism: [
      { title: "Recibir una reserva", body: "El cliente elige el servicio y el horario en la web del negocio." },
      { title: "Repartir el trabajo", body: "Recepción ve quién llega y qué profesional lo atiende." },
      { title: "Cerrar el día", body: "En el mostrador se registran los cobros y se cuadra la caja." },
    ],
    steps: ["Día", "Hora", "Tus datos"],
    phoneSteps: ["Elige el día", "Elige la hora", "Tus datos"],
  },
  en: {
    plateCaption: { kicker: "Arrival", text: "The table is ready before you arrive." },
    beats: [
      { kicker: "The headline", text: "Your restaurant, with bookings and *orders* in one place." },
      { kicker: "The house", text: "Every venue is different.\nIts menu needs *context*." },
      { kicker: "The trust", text: "Clear prices and a menu in your language." },
      { text: "Service shapes the *technology*." },
    ],
    formula: { kicker: "House rule", text: "What's ordered at the table reaches the *kitchen*." },
    mechanism: [
      { title: "Take a booking", body: "Customers choose a service and time on the business website." },
      { title: "Assign the work", body: "Reception sees each arrival and who will look after them." },
      { title: "Close the day", body: "The front desk records payments and balances the till." },
    ],
    steps: ["Day", "Time", "Your details"],
    phoneSteps: ["Pick a day", "Pick a time", "Your details"],
  },
};

/** Rutas reales que muestran las barras de los navegadores de ejemplo. */
export const MEDIA_URLS = {
  oficio: { host: "oficio.mmorera.agency", path: "/" },
  sobremesa: { host: "mesa.mmorera.agency", path: "/" },
} as const;

/** Caja de las demos: la zona útil menos una banda al pie para el rótulo "Datos de ejemplo". */
export function mediaDemoFrame(format: FilmFormatName) {
  const safe = safeArea(format);
  const badgeH = format === "portrait" ? 40 : 32;
  const gap = format === "portrait" ? 24 : 18;
  return {
    box: { ...safe, h: safe.h - badgeH - gap } as Box,
    badge: { left: safe.x, top: safe.y + safe.h - badgeH, fontSize: format === "portrait" ? 19 : 14 },
  };
}

/**
 * Cajas con las que se prueba cada escena: la zona útil entera, la de la
 * demo y una más baja (como cuando el film pone un título arriba).
 */
export function mediaTestBoxes(format: FilmFormatName): Box[] {
  const safe = safeArea(format);
  const titled = format === "portrait" ? 300 : 170;
  return [safe, mediaDemoFrame(format).box, { ...safe, y: safe.y + titled, h: safe.h - titled }];
}
