import type { LocalizedText } from "@/types/site";
import type { VideoGalleryEntry } from "@/types/briefToPiece";
import { BRIEF_TO_PIECE } from "./briefToPiece";

const t = (es: string, en: string): LocalizedText => ({ es, en });

/** El archivo de una pieza en el idioma de la página. */
export const galleryMedia = (value: string | LocalizedText, language: keyof LocalizedText) => (typeof value === "string" ? value : value[language]);

export const VIDEO_GROUPS: Record<VideoGalleryEntry["group"], LocalizedText> = {
  fabrica: t("Fábrica", "Content production"),
  "te-cargo": t("Te Cargo", "Te Cargo"),
  sobremesa: t("Sobremesa", "Sobremesa"),
  gimnasios: t("Gimnasios", "Gyms"),
  clinicas: t("Clínicas", "Clinics"),
};

export const VIDEO_GROUP_COVERS: Partial<Record<VideoGalleryEntry["group"], string>> = {
  "te-cargo": "/portfolio/te-cargo/poster.webp",
  ...Object.fromEntries(BRIEF_TO_PIECE.map(({ slug, cover }) => [slug, cover])),
};

const newMedia = "/portfolio/video-ia/nuevas";
const mesa = "/portfolio/sobremesa";

const studioReels = BRIEF_TO_PIECE.map(({ slug, title, reel }): VideoGalleryEntry => ({
  slug: `${slug}-reel`,
  group: slug,
  title,
  poster: reel.poster,
  src: reel.src,
  duration: reel.duration,
  tools: reel.description,
  label: reel.credit ? t(`${reel.label.es}. ${reel.credit.es}`, `${reel.label.en}. ${reel.credit.en}`) : reel.label,
}));

/**
 * Galería «Piezas hechas con este sistema» de /fabricas (T09): piezas sin voseo ni
 * datos de clientes. Videos comprimidos a 720p en public/portfolio/video-ia/.
 *
 * T48/T49: el trailer de la fábrica (scripts/render-trailer.ts) dura 60 s y tiene
 * versión horizontal: las pantallas anchas ven la 16:9 y el teléfono, la vertical.
 *
 * 21/11: abre «Fábrica», el reel del concepto de una fábrica de contenido con IA
 * (proyecto mmorera-films, src/fabrica). Se suman los films de producto de te_Cargo
 * y el de gimnasios, y sale «Encuadre vertical», que bajaba el nivel. Los films
 * con narración hablan en español; la página en inglés lo avisa en el rótulo.
 * Versión 3 del reel: tres marcas inventadas (Filo, Lustre y Rumbo) con cinemáticas
 * propias que no se habían usado, y sin material de clientes.
 */
