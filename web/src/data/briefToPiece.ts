import type { LocalizedText } from "@/types/site";
import type { BriefToPieceItem, BriefToPieceStageId, BriefToPieceWho } from "@/types/briefToPiece";

const t = (es: string, en: string): LocalizedText => ({ es, en });
const media = "/portfolio/fabrica/casos";

const steps = [
  { stage: "brief", who: "persona", label: t("Brief", "Brief") },
  { stage: "guion", who: "ia", label: t("Guion", "Script") },
  { stage: "arte", who: "ia", label: t("Arte", "Art") },
  { stage: "revision", who: "persona", label: t("Revisión humana", "Human review") },
  { stage: "final", who: "herramienta", label: t("Pieza final", "Final piece") },
] satisfies { stage: BriefToPieceStageId; who: BriefToPieceWho; label: LocalizedText }[];

function poster(file: string, width: number, height: number, alt: LocalizedText) {
  return { src: `${media}/${file}.webp`, width, height, alt };
}

function stages(
  descriptions: Record<BriefToPieceStageId, LocalizedText>,
  artwork: BriefToPieceItem["stages"][number]["image"][],
) {
  return steps.map((step, index) => ({
    ...step,
    summary: descriptions[step.stage],
    image: artwork[index] ?? artwork[0],
  }));
}

const sushiSlides = [
  t("Sábado, 21:40. Llegaron las gyozas, pero la mesa sigue esperando los rolls.", "Saturday, 9:40 p.m. The gyoza arrived, but the table is still waiting for the rolls."),
  t("Sobremesa le avisa al mozo cuando puede marchar los platos principales.", "Sobremesa tells the server when it is time to fire the main courses."),
  t("El mozo abre la mesa y toca Marchar.", "The server opens the table and taps Fire."),
  t("La cocina recibe los rolls en su pantalla.", "The roll order shows up on the kitchen screen."),
  t("Lámina de cierre del carrusel de Marea Alta.", "Closing panel of the Marea Alta carousel."),
].map((alt, index) => poster(`marea-alta-${index + 1}`, 800, 1000, alt));

const dentalPoster = poster("atlas-dental", 756, 1344, t("Portada «¿Arriba o abajo?» con un modelo dental sobre una mesa de la clínica.", "“Upper or lower?” cover with a dental model on a clinic table."));
const gymPoster = poster("atlas-gym", 756, 1344, t("Portada «¿Cómo se ve de perfil?» con una barra y discos en un gimnasio.", "“What does it look like from the side?” cover with a barbell and plates in a gym."));
const atlasCredit = t(
  "Modelo 3D: BodyParts3D © DBCLS (CC BY 4.0) y Z-Anatomy (CC BY-SA 4.0).",
  "3D model: BodyParts3D © DBCLS (CC BY 4.0) and Z-Anatomy (CC BY-SA 4.0).",
);

