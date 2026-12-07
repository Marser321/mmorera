import type { LocalizedText } from "@/types/site";
import type { BriefToPieceItem, BriefToPieceStage, BriefToPieceStageId, BriefToPieceVideo, BriefToPieceWho } from "@/types/briefToPiece";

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
  clips: BriefToPieceVideo[],
): BriefToPieceStage[] {
  return steps.map((step, index) => ({
    ...step,
    summary: descriptions[step.stage],
    image: artwork[index],
    video: clips[index],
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
type SceneDetails = Pick<BriefToPieceStage, "headline" | "summary" | "image" | "beats" | "video">;

function clip(file: string, duration: number, label: LocalizedText, aspectRatio = 16 / 9): BriefToPieceVideo {
  return {
    src: `${media}/${file}.mp4`,
    poster: `${media}/${file}.webp`,
    duration,
    label,
    format: aspectRatio > 1 ? "landscape" : undefined,
    aspectRatio,
  };
}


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
const gymDashboard = poster("gimnasio-panel", 960, 600, t(
  "Panel principal de la demo con la actividad del gimnasio.",
  "Demo dashboard showing gym activity.",
));
const gymOverview = poster("gimnasio-recorrido", 1120, 630, t(
  "Agenda del equipo y vista de la reserva del socio en la demo.",
  "The team calendar and the member's booking view in the demo.",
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
    }, sushiSlides, sushiSlides.slice(0, 4).map((_, index) =>
      clip(`marea-alta-${index + 1}`, 5, t(`Marea Alta · Lámina ${index + 1}`, `Marea Alta · Slide ${index + 1}`), 4 / 5),
    )),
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
        video: clip("dental-recepcion", 2, t("El saludo en recepción", "Greeting at reception")),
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
        video: clip("dental-pasillo", 3, t("El paso por el pasillo", "Walking down the corridor")),
      },
      arte: {
        headline: t("La luz de la clínica", "The light inside the clinic"),
        summary: t("El vidrio deja entrar la luz, los uniformes llevan el verde de la casa y el acero toma ese mismo reflejo. La bandeja servía para comprobar cómo se veía el material en primer plano.", "Daylight comes through the glass, the uniforms carry the clinic's green, and the steel picks up the same reflection. The tray was used to check how the materials read in a close-up."),
        image: scene("dental-bandeja", t("Una mano toma el espejo dental de una bandeja de acero.", "A hand lifts the dental mirror from a steel tray.")),
        video: clip("dental-bandeja", 4, t("La luz sobre la bandeja", "Light on the steel tray")),
      },
      revision: {
        headline: t("Darle tiempo a la llegada", "Give the arrival time to breathe"),
        summary: t("Al llegar a la puerta, la cámara baja el ritmo. Revisamos que se entienda adónde va Martín y que quede unos instantes para el saludo en el sillón.", "The camera slows down at the door. We check that it's clear where Martín is going and that the greeting at the chair has room to land."),
        image: scene("dental-puerta", t("Martín atraviesa la puerta del consultorio y se acerca al sillón.", "Martín walks through the exam room door toward the chair.")),
        video: clip("dental-puerta", 2, t("La entrada al consultorio", "Entering the exam room")),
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
    title: t("Del turno al entrenamiento", "From booking to training"),
    cover: gymDashboard.src,
    reel: {
      ...clip("gimnasio", 11, t("Gimnasio Premium · grabación de la demo", "Premium Gym · demo recording")),
      poster: gymOverview.src,
      description: t("Agenda, app del socio y pantalla del entrenador. Capturas de la demo con datos de ejemplo.", "Calendar, member app, and trainer view. Recordings from the demo with sample data."),
    },
    stages: filmStages({
      brief: {
        headline: t("El día empieza en la agenda", "The day starts with the calendar"),
        summary: t("El equipo necesita ver los turnos de hoy y saber quién los atiende. Abrimos el panel de la demo para mostrar dónde empieza ese trabajo.", "The team needs to see today's bookings and who takes each one. We open the demo dashboard to show where that work starts."),
        image: gymDashboard,
        video: clip("gimnasio-panel", 3, t("El panel del equipo", "The team's dashboard"), 8 / 5),
      },
      guion: {
        headline: t("Un turno, tres puntos de vista", "One booking, three views"),
        summary: t("Primero mostramos la agenda del equipo. Después, qué ve el socio en el teléfono y con qué trabaja el entrenador durante la sesión.", "First we show the team's calendar. Then we show what members see on their phones and what trainers use during a session."),
        beats: [
          { time: "0:00", action: t("Abrimos los turnos del día.", "Open the day's bookings.") },
          { time: "0:04", action: t("Vemos el turno desde el móvil.", "See the booking on the member's phone.") },
          { time: "0:07", action: t("Pasamos a la vista del entrenador.", "Switch to the trainer's view.") },
        ],
        image: poster("gimnasio-agenda", 960, 600, t("Agenda semanal con turnos agrupados por hora.", "Weekly calendar with appointments grouped by time.")),
        video: clip("gimnasio-agenda", 5, t("Los turnos en la agenda", "Bookings in the calendar"), 8 / 5),
      },
      arte: {
        headline: t("La reserva en el teléfono", "The booking on the phone"),
        summary: t("La captura de la app muestra el horario tal como lo ve el socio. La pieza conserva el tamaño y el contraste de la pantalla original.", "The app recording shows the time just as the member sees it. The piece preserves the original screen's proportions and contrast."),
        image: poster("gimnasio-app", 390, 844, t("Pantalla del socio con el próximo turno a las once.", "Member app showing the next appointment at eleven.")),
        video: clip("gimnasio-app", 4, t("La vista del socio", "The member's view"), 390 / 844),
      },
      revision: {
        headline: t("Lo que usa el entrenador", "What the trainer uses"),
        summary: t("En la sesión del entrenador comprobamos que los ejercicios y el registro de series queden en cuadro antes de cerrar la edición.", "In the trainer's view, we check that exercises and set logging are in frame before finishing the edit."),
        image: poster("gimnasio-sesion", 960, 668, t("Pantalla del entrenador con el plan de ejercicios y sus series.", "Trainer's screen with the exercise plan and sets.")),
        video: clip("gimnasio-sesion", 4, t("La sesión del entrenador", "The trainer's session"), 960 / 668),
      },
      final: {
        headline: t("El recorrido de la demo", "A tour of the demo"),
        summary: t("El montaje reúne en once segundos las vistas de coordinación, socio y entrenador, con pantallas de la demo.", "The eleven-second edit brings together the team, member, and trainer views from the demo."),
        image: gymOverview,
      },
    }),
  },
] satisfies (BriefToPieceItem & { slug: "sobremesa" | "clinicas" | "gimnasios" })[];