export const VIDEO_GALLERY: VideoGalleryEntry[] = [
  {
    slug: "fabrica-una-toma",
    group: "fabrica",
    title: t("Fábrica · una toma, todo tu contenido", "Fábrica · one take, all your content"),
    src: "/portfolio/video-ia/fabrica-una-toma.mp4",
    poster: "/portfolio/video-ia/fabrica-una-toma-poster.webp",
    landscape: { src: "/portfolio/video-ia/fabrica-una-toma-16x9.mp4", poster: "/portfolio/video-ia/fabrica-una-toma-16x9-poster.webp" },
    duration: 114.5,
    tools: t("Remotion y Claude: el editor animado en código, tres marcas de ejemplo y el enjambre de IA que calibra cada pieza, con narrador y música", "Remotion and Claude: the editor animated in code, three sample brands and the AI swarm that calibrates every piece, with narration and music"),
    label: t("Concepto de producto · pieza propia", "Product concept · own piece · narrated in Spanish"),
  },
  {
    slug: "fabrica-trailer",
    group: "fabrica",
    title: t("Una toma, todas las piezas", "One take, every piece"),
    src: t("/portfolio/video-ia/fabrica-trailer-es.mp4", "/portfolio/video-ia/fabrica-trailer-en.mp4"),
    poster: t("/portfolio/video-ia/fabrica-trailer-es-poster.webp", "/portfolio/video-ia/fabrica-trailer-en-poster.webp"),
    landscape: {
      src: t("/portfolio/video-ia/fabrica-trailer-es-16x9.mp4", "/portfolio/video-ia/fabrica-trailer-en-16x9.mp4"),
      poster: t("/portfolio/video-ia/fabrica-trailer-es-16x9-poster.webp", "/portfolio/video-ia/fabrica-trailer-en-16x9-poster.webp"),
    },
    duration: 60,
    tools: t("Remotion y Claude: reencuadre, subtítulos, color, siete estilos y música, todo en código", "Remotion and Claude: reframing, captions, color, seven styles and music, all in code"),
    label: t("Pieza propia · editada en código", "Own piece · edited in code"),
  },
  {
    slug: "te-cargo-trailer",
    group: "te-cargo",
    title: t("Te Cargo · Tráiler de producto", "Te Cargo · Product trailer"),
    src: `${newMedia}/te-cargo-trailer-v.mp4`,
    poster: `${newMedia}/te-cargo-trailer-v.webp`,
    captions: `${newMedia}/te-cargo-trailer-v.vtt`,
    duration: 38,
    landscape: { src: `${newMedia}/te-cargo-trailer-h.mp4`, poster: `${newMedia}/te-cargo-trailer-h.webp`, duration: 70, captions: `${newMedia}/te-cargo-trailer-h.vtt` },
    tools: t("La red de carga, el directorio y los recorridos del conductor y del anfitrión.", "The charging network, directory, and driver and host journeys."),
    label: t("Tráiler con narración", "Trailer narrated in Spanish"),
  },
  {
    slug: "te-cargo-por-dentro",
    group: "te-cargo",
    title: t("te_Cargo, por dentro", "te_Cargo, inside"),
    src: "/portfolio/video-ia/te-cargo-por-dentro.mp4",
    poster: "/portfolio/video-ia/te-cargo-por-dentro-poster.webp",
    landscape: { src: "/portfolio/video-ia/te-cargo-por-dentro-16x9.mp4", poster: "/portfolio/video-ia/te-cargo-por-dentro-16x9-poster.webp" },
    duration: 74,
    tools: t("Remotion: una reserva real recorre la plataforma, con música", "Remotion: a real booking travels through the platform, with music"),
    label: t("Film de producto · te_Cargo", "Product film · te_Cargo · in Spanish"),
  },
  {
    slug: "te-cargo-inversores",
    group: "te-cargo",
    title: t("te_Cargo, para inversores", "te_Cargo, for investors"),
    src: "/portfolio/video-ia/te-cargo-inversores.mp4",
    poster: "/portfolio/video-ia/te-cargo-inversores-poster.webp",
    landscape: { src: "/portfolio/video-ia/te-cargo-inversores-16x9.mp4", poster: "/portfolio/video-ia/te-cargo-inversores-16x9-poster.webp" },
    duration: 74,
    tools: t("Remotion: la propuesta, los paneles y la app, con narradora y música", "Remotion: the proposal, dashboards and app, with narration and music"),
    label: t("Film de producto · te_Cargo", "Product film · te_Cargo · narrated in Spanish"),
  },
  {
    slug: "te-cargo-reservar",
    group: "te-cargo",
    title: t("Reservar un cargador", "Book a charger"),
    src: `${newMedia}/te-cargo-reservar.mp4`,
    poster: `${newMedia}/te-cargo-reservar.webp`,
    duration: 62,
    tools: t("Buscar un punto compatible, elegir el horario y confirmar la reserva.", "Find a compatible charge point, choose a time, and confirm the booking."),
    label: t("Tutorial con narración", "Tutorial narrated in Spanish"),
  },
  {
    slug: "te-cargo-publicar",
    group: "te-cargo",
    title: t("Publicar un punto de carga", "List a charge point"),
    src: `${newMedia}/te-cargo-publicar.mp4`,
    poster: `${newMedia}/te-cargo-publicar.webp`,
    duration: 63,
    tools: t("El recorrido del anfitrión para poner su cargador a disposición.", "The host’s process for making a charger available."),
    label: t("Tutorial con narración", "Tutorial narrated in Spanish"),
  },
  ...studioReels,
  {
    slug: "sobremesa-cada-local",
    group: "sobremesa",
    title: t("Sobremesa · Cada local, su película", "Sobremesa · A film for every venue"),
    src: `${mesa}/cada-local.mp4`,
    poster: `${mesa}/cada-local.webp`,
    duration: 25,
    tools: t("Once conceptos de restaurante con su propia carta, ambiente y puesta en escena.", "Eleven restaurant concepts with their own menus, settings, and visual direction."),
    label: t("Montaje de las demos", "Demo montage"),
  },
  ...[
    { slug: "casa-bruma", name: "Casa Bruma", duration: 6.83, note: t("La pesca y la cocina de un local sobre la costa.", "Seafood and cooking at a coastal restaurant.") },
    { slug: "fuegos", name: "Fuegos del Puerto", duration: 3.42, note: t("El fuego y la parrilla marcan el ritmo de la portada.", "Fire and the grill set the pace for the restaurant website.") },
    { slug: "salvia", name: "Salvia", duration: 3.42, note: t("Una escena de la portada del local.", "A scene from the restaurant website.") },
  ].map<VideoGalleryEntry>(({ slug, name, duration, note }) => ({
    slug: `sobremesa-${slug}`,
    group: "sobremesa",
    title: t(`${name} · La cinemática`, `${name} · The short film`),
    src: `${mesa}/cine/restaurante-${slug}.mp4`,
    poster: `${mesa}/cine/restaurante-${slug}.webp`,
    format: "landscape",
    duration,
    tools: note,
    label: t("Cinemática del local de ejemplo", "Short film for a demo restaurant"),
  })),
  {
    slug: "sobremesa-fuegos-reserva",
    group: "sobremesa",
    title: t("Fuegos del Puerto · Una mesa para seis", "Fuegos del Puerto · A table for six"),
    src: `${newMedia}/mesa-fuegos-reserva.mp4`,
    poster: `${newMedia}/mesa-fuegos-reserva.webp`,
    duration: 30,
    tools: t("Recepción comprueba si hay sitio para una mesa de seis.", "The front desk checks availability for a table of six."),
    label: t("Reel de Sobremesa · datos de ejemplo", "Sobremesa reel · sample data"),
  },
  {
    slug: "sobremesa-bruma-recepcion",
    group: "sobremesa",
    title: t("Casa Bruma · ¿Quién sigue por llegar?", "Casa Bruma · Who’s arriving next?"),
    src: `${newMedia}/mesa-bruma-recepcion.mp4`,
    poster: `${newMedia}/mesa-bruma-recepcion.webp`,
    duration: 30,
    tools: t("Recepción distingue quién llegó y qué reservas todavía espera.", "The front desk sees who has arrived and which bookings are still due."),
    label: t("Reel de Sobremesa · datos de ejemplo", "Sobremesa reel · sample data"),
  },
  {
    slug: "una-sola-casa",
    group: "gimnasios",
    title: t("Una sola casa · gimnasios", "One home · gyms"),
    src: "/portfolio/video-ia/una-sola-casa.mp4",
    poster: "/portfolio/video-ia/una-sola-casa-poster.webp",
    landscape: { src: "/demos/gimnasios/film.mp4", poster: "/demos/gimnasios/film.webp" },
    duration: 88,
    tools: t("Remotion: la plataforma para gimnasios contada por dentro, con narrador y música", "Remotion: the gym platform told from the inside, with narration and music"),
    label: t("Demo de marca blanca · datos de ejemplo", "White-label demo · sample data · narrated in Spanish"),
  },
];
