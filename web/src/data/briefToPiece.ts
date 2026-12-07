import type { LocalizedText } from "@/types/site";
import type { BriefToPieceItem, BriefToPieceStage, BriefToPieceStageId, BriefToPieceWho } from "@/types/briefToPiece";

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
  artwork: BriefToPieceStage["image"][],
): BriefToPieceStage[] {
  return steps.map((step, index) => ({
    ...step,
    summary: descriptions[step.stage],
    image: artwork[index],
  }));
}

const sushiSlides = [
  t("Sábado, 21:40. Llegaron las gyozas, pero la mesa sigue esperando los rolls.", "Saturday, 9:40 p.m. The gyoza arrived, but the table is still waiting for the rolls."),
  t("Sobremesa le avisa al mozo cuando puede marchar los platos principales.", "Sobremesa tells the server when it is time to fire the main courses."),
  t("El mozo abre la mesa y toca Marchar.", "The server opens the table and taps Fire."),
  t("La cocina recibe los rolls en su pantalla.", "The roll order shows up on the kitchen screen."),
  t("Lámina de cierre del carrusel de Marea Alta.", "Closing panel of the Marea Alta carousel."),
].map((alt, index) => poster(`marea-alta-${index + 1}`, 800, 1000, alt));

const scene = (name: string, alt: LocalizedText) => poster(name, 960, 540, alt);
type SceneDetails = Pick<BriefToPieceStage, "headline" | "summary" | "image" | "beats">;

function filmStages(scenes: Record<BriefToPieceStageId, SceneDetails>): BriefToPieceStage[] {
  return steps.map((step) => ({ ...step, ...scenes[step.stage] }));
}

