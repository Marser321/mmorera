import type { Localized } from "./films/filmTypes";
import type { Family } from "./techStack";
import { STILL_SIZE } from "./films/flagships/slugs";

/**
 * Qué caso demuestra cada familia de capacidades de /estudio. Si el caso tiene
 * film insignia, se enlaza al capítulo donde se ve (`#film-<capítulo>`) y se
 * usa un cuadro del film; si no, una imagen del caso. Solo lo que los films,
 * sus dossiers y las fichas publicadas sostienen: nunca casos que no tienen la
 * capacidad.
 *
 * Desde el 12/12 no se citan los proyectos hechos para AD Media Solution
 * (central #122): las familias se apoyan en los productos y demos propios.
 *
 * La usan el panel de cada familia en /estudio, los films cortos por
 * capacidad y los "Casos parecidos" de cada página de caso.
 */
export type CapabilityCase = {
  slug: string;
  /** Capítulo del film insignia del caso. Sin film, no hay capítulo. */
  chapter?: string;
  /** Cuadro fijo del film que lo ilustra (public/portfolio/films/<slug>/<still>-<idioma>.jpg). */
  still?: "og" | "hero";
  /** Para un caso sin film insignia: la imagen que lo ilustra. */
  image?: { src: string; w: number; h: number };
  line: Localized;
};

const OFICIO = { src: "/portfolio/oficio/fachada-abierta.webp", w: 1600, h: 900 };
const SOBREMESA = { src: "/portfolio/sobremesa/poster.webp", w: 1280, h: 720 };
const TE_CARGO = { src: "/portfolio/te-cargo/poster.webp", w: 1280, h: 720 };
const GIMNASIO = { src: "/portfolio/gimnasio-premium/comunidad.webp", w: 1280, h: 720 };
const VESPERA = { src: "/portfolio/trailers/vespera-poster.jpg", w: 1280, h: 720 };
const AUREA = { src: "/portfolio/clinica-aurea/plan.jpg", w: 1440, h: 900 };
const DENTAL = { src: "/portfolio/dental-norte/plan.jpg", w: 1440, h: 900 };
const TIENDA_3D = { src: "/portfolio/tienda-3d-plus/portada.jpg", w: 1440, h: 900 };
const DENTAL_WEB = { src: "/portfolio/dental-norte/portada.jpg", w: 1440, h: 900 };

