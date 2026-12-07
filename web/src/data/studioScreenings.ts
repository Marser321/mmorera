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
    id: "clinica-dental",
    title: { es: "Clínica dental", en: "Dental clinic" },
    description: {
      es: "El paciente pregunta cuánto le falta. La demo muestra su plan sobre la boca en 3D, y el presupuesto y los cobros en la misma ficha. Datos de ejemplo.",
      en: "A patient asks how much treatment is left. The demo shows their plan on a 3D mouth, with quotes and payments in the same record. Sample data. Film in Spanish.",
    },
    href: "https://drive.google.com/file/d/1lUoeifQpV_wcJs4CrIHU4a1X9pe_QJbx/view",
    poster: `${media}/clinica-dental.webp`,
    video: `${media}/clinica-dental.mp4`,
    captions: { es: `${media}/clinica-dental.es.vtt`, en: `${media}/clinica-dental.en.vtt` },
    width: 1280,
    height: 720,
    seconds: 60,
  },
  {
    id: "clinica-estetica",
    title: { es: "Clínica estética", en: "Aesthetic clinic" },
    description: {
      es: "Las sesiones de cada zona, marcadas sobre el cuerpo en 3D. Recepción ve quién llegó y cada profesional, sus pacientes del día. Datos de ejemplo.",
      en: "Sessions for each area, marked on a 3D body. The front desk sees who arrived and each practitioner sees today’s patients. Sample data. Film in Spanish.",
    },
    href: "https://drive.google.com/file/d/1xOLgEzr205ShkcAQPQwgP6rkGRP_t0xr/view",
    poster: `${media}/clinica-estetica.webp`,
    video: `${media}/clinica-estetica.mp4`,
    captions: { es: `${media}/clinica-estetica.es.vtt`, en: `${media}/clinica-estetica.en.vtt` },
    width: 1280,
    height: 720,
    seconds: 60,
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
