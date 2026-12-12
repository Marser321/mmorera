/**
 * Las demos de las apps, embebidas en la web: una página por rubro. La app
 * nunca se enlaza a la vista; solo vive dentro del marco de /demos/<rubro>.
 *
 * La edición premium es un sitio estático en el VPS. Su simulador (/demo)
 * acepta `recorrido`, `dispositivo` y `auto=1`, y su guion de cabecera toma
 * `demo={n,m,a,r}`: nombre, monograma, acento y rubro de una demo al vuelo.
 * Cada rubro pasa el suyo, así la vista de un rubro no hereda la del otro.
 */
const PREMIUM = "https://premium.smorera.tech";
const OFICIO = "https://oficio.mmorera.agency";

export type RubroId = "gimnasios" | "consulta" | "salones";
export type EscenaId = "panel" | "socio" | "entrenador" | "web" | "reserva" | "agenda" | "ficha";

interface MarcaDemo {
  /** Nombre del negocio de ejemplo. */
  n: string;
  /** Monograma (1 o 2 letras). */
  m: string;
  /** Acento de la casa (nogal, salvia, tinta, laton). */
  a: string;
  /** Rubro del vocabulario de la app. */
  r: "gimnasio" | "estudio" | "consulta";
}

export interface EscenaDemo {
  id: EscenaId;
  titulo: string;
  linea: string;
  /** Lo que muestra el marco al elegirla. */
  destino:
    | { tipo: "simulador"; recorrido: string; dispositivo: "telefono" | "tableta" | "portatil"; auto?: boolean }
    | { tipo: "sitio"; ruta: string }
    /** Oficio, abierto en la tarjeta del rubro (`dental` o `clinic`). */
    | { tipo: "oficio"; rubro: "dental" | "clinic" }
    | { tipo: "salon"; vista: "reserva" | "agenda" | "ficha"; guia: string }
    | { tipo: "pronto"; nota: string };
  poster: string;
  clip?: string;
  /** El póster es vertical (la app en el teléfono). */
  vertical?: boolean;
}

export interface RubroDemo {
  id: RubroId;
  estado: "lista" | "previa";
  /** Qué app corre en el marco: la edición premium (por defecto) u Oficio. */
  app?: "premium" | "oficio";
  etiqueta: string;
  titulo: string;
  bajada: string;
  /** Rótulo de la puerta en /demos. */
  puerta: string;
  marca: MarcaDemo;
  /** El film de la página (o un adelanto mudo mientras no lo hay). */
  adelanto: { mp4?: string; poster: string; rotulo: string; conSonido?: boolean };
  escenas: EscenaDemo[];
  /** Lo que se le promete a quien revende o acompaña al negocio. */
  paraSocios: { titulo: string; puntos: string[] };
  aviso?: string;
}

const MEDIOS = "/demos/gimnasios";
const CLINICAS = "/demos/clinicas";
const CINE_CLINICAS = "/portfolio/oficio/cine";