export const BRIEF_TO_PIECE = [
  {
    slug: "sobremesa",
    category: t("Restaurantes", "Restaurants"),
    title: t("¿Y los rolls?", "Where are the rolls?"),
    cover: `${media}/marea-alta-fondo.webp`,
    ambient: `${media}/marea-alta-fondo.mp4`,
    reel: {
      src: `${media}/sobremesa.mp4`,
      poster: `${media}/marea-alta-reel.webp`,
      duration: 41,
      label: t("Marea Alta · reel de Sobremesa", "Marea Alta · Sobremesa reel in Spanish"),
      description: t("La mesa termina las entradas. Sobremesa avisa al mozo cuándo marchar los rolls y el pedido llega a cocina.", "The table finishes its starters. Sobremesa tells the server when to fire the rolls and the order reaches the kitchen."),
    },
    stages: stages({
      brief: t("La mesa ya comió las gyozas y sigue esperando los rolls. Nadie le avisó a cocina que podía empezar.", "The table finished its gyoza and is still waiting for the rolls. Nobody told the kitchen to start."),
      guion: t("La espera se resuelve con un aviso al mozo cuando ya puede marchar los principales.", "The wait is resolved with a prompt telling the server when to fire the main courses."),
      arte: t("La captura de la mesa deja el botón Marchar a la vista dentro de la escena.", "The table view puts the Fire button front and center in the scene."),
      revision: t("El pedido aparece en la pantalla de cocina. Ese cambio cierra la historia de la espera.", "The order appears on the kitchen screen, resolving the story that began with a wait."),
      final: t("Cinco láminas para contar la escena completa. El reel sigue el mismo pedido desde la mesa hasta cocina.", "Five slides tell the full story. The reel follows the same order from the table to the kitchen."),
    }, sushiSlides),
  },
  {
    slug: "clinicas",
    category: t("Clínicas", "Clinics"),
    title: t("¿Arriba o abajo?", "Upper or lower?"),
    cover: `${media}/clinica-fondo.webp`,
    ambient: `${media}/clinica-fondo.mp4`,
    reel: {
      src: `${media}/dental.mp4`,
      poster: dentalPoster.src,
      duration: 13,
      label: t("Dental Norte · reel del atlas", "Dental Norte · atlas reel in Spanish"),
      description: t("Una pieza corta que muestra el visor dental desde distintos ángulos.", "A short piece showing the dental viewer from different angles."),
      credit: atlasCredit,
    },
    stages: stages({
      brief: t("En consulta es más fácil explicar el plan si ambos pueden ver la zona de la que están hablando.", "It is easier to explain a treatment plan when clinician and patient can both see the area in question."),
      guion: t("Una pregunta abre la pieza: ¿estamos mirando la parte de arriba o la de abajo?", "The piece opens with one question: are we looking at the upper or lower arch?"),
      arte: t("La portada parte de un modelo físico para darle contexto al visor digital.", "The cover starts with a physical model to give the digital viewer context."),
      revision: t("El corte deja tiempo para identificar qué arcada aparece al cambiar de vista.", "The edit leaves time to identify the arch when the view changes."),
      final: t("La portada y el reel presentan el atlas de una clínica de demostración.", "The cover and reel introduce the atlas of a demo clinic."),
    }, [dentalPoster]),
  },
  {
    slug: "gimnasios",
    category: t("Gimnasios", "Gyms"),
    title: t("¿Cómo se ve de perfil?", "What does it look like from the side?"),
    cover: `${media}/gimnasio-fondo.webp`,
    ambient: `${media}/gimnasio-fondo.mp4`,
    reel: {
      src: `${media}/gimnasio.mp4`,
      poster: gymPoster.src,
      duration: 13,
      label: t("Gimnasio Premium · reel de la biblioteca 3D", "Gimnasio Premium · 3D library reel in Spanish"),
      description: t("Un ejercicio de la biblioteca se puede mirar desde distintos ángulos.", "An exercise from the library can be viewed from different angles."),
      credit: atlasCredit,
    },
    stages: stages({
      brief: t("Una foto frontal deja fuera detalles del ejercicio que se entienden al verlo de costado.", "A front-facing photo leaves out details you can see from the side."),
      guion: t("El reel hace una pregunta y la responde girando la vista del ejercicio.", "The reel asks a question and answers it by rotating the view of the exercise."),
      arte: t("La barra y los discos de la portada sitúan la pieza en la sala antes de entrar al atlas.", "The barbell and plates on the cover place the piece in the gym before it moves into the atlas."),
      revision: t("El cambio de ángulo conserva el ejercicio como punto de referencia.", "The change of angle keeps the exercise as the point of reference."),
      final: t("La pieza presenta la biblioteca 3D que acompaña las rutinas del gimnasio.", "The piece introduces the 3D library that accompanies gym workouts."),
    }, [gymPoster]),
  },
] satisfies (BriefToPieceItem & { slug: "sobremesa" | "clinicas" | "gimnasios" })[];