export const CAPABILITY_CASES: Record<Family, CapabilityCase[]> = {
  AI: [
    { slug: "new-brothers-barberia", chapter: "product", still: "hero", line: { es: "New Brothers: un asistente con base de conocimiento dentro del CRM.", en: "New Brothers: an assistant with a knowledge base inside the CRM." } },
    { slug: "vespera", image: VESPERA, line: { es: "Vespera: escenas generadas con IA, dirigidas como un vuelo que se recorre con el scroll.", en: "Vespera: AI-generated scenes, directed as a flight you scroll through." } },
    { slug: "tienda-3d-plus", image: TIENDA_3D, line: { es: "3D Plus: escenas generadas con IA para cada capítulo de la tienda.", en: "3D Plus: AI-generated scenes for each chapter of the store." } },
  ],
  Automation: [
    { slug: "oficio", image: OFICIO, line: { es: "Oficio: desde la agenda salen confirmaciones y recordatorios.", en: "Oficio: the schedule sends confirmations and reminders." } },
    { slug: "sobremesa", image: SOBREMESA, line: { es: "Sobremesa: lo que elige el comensal llega a la cocina como comanda.", en: "Sobremesa: what the guest chooses reaches the kitchen as an order." } },
    { slug: "clinica-aurea", image: AUREA, line: { es: "Clínica Áurea: un recordatorio para volver que no nombra el tratamiento.", en: "Clínica Áurea: a reminder to come back that doesn't name the treatment." } },
  ],
  Backend: [
    { slug: "new-brothers-barberia", chapter: "constraints", still: "hero", line: { es: "New Brothers: 26 tablas con seguridad por fila y 4 roles.", en: "New Brothers: 26 tables with row-level security and 4 roles." } },
    { slug: "oficio", image: OFICIO, line: { es: "Oficio: cada negocio activa los módulos que usa, sobre TypeScript, Fastify y PostgreSQL.", en: "Oficio: each business turns on the modules it uses, on TypeScript, Fastify and PostgreSQL." } },
    { slug: "dental-norte", image: DENTAL, line: { es: "Dental Norte: el plan se guarda pieza por pieza, con la numeración FDI.", en: "Dental Norte: the plan is stored tooth by tooth, with FDI numbering." } },
  ],
  Web: [
    { slug: "evowrap", chapter: "selector", still: "hero", line: { es: "EvoWrap: configurador 3D de acabados sobre el vehículo.", en: "EvoWrap: a 3D finish configurator on the vehicle." } },
    { slug: "autohub-360", chapter: "tour", still: "hero", line: { es: "AutoHub 360: el interior del auto en 360°, con puntos para explorar.", en: "AutoHub 360: the car's interior in 360°, with points to explore." } },
    { slug: "dental-norte", image: DENTAL_WEB, line: { es: "Dental Norte: la web explica cada tratamiento y lleva a pedir la visita.", en: "Dental Norte: the site explains each treatment and leads to booking a visit." } },
    { slug: "vespera", image: VESPERA, line: { es: "Vespera: la portada es un vuelo que se recorre con el scroll.", en: "Vespera: the home page is a flight you scroll through." } },
  ],
  Commerce: [
    { slug: "tienda-3d-plus", image: TIENDA_3D, line: { es: "3D Plus: colección, pedido a medida en cuatro pasos y retiro en dos locales.", en: "3D Plus: a collection, four-step custom orders and pickup at two locations." } },
    { slug: "lnb-saas", chapter: "builder", still: "hero", line: { es: "La Nueva Brasil: tortas por capas, pedidos express y la suscripción LNB Pass.", en: "La Nueva Brasil: layered cakes, express orders and the LNB Pass subscription." } },
    { slug: "doge-sm", chapter: "tiers", still: "hero", line: { es: "DOGE.S.M: membresías en 3 niveles y una tienda de insumos.", en: "DOGE.S.M: 3-tier memberships and a supplies store." } },
    { slug: "punta-360", chapter: "workflow", still: "hero", line: { es: "Punta 360: planes de suscripción para agentes y agencias.", en: "Punta 360: subscription plans for agents and agencies." } },
  ],
  Marketing: [
    { slug: "punta-360", chapter: "comparison", still: "og", line: { es: "Punta 360: el comparador de foto de celular frente a producción editorial.", en: "Punta 360: a phone-photo versus editorial-production comparator." } },
    { slug: "te-cargo", image: TE_CARGO, line: { es: "Te Cargo: una landing de producto con su tráiler, aparte del directorio público.", en: "Te Cargo: a product landing page with its trailer, separate from the public directory." } },
  ],
  CRM: [
    { slug: "new-brothers-barberia", chapter: "product", still: "hero", line: { es: "New Brothers: agenda, clientes, caja y liquidaciones en un solo panel.", en: "New Brothers: schedule, clients, cash and payouts in one panel." } },
    { slug: "oficio", image: OFICIO, line: { es: "Oficio: los mensajes de la web y de WhatsApp llegan a una bandeja común.", en: "Oficio: website and WhatsApp messages reach a shared inbox." } },
    { slug: "clinica-aurea", image: AUREA, line: { es: "Clínica Áurea: el plan de cada paciente, con presupuesto en cuotas y consentimiento de datos.", en: "Clínica Áurea: each patient's plan, with instalment quotes and data consent." } },
  ],
  Media: [
    { slug: "dental-norte", image: DENTAL, line: { es: "Dental Norte: la boca en 3D, con cada diente numerado.", en: "Dental Norte: the mouth in 3D, with every tooth numbered." } },
    { slug: "gimnasio-premium", image: GIMNASIO, line: { es: "Gimnasio Premium: el mapa de la rutina muestra en el cuerpo las zonas que trabaja cada ejercicio.", en: "Premium Gym: the workout map shows on the body the areas each exercise targets." } },
    { slug: "hub-profesional-ai", chapter: "switcher", still: "hero", line: { es: "Hub Profesional: seis rubros, cada uno con su paleta y sus titulares.", en: "Hub Profesional: six fields, each with its own palette and headlines." } },
  ],
  Infrastructure: [
    { slug: "new-brothers-barberia", chapter: "constraints", still: "og", line: { es: "New Brothers: Next.js y Supabase con seguridad por fila.", en: "New Brothers: Next.js and Supabase with row-level security." } },
    { slug: "tienda-3d-plus", image: TIENDA_3D, line: { es: "3D Plus: una tienda con su propio dominio, sobre el mismo sistema que Oficio.", en: "3D Plus: a store on its own domain, running on the same system as Oficio." } },
    { slug: "oficio", image: OFICIO, line: { es: "Oficio: seis rubros de ejemplo, cada uno con su web, sobre la misma base.", en: "Oficio: six example trades, each with its own website, on the same base." } },
  ],
};

/** La imagen que ilustra un momento: el cuadro de su film o la imagen del caso. */
export function capabilityImage(entry: CapabilityCase, language: "es" | "en"): { src: string; w: number; h: number } {
  if (entry.image) return entry.image;
  const still = entry.still ?? "hero";
  return { src: `/portfolio/films/${entry.slug}/${still}-${language}.jpg`, ...STILL_SIZE[still] };
}

/** Familias que demuestra un caso. */
export function capabilitiesOf(slug: string): Family[] {
  return (Object.keys(CAPABILITY_CASES) as Family[]).filter((family) => CAPABILITY_CASES[family].some((entry) => entry.slug === slug));
}

/** Casos que comparten familias con `slug`, los que más comparten primero. */
export function relatedCases(slug: string, limit = 3): Array<{ slug: string; shared: Family[] }> {
  const own = new Set(capabilitiesOf(slug));
  const scores = new Map<string, Family[]>();
  for (const family of own) {
    for (const entry of CAPABILITY_CASES[family]) {
      if (entry.slug === slug) continue;
      const shared = scores.get(entry.slug) ?? [];
      if (!shared.includes(family)) shared.push(family);
      scores.set(entry.slug, shared);
    }
  }
  const related = [...scores.entries()].map(([other, shared]) => ({ slug: other, shared })).sort((a, b) => b.shared.length - a.shared.length);
  // Si comparte poco, se completa con casos de otras familias (sin repetir).
  if (related.length < limit) {
    for (const family of Object.keys(CAPABILITY_CASES) as Family[]) {
      for (const entry of CAPABILITY_CASES[family]) {
        if (entry.slug !== slug && !related.some((item) => item.slug === entry.slug)) related.push({ slug: entry.slug, shared: [family] });
      }
    }
  }
  return related.slice(0, limit);
}