export const RUBROS: Record<RubroId, RubroDemo> = {
  gimnasios: {
    id: "gimnasios",
    estado: "lista",
    etiqueta: "Gimnasios y estudios privados",
    titulo: "La casa, en cada pantalla.",
    bajada:
      "Un panel para el equipo, la app del socio, la del entrenador y la web del negocio. Todo conectado, con datos de ejemplo. Lo pruebas aquí mismo, sin instalar nada.",
    puerta: "Edición premium: panel, app del socio, app del entrenador y web.",
    marca: { n: "Atelier", m: "A", a: "nogal", r: "gimnasio" },
    adelanto: { mp4: `${MEDIOS}/film.mp4`, poster: `${MEDIOS}/film.webp`, rotulo: "Film · Una sola casa · 88 s", conSonido: true },
    escenas: [
      {
        id: "panel",
        titulo: "El panel",
        linea: "El día entero en una mirada: quién llega, quién paga y qué falta.",
        destino: { tipo: "simulador", recorrido: "inicio", dispositivo: "portatil", auto: true },
        poster: `${MEDIOS}/panel.webp`,
        clip: `${MEDIOS}/panel.mp4`,
      },
      {
        id: "socio",
        titulo: "La app del socio",
        linea: "Reserva, pase de entrada y su progreso, en el bolsillo.",
        destino: { tipo: "simulador", recorrido: "reserva", dispositivo: "telefono", auto: true },
        poster: `${MEDIOS}/socio.webp`,
        clip: `${MEDIOS}/socio.mp4`,
        vertical: true,
      },
      {
        id: "entrenador",
        titulo: "La app del entrenador",
        linea: "Sus sesiones, la ficha de cada socio y la rutina del día.",
        destino: { tipo: "simulador", recorrido: "llegada", dispositivo: "tableta" },
        poster: `${MEDIOS}/entrenador.webp`,
        clip: `${MEDIOS}/entrenador.mp4`,
      },
      {
        id: "web",
        titulo: "La web del negocio",
        linea: "La cara pública, con el mismo cuidado que la app.",
        destino: { tipo: "sitio", ruta: "/" },
        poster: "/portfolio/gimnasio-premium/comunidad.webp",
        clip: "/portfolio/gimnasio-premium/comunidad.mp4",
      },
    ],
    paraSocios: {
      titulo: "Para quien acompaña a gimnasios",
      puntos: [
        "Un sistema a medida para cada negocio, con su nombre, su color y su manera de trabajar.",
        "Lo construyo yo y acompaño al equipo mientras lo adopta.",
        "Tú sumas una pieza que tus clientes usan todos los días.",
      ],
    },
  },
  salones: {
    id: "salones",
    estado: "lista",
    app: "oficio",
    etiqueta: "Salones de belleza",
    titulo: "Del primer turno a la próxima visita.",
    bajada:
      "Tu clienta elige servicio y hora desde el teléfono. En recepción ves quién llega, quién la atiende y qué se hizo en la visita anterior.",
    puerta: "Reservas desde el teléfono, agenda del equipo e historial de servicios.",
    marca: { n: "Estética", m: "E", a: "salvia", r: "estudio" },
    adelanto: {
      poster: "/portfolio/oficio/rubro-beauty.webp",
      rotulo: "Cabina de tratamientos del salón de ejemplo",
    },
    escenas: [
      {
        id: "reserva",
        titulo: "La reserva",
        linea: "Tu clienta elige el servicio, la profesional y la hora desde su teléfono.",
        destino: { tipo: "salon", vista: "reserva", guia: "Elige un servicio y consulta los horarios disponibles." },
        poster: "/demos/salones/reserva.webp",
      },
      {
        id: "agenda",
        titulo: "La agenda",
        linea: "Revisa los turnos del día y registra la llegada de cada clienta.",
        destino: { tipo: "salon", vista: "agenda", guia: "En Estética, elige Entrar y abre Agenda en el panel de recepción." },
        poster: "/demos/salones/agenda.webp",
      },
      {
        id: "ficha",
        titulo: "La ficha",
        linea: "Consulta el historial de servicios y las fechas de las visitas anteriores.",
        destino: { tipo: "salon", vista: "ficha", guia: "En el panel de Estética, abre Clientes y elige un nombre para ver su historial." },
        poster: "/demos/salones/ficha.webp",
      },
    ],
    paraSocios: {
      titulo: "Para quien acompaña a salones",
      puntos: [
        "La web lleva la marca y los servicios de cada salón.",
        "La recepción trabaja con los horarios del equipo.",
        "Acompaño al equipo desde la primera reserva.",
      ],
    },
    aviso: "Demostración con datos de ejemplo",
  },
  consulta: {
    id: "consulta",
    estado: "lista",
    app: "oficio",
    etiqueta: "Clínicas y consultorios dentales",
    titulo: "Tu clínica, ordenada de la recepción al sillón.",
    bajada:
      "Recorre Clínica Áurea y Dental Norte, dos negocios de ejemplo. Desde sus webs puedes explorar la cita y, en Oficio, ver cómo el equipo organiza la agenda y los presupuestos.",
    puerta: "Clínica dental y medicina estética: agenda, pacientes, planes, presupuestos y caja.",
    marca: { n: "Dental Norte", m: "DN", a: "salvia", r: "consulta" },
    adelanto: {
      mp4: `${CINE_CLINICAS}/consultas.mp4`,
      poster: `${CINE_CLINICAS}/consultas.webp`,
      rotulo: "Clínica Áurea y Dental Norte",
    },
    escenas: [
      {
        id: "panel",
        titulo: "El día de la clínica",
        linea: "Ingresos, pacientes y sillones ocupados, en una sola mirada.",
        destino: { tipo: "oficio", rubro: "dental" },
        poster: `${CLINICAS}/panel.webp`,
        clip: `${CLINICAS}/panel.mp4`,
      },
      {
        id: "socio",
        titulo: "La agenda de recepción",
        linea: "Turnos, llegadas y quién atiende a cada paciente.",
        destino: { tipo: "oficio", rubro: "dental" },
        poster: `${CLINICAS}/agenda.webp`,
        clip: `${CLINICAS}/agenda.mp4`,
      },
      {
        id: "entrenador",
        titulo: "Planes y presupuestos",
        linea: "El tratamiento pieza por pieza, en 3D, con su presupuesto y lo que falta cobrar.",
        destino: { tipo: "oficio", rubro: "dental" },
        poster: `${CLINICAS}/plan3d.webp`,
        clip: `${CLINICAS}/plan3d.mp4`,
      },
      {
        id: "web",
        titulo: "Medicina estética",
        linea: "La misma base con el idioma de una clínica estética.",
        destino: { tipo: "oficio", rubro: "clinic" },
        poster: `${CINE_CLINICAS}/clinica-aurea.webp`,
        clip: `${CINE_CLINICAS}/clinica-aurea.mp4`,
      },
    ],
    paraSocios: {
      titulo: "Para quien acompaña a clínicas",
      puntos: [
        "Un sistema a medida por clínica, con su nombre, su color y su manera de trabajar.",
        "Lo construyo yo y acompaño al equipo mientras lo adopta.",
        "Tú sumas una pieza que la clínica usa todos los días.",
      ],
    },
    aviso: "Demostración con datos de ejemplo. No guarda historias clínicas ni datos de salud reales.",
  },
};