const dentalReception = scene("dental-recepcion", t(
  "Martín habla con la recepcionista junto a un ventanal de la clínica.",
  "Martín speaks to the receptionist beside a large clinic window.",
));
const dentalChair = scene("dental-sillon", t(
  "Martín se acomoda en el sillón y conversa con la dentista.",
  "Martín settles into the chair and speaks with the dentist.",
));
const gymEntry = scene("gimnasio-entrada", t(
  "Una socia entra caminando a una sala de entrenamiento bañada de sol.",
  "A member walks into a sunlit training studio.",
));
const gymPause = scene("gimnasio-pausa", t(
  "Una socia descansa junto al arco de la sala iluminado en ámbar.",
  "A member rests by the amber-lit arch in the studio.",
));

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
    title: t("La primera visita", "The first visit"),
    cover: dentalReception.src,
    ambient: `${media}/dental.mp4`,
    reel: {
      src: `${media}/dental.mp4`,
      poster: dentalChair.src,
      duration: 8,
      format: "landscape",
      label: t("Dental Norte · llegada a la consulta", "Dental Norte · arriving for an appointment"),
      description: t("La cámara acompaña a un paciente desde recepción hasta que se acomoda en el sillón dental.", "The camera follows a patient from reception to the dental chair."),
    },
    stages: filmStages({
      brief: {
        headline: t("La consulta empieza en recepción", "The visit starts at reception"),
        summary: t("Es la primera vez que Martín viene a Dental Norte. Queremos que quien vea la pieza pueda imaginar cómo lo reciben y cómo llega al consultorio.", "It's Martín's first time at Dental Norte. The piece lets viewers picture how he's welcomed and how he reaches the exam room."),
        image: dentalReception,
      },
      guion: {
        headline: t("Acompañar a Martín", "Follow Martín"),
        summary: t("Un plano continuo a la altura de Martín. Al final, la cámara toma distancia para dejarlo conversar.", "One continuous shot at Martín's eye level. At the end, the camera pulls back to give him room to talk."),
        beats: [
          { time: "0:00", action: t("Saluda en recepción.", "He says hello at reception.") },
          { time: "0:02", action: t("Cruza el pasillo hacia el consultorio.", "He walks down the corridor toward the exam room.") },
          { time: "0:06", action: t("Se acomoda en el sillón.", "He settles into the dental chair.") },
        ],
        image: scene("dental-pasillo", t("La cámara sigue a Martín por el pasillo de vidrio.", "The camera follows Martín down the glass corridor.")),
      },
      arte: {
        headline: t("La luz de la clínica", "The light inside the clinic"),
        summary: t("El vidrio deja entrar la luz, los uniformes llevan el verde de la casa y el acero toma ese mismo reflejo. La bandeja servía para comprobar cómo se veía el material en primer plano.", "Daylight comes through the glass, the uniforms carry the clinic's green, and the steel picks up the same reflection. The tray was used to check how the materials read in a close-up."),
        image: scene("dental-bandeja", t("Una mano toma el espejo dental de una bandeja de acero.", "A hand lifts the dental mirror from a steel tray.")),
      },
      revision: {
        headline: t("Darle tiempo a la llegada", "Give the arrival time to breathe"),
        summary: t("Al llegar a la puerta, la cámara baja el ritmo. Revisamos que se entienda adónde va Martín y que quede unos instantes para el saludo en el sillón.", "The camera slows down at the door. We check that it's clear where Martín is going and that the greeting at the chair has room to land."),
        image: scene("dental-puerta", t("Martín atraviesa la puerta del consultorio y se acerca al sillón.", "Martín walks through the exam room door toward the chair.")),
      },
      final: {
        headline: t("De la recepción al sillón", "From reception to the chair"),
        summary: t("Ocho segundos desde el primer saludo hasta el encuentro con la dentista. La pieza presenta la clínica a través de la experiencia de llegar.", "Eight seconds from the first hello to meeting the dentist. The piece introduces the clinic through the experience of arriving."),
        image: dentalChair,
      },
    }),
  },
  {
    slug: "gimnasios",
    category: t("Gimnasios", "Gyms"),
    title: t("La primera repetición", "The first rep"),
    cover: gymEntry.src,
    ambient: `${media}/gimnasio.mp4`,
    reel: {
      src: `${media}/gimnasio.mp4`,
      poster: gymPause.src,
      duration: 10,
      format: "landscape",
      label: t("Gimnasio Premium · una sesión", "Gimnasio Premium · one session"),
      description: t("La llegada a la sala, las manos con magnesio, una repetición y el descanso entre series.", "Entering the studio, chalking up, doing a rep, and resting between sets."),
    },
    stages: filmStages({
      brief: {
        headline: t("Una hora para vos", "An hour to yourself"),
        summary: t("La historia empieza frente a una puerta de barrio. Adentro espera una sala tranquila. La pieza tiene que hacerte sentir que ese rato de entrenamiento es tuyo.", "The story starts in front of a neighborhood doorway. A quiet studio is waiting inside. The piece should make that training time feel like yours."),
        image: scene("gimnasio-fachada", t("Fachada del estudio de entrenamiento con luz de primera hora.", "The training studio exterior in early morning light.")),
      },
      guion: {
        headline: t("Dejar la calle atrás", "Leave the street behind"),
        summary: t("Cuatro planos. La cámara pasa de la amplitud de la sala a un detalle de las manos, vuelve al cuerpo y se queda quieta al final.", "Four shots. The camera moves from the wide room to a detail of the hands, opens up on the body, and comes to rest."),
        beats: [
          { time: "0:00", action: t("Entra a la sala.", "She walks into the studio.") },
          { time: "0:02", action: t("Prepara las manos con magnesio.", "She chalks her hands.") },
          { time: "0:05", action: t("Hace una repetición.", "She does a rep.") },
          { time: "0:07", action: t("Se sienta a recuperar el aire.", "She sits down to catch her breath.") },
        ],
        image: gymEntry,
      },
      arte: {
        headline: t("Magnesio en el aire", "Chalk hangs in the air"),
        summary: t("El primer plano corta el silencio del espacio. La luz lateral deja ver el magnesio suspendido y devuelve la atención a las manos.", "The close-up interrupts the quiet of the room. Side light catches the chalk in the air and draws the eye back to the hands."),
        image: scene("gimnasio-magnesio", t("Las manos chocan y levantan una nube de magnesio.", "Hands clap together, lifting a cloud of chalk.")),
      },
      revision: {
        headline: t("Ver el movimiento completo", "See the full movement"),
        summary: t("Volvemos al plano abierto para que se vean los pies, el cuerpo y el peso en el mismo encuadre. Ahí se entiende la repetición.", "We return to a wide shot so the feet, body, and weight are in frame together. That's where the rep becomes clear."),
        image: scene("gimnasio-repeticion", t("Una socia realiza una repetición en una sala con luz lateral.", "A member performs a rep in a side-lit studio.")),
      },
      final: {
        headline: t("El esfuerzo tiene una pausa", "Effort makes room for rest"),
        summary: t("La pieza cierra con la socia sentada bajo el arco. El descanso también cuenta cómo se entrena en este lugar.", "The piece ends with the member sitting beneath the arch. The rest tells you something about how people train here, too."),
        image: gymPause,
      },
    }),
  },
] satisfies (BriefToPieceItem & { slug: "sobremesa" | "clinicas" | "gimnasios" })[];
