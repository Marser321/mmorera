import type { LocalizedText } from "@/types/site";

export interface StudioScreening {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  poster: string;
  width: number;
  height: number;
  seconds: number;
  video?: string;
  href?: string;
  captions?: Partial<LocalizedText>;
}

const media = "/portfolio/servicios-estudio";

/** Copias web completas de las películas horizontales de «Propuestas en video / 1 · Muestras mías / Porfolio». */
export const studioScreenings: StudioScreening[] = [
  {
    id: "estudio-guiones",
    title: { es: "Estudio de guiones con IA", en: "AI script studio" },
    description: {
      es: "De una pregunta a un guion de reel. El equipo reúne fuentes, revisa qué puede afirmar y aprueba la versión que sale. Desarrollado para AD Media Solution.",
      en: "Follow a question as it becomes a reel script. The team gathers sources, checks the claims and signs off on the final version. Built for AD Media Solution. Film in Spanish.",
    },
    href: "https://drive.google.com/file/d/1FYz07vy7dJYTc_wg_Pg9RGgmyuCWGdPG/view",
    poster: `${media}/estudio-guiones.webp`,
    video: `${media}/estudio-guiones.mp4`,
    captions: { es: `${media}/estudio-guiones.es.vtt`, en: `${media}/estudio-guiones.en.vtt` },
    width: 1280,
    height: 720,
    seconds: 100,
  },
  {
    id: "agency-studio",
    title: { es: "Agency Studio", en: "Agency Studio" },
    description: {
      es: "El equipo de AD Media Solution parte de una grabación, compara propuestas de edición y pide cambios en el segundo exacto antes de aprobar el reel.",
      en: "The AD Media Solution team starts with a recording, reviews proposed edits and leaves feedback at the exact moment a reel needs a change. Film in Spanish.",
    },
    href: "https://drive.google.com/file/d/1CBZoPIyXyIzHNzT_cgHRAf8DPYDhnCXE/view",
    poster: `${media}/agency-studio.webp`,
    video: `${media}/agency-studio.mp4`,
    captions: { es: `${media}/agency-studio.es.vtt`, en: `${media}/agency-studio.en.vtt` },
    width: 1280,
    height: 720,
    seconds: 86,
  },
  {
    id: "fabrica-de-contenido",
    title: { es: "Fábrica de contenido", en: "Content production studio" },
    description: {
      es: "Una barbería, un lavadero y una agencia de viajes necesitan piezas distintas. Este concepto muestra cómo una misma mesa de edición prepara reels y carruseles con la voz de cada marca.",
      en: "A barbershop, a car detailer and a travel brand each need a different story. This concept shows how one editing desk produces reels and carousels in each brand’s voice. Film in Spanish.",
    },
    href: "https://drive.google.com/file/d/1opw6GK2DxnHqpJ9V5QoJy6ZkT6VepjFL/view",
    poster: `${media}/fabrica-de-contenido.webp`,
    video: "/portfolio/video-ia/fabrica-una-toma-16x9.mp4",
    captions: { es: `${media}/fabrica-de-contenido.es.vtt`, en: `${media}/fabrica-de-contenido.en.vtt` },
    width: 1280,
    height: 720,
    seconds: 114.5,
  },
  {
    id: "crm-a-medida",
    title: { es: "CRM para un lavadero", en: "A car wash CRM" },
    description: {
      es: "Un cliente escribe cuando el lavadero ya cerró. La demo sigue su turno, el trabajo del equipo y el mensaje de seguimiento después del servicio.",
      en: "A customer messages a car wash after closing time. Follow their booking through the team’s workboard and the follow-up after the service. Film in Spanish.",
    },
    href: "https://drive.google.com/file/d/1ka4kg-JrzyDq2QIBhrtEw20ghi3W35DI/view",
    poster: `${media}/crm-a-medida.webp`,
    video: `${media}/crm-a-medida.mp4`,
    captions: { es: `${media}/crm-a-medida.es.vtt`, en: `${media}/crm-a-medida.en.vtt` },
    width: 1280,
    height: 720,
    seconds: 83,
  },
];