export const RUBRO_IDS = Object.keys(RUBROS) as RubroId[];

/** La dirección que carga el marco para una escena. Nunca se muestra en el texto. */
export function srcDeEscena(rubro: RubroDemo, escena: EscenaDemo | null): string | null {
  // La agenda y la ficha se eligen dentro de Oficio, después de entrar al salón.
  if (rubro.id === "salones") {
    if (!escena || (escena.destino.tipo === "salon" && escena.destino.vista === "reserva")) {
      return "https://srv1803764.hstgr.cloud:8443/estetica";
    }
    return `${OFICIO}/#demo-beauty`;
  }
  if (rubro.app === "oficio") {
    const destino = escena?.destino;
    return `${OFICIO}/?rubro=${destino?.tipo === "oficio" ? destino.rubro : "dental"}`;
  }
  const params = new URLSearchParams({ demo: JSON.stringify(rubro.marca), desde: "mmorera" });
  // Recorrido libre: el simulador elige el dispositivo según el ancho (teléfono en el celular).
  if (!escena) return `${PREMIUM}/demo?${params}&recorrido=llegada`;
  const destino = escena.destino;
  if (destino.tipo === "pronto" || destino.tipo === "salon") return null;
  if (destino.tipo === "sitio") return `${PREMIUM}${destino.ruta}?${params}`;
  if (destino.tipo === "oficio") return `${OFICIO}/?rubro=${destino.rubro}`;
  params.set("recorrido", destino.recorrido);
  params.set("dispositivo", destino.dispositivo);
  if (destino.auto) params.set("auto", "1");
  return `${PREMIUM}/demo?${params}`;
}
