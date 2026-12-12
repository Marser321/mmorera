import type { FilmLanguage } from "@/data/films/filmTypes";

/**
 * Textos de las siete muestras, en español neutro con tuteo y en inglés.
 * Cada frase sale de la web de la marca (sus films de caso en
 * src/data/films/flagships/ y sus capturas) o del film de autor de Mario;
 * se acortan para que se lean a tiempo, sin cifras ni promesas nuevas.
 */
export const SAMPLE_COPY = {
  es: {
    persona: {
      captions: [
        ["Me cuentas", "el *pedido.*"],
        ["Lo armo", "con *IA.*"],
        ["Y lo reviso", "*yo.*"],
      ],
      name: "Mario Morera",
      role: "AI Automation & Operations",
      closing: "Hablas conmigo, *lo construyo yo.*",
      url: "mmorera.agency",
    },
    reel: {
      hook: ["Una sala", "para ti."],
      hook2: ["A la hora", "que eliges."],
      process: "Sesión privada · 60 minutos",
      steps: ["Reserva", "Tu pase", "Tu sesión", "Tu progreso"],
      closing: "Tu gimnasio, *en una sola casa.*",
      cta: "Demo de marca blanca",
    },
    historia: {
      name: "La Nueva Brasil",
      place: "Punta del Este",
      first: "Cafetería de especialidad, *en Punta del Este.*",
      second: "Nunca más pagues *por un café individual.*",
      poll: { question: "¿Qué plan eliges?", options: ["LNB Start", "LNB Club"] },
      third: "Pide y retira *en 15 minutos.*",
      link: "Pedir en LNB Express",
      reply: "Enviar mensaje",
    },
    carrusel: {
      kicker: "EvoWrap · Estética automotriz",
      title: "Cuatro especialidades de estudio",
      swipe: "Desliza",
      items: [
        { title: "Tratamiento Cerámico", badge: "Protección 9H", line: "Brillo profundo y repelencia al agua." },
        { title: "Paint Protection Film", badge: "PPF autorregenerable", line: "Contra gravilla, salitre y microrrayas." },
        { title: "Color Change Wrap", badge: "Vinilos fundidos", line: "Brillo, satinado, mate o metálico." },
        { title: "Interior Boutique", badge: "Detailing y cuero", line: "Cuero hidratado y filtros UV." },
      ],
      closing: "Reinventa tu vehículo",
      cta: "Agenda tu visita",
      url: "evowrap.vercel.app",
    },
  },
  en: {
    persona: {
      captions: [
        ["You tell me", "what you *need.*"],
        ["I build it", "with *AI.*"],
        ["And I review it", "*myself.*"],
      ],
      name: "Mario Morera",
      role: "AI Automation & Operations",
      closing: "You talk to me. *I build it.*",
      url: "mmorera.agency",
    },
    reel: {
      hook: ["A room", "for you."],
      hook2: ["At the hour", "you choose."],
      process: "Private session · 60 minutes",
      steps: ["Book", "Your pass", "Your session", "Your progress"],
      closing: "Your gym, *all under one roof.*",
      cta: "White-label demo",
    },
    historia: {
      name: "La Nueva Brasil",
      place: "Punta del Este",
      first: "Specialty coffee, *in Punta del Este.*",
      second: "Never pay for *a single coffee again.*",
      poll: { question: "Which plan is yours?", options: ["LNB Start", "LNB Club"] },
      third: "Order and pick up *in 15 minutes.*",
      link: "Order on LNB Express",
      reply: "Send message",
    },
    carrusel: {
      kicker: "EvoWrap · Automotive aesthetics",
      title: "Four studio specialties",
      swipe: "Swipe",
      items: [
        { title: "Ceramic Coating", badge: "9H protection", line: "Deep gloss, extreme water repellency." },
        { title: "Paint Protection Film", badge: "Self-healing PPF", line: "Against stone chips, salt and swirls." },
        { title: "Color Change Wrap", badge: "Cast vinyls", line: "Gloss, satin, matte or metallic." },
        { title: "Interior Boutique", badge: "Detailing & leather", line: "Conditioned leather, UV filters." },
      ],
      closing: "Reinvent your vehicle",
      cta: "Book your visit",
      url: "evowrap.vercel.app",
    },
  },
} as const;

export type SampleCopy = (typeof SAMPLE_COPY)[FilmLanguage];
