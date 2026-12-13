import { RUBROS } from "./demos";
import type { LocalizedText } from "@/types/site";

type Destination = { href: string; label: LocalizedText };
export interface ProductEdition {
  line: LocalizedText;
  hero: string;
  heroAlt: LocalizedText;
  collection: {
    title: LocalizedText;
    description: LocalizedText;
    /** Los clips corren solos, mudos y en bucle (sin controles). */
    loop?: boolean;
    items: (Destination & { image: string; alt: LocalizedText; clip?: string })[];
  };
  story: LocalizedText;
  steps: [Destination, Destination, Destination];
}

const t = (es: string, en: string) => ({ es, en });
const mesa = "https://mesa.mmorera.agency";
const oficio = "https://oficio.mmorera.agency";
const shop = "https://srv1803764.hstgr.cloud:8443";
const gymBrand = new URLSearchParams({ demo: JSON.stringify(RUBROS.gimnasios.marca), desde: "mmorera" });
const gym = (route: string) => `https://premium.smorera.tech${route}?${gymBrand}`;
const cargo = "https://tecargo.smorera.tech";

const trazo = "https://trazosur.smorera.tech";

export const productEditions: Record<string, ProductEdition> = {
  "trazo-sur": {
    line: t("Del boceto a la piel.", "From sketch to skin."),
    hero: "/portfolio/trazo-sur/portada.webp",
    heroAlt: t("La aguja repasa un águila sobre el calco violeta.", "The needle traces an eagle over the violet stencil."),
    collection: {
      title: t("Una historia en tres actos.", "A story in three acts."),
      loop: true,
      description: t("La web abre con una película que se recorre con el scroll: de la primera línea en el papel al tatuaje terminado.", "The website opens with a scroll-driven film: from the first pencil line on paper to the finished tattoo."),
      items: [
        { label: t("I · La idea", "I · The idea"), href: `${trazo}/#inicio`, image: "/portfolio/trazo-sur/idea.webp", clip: "/portfolio/trazo-sur/idea.mp4", alt: t("Un lápiz traza la primera curva sobre el papel", "A pencil draws the first curve on paper") },
        { label: t("II · El calco", "II · The stencil"), href: `${trazo}/#inicio`, image: "/portfolio/trazo-sur/calco.webp", clip: "/portfolio/trazo-sur/calco.mp4", alt: t("El calco violeta de un águila sobre la piel", "The violet stencil of an eagle on the skin") },
        { label: t("III · La aguja", "III · The needle"), href: `${trazo}/#inicio`, image: "/portfolio/trazo-sur/aguja.webp", clip: "/portfolio/trazo-sur/aguja.mp4", alt: t("La aguja repasa la línea del calco", "The needle traces the stencil line") },
      ],
    },
    story: t("De la colección a la piel.", "From the collection to the skin."),
    steps: [
      { href: `${trazo}/#coleccion`, label: t("Ver la colección", "Browse the collection") },
      { href: `${trazo}/#probador`, label: t("Abrir el probador 3D", "Open the 3D try-on") },
      { href: `${trazo}/#probador`, label: t("Ver el proceso en el cuerpo", "Watch the process on the body") },
    ],
  },
  sobremesa: {
    line: t("De la primera reserva al último plato.", "From the first booking to the last plate."),
    hero: "/portfolio/sobremesa/portada-cocina.webp", heroAlt: t("Corvina servida en Casa Bruma, concepto gastronómico de Sobremesa.", "Sea bass served at Casa Bruma, a Sobremesa restaurant concept."),
    collection: {
      title: t("Cada local tiene su mesa.", "Every restaurant has its own table."),
      description: t("El mismo sistema de reservas y comandas viste once restaurantes de ejemplo. Elegí un local para entrar a su web.", "One booking and ordering system serves eleven example restaurants. Pick one to explore its website."),
      items: [
        {
          label: t("Casa Bruma", "Casa Bruma"),
          href: "https://casa-bruma.mesa.mmorera.agency/",
          image: "/portfolio/sobremesa/cine/restaurante-casa-bruma.webp",
          clip: "/portfolio/sobremesa/cine/restaurante-casa-bruma.mp4",
          alt: t("Corvina de Casa Bruma sobre las brasas", "Casa Bruma’s sea bass over the fire"),
        },
        {
          label: t("Salvia", "Salvia"),
          href: "https://salvia.mesa.mmorera.agency/",
          image: "/portfolio/sobremesa/cine/restaurante-salvia.webp",
          clip: "/portfolio/sobremesa/cine/restaurante-salvia.mp4",
          alt: t("Terraza de Salvia a la luz del día", "Salvia’s terrace in daylight"),
        },
        {
          label: t("Fuegos del Puerto", "Fuegos del Puerto"),
          href: "https://fuegos-del-puerto.mesa.mmorera.agency/",
          image: "/portfolio/sobremesa/cine/restaurante-fuegos.webp",
          clip: "/portfolio/sobremesa/cine/restaurante-fuegos.mp4",
          alt: t("Parrilla encendida al atardecer", "The grill at sunset"),
        },
      ],
    },
    story:t("Un servicio, de punta a punta.", "One service, from start to finish."),
    steps:[
      {href:"https://horno-de-barrio.mesa.mmorera.agency/reservar",label:t("Abrir una reserva","Open a booking")},
      {href:"https://casa-bruma.mesa.mmorera.agency/carta?mesa=mesa-4-demo-qr",label:t("Abrir la carta de la mesa","Open the table menu")},
      {href:mesa+"/#equipo",label:t("Recorrer el área del equipo","Explore the staff area")},
    ],
  },
  oficio: {
    line:t("Al abrir la persiana, el día ya está en orden.", "Open the shutters. Your day is ready."),
    hero:"/portfolio/oficio/fachada-abierta.webp",heroAlt:t("Persianas abiertas de los negocios de ejemplo de Oficio, al anochecer.","The shutters open on Oficio’s example businesses at dusk."),
    collection:{
      title:t("Cada oficio tiene su ritmo.", "Each trade has its rhythm."),
      description:t("Un lavadero organiza puestos. Una barbería coordina sillas. Un salón combina tiempos y tratamientos. Cada demo usa las palabras y la agenda del negocio.", "A car wash allocates bays. A barbershop schedules chairs. A salon coordinates times and treatments. Each demo uses that business’s vocabulary and schedule."),
      items:[
        {label:t("Lavadero","Car wash"),href:shop+"/atlantico",image:"/portfolio/oficio/rubro-car-wash.webp",alt:t("Escena de la web de un lavadero","A scene from the car wash website")},
        {label:t("Barbería","Barbershop"),href:shop+"/barberia",image:"/portfolio/oficio/rubro-barber.webp",alt:t("Escena de la web de una barbería","A scene from the barbershop website")},
        {label:t("Estética","Beauty salon"),href:shop+"/estetica",image:"/portfolio/oficio/rubro-beauty.webp",alt:t("Escena de la web de estética","A scene from the beauty salon website")},
      ],
    },
    story:t("Una jornada en el mostrador.", "A day at the front desk."),
    steps:[
      {href:shop+"/barberia",label:t("Abrir la web de reservas","Open the booking website")},
      {href:oficio+"/#demo-car_wash",label:t("Elegir un rol en el lavadero","Choose a role at the car wash")},
      {href:oficio+"/",label:t("Elegir un rubro y un rol","Choose a trade and a role")},
    ],
  },
  "gimnasio-premium":{
    line: t("Entrená en buena compañía.", "Train in good company."),
    hero: "/portfolio/gimnasio-premium/comunidad.webp",
    heroAlt: t("Dos socios conversan entre series en la sala del gimnasio.", "Two members talk between sets on the gym floor."),
    collection:{
      title:t("Una sesión, tres miradas.", "One session, three perspectives."),
      description:t("El pase de la socia, las indicaciones del entrenador y el turno de recepción comparten la misma sesión. Podés cambiar de rol en la demo.", "The member’s pass, the coach’s instructions and the front desk booking refer to the same session. Switch roles in the demo."),
      items:[
        { label: t("El socio", "The member"), href: gym("/app"), image: "/portfolio/gimnasio-premium/portada-socio.webp", alt: t("Pase de la socia en el teléfono", "The member’s entry pass on her phone") },
        { label: t("El entrenador", "The coach"), href: gym("/entrenador"), image: "/portfolio/gimnasio-premium/portada-entrenador.webp", alt: t("Agenda y sesiones en la vista del entrenador", "Schedule and workouts in the coach’s view") },
        { label: t("La recepción", "Reception"), href: gym("/panel"), image: "/portfolio/gimnasio-premium/portada-recepcion.webp", alt: t("Panel de recepción sobre la sala al anochecer", "Reception dashboard over the gym floor at dusk") },
      ],
    },
    story:t("Desde la entrada hasta la última serie.", "From check-in to the last set."),
    steps:[
      {href:gym("/app/reservar"),label:t("Probar la reserva del socio","Try member booking")},
      {href:gym("/app/rutina"),label:t("Explorar la rutina 3D","Explore the 3D workout")},
      {href:gym("/panel/agenda"),label:t("Ver la agenda de recepción","View the reception schedule")},
    ],
  },
  "te-cargo":{
    line:t("Cargá donde ya vas a estar.", "Charge where you’re already going."),
    hero:"/portfolio/te-cargo/poster.webp",heroAlt:t("Auto conectado a un cargador junto a una oficina.","An electric car plugged in outside an office."),
    collection:{
      title:t("Tres equipos. Una reserva.", "Three chargers. One booking."),
      description:t("La ficha del punto muestra el equipo y el conector. El conductor puede comprobar la compatibilidad antes de elegir una hora.", "Each charge point lists its equipment and connector. Drivers can check compatibility before choosing a time."),
      items:[
        {label:t("De pared","Wall charger"),href:cargo+"/producto#equipos",image:"/portfolio/te-cargo/equipo-pared-3.webp",alt:t("Equipo de pared con manguera y placa","Wall-mounted charger with cable and plate")},
        {label:t("Poste","Charging post"),href:cargo+"/producto#equipos",image:"/portfolio/te-cargo/equipo-poste-3.webp",alt:t("Poste de carga vertical","Freestanding charging post")},
        {label:t("Estación","Charging station"),href:cargo+"/producto#equipos",image:"/portfolio/te-cargo/equipo-estacion-3.webp",alt:t("Estación de carga independiente","Standalone charging station")},
      ],
    },
    story:t("Del mapa al enchufe.", "From the map to the plug."),
    steps:[
      {href:cargo+"/directorio/uy?mapa=1",label:t("Explorar el mapa","Explore the map")},
      {href:cargo+"/producto#demo",label:t("Elegir un perfil de prueba","Choose a demo profile")},
      {href:cargo+"/producto#equipos",label:t("Ver la placa de carga","See the charger plate")},
    ],
  },
};
