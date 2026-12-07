import type { LocalizedText, ProjectCase, ProjectShowcase } from "@/types/site";

const t = (es: string, en: string): LocalizedText => ({ es, en });
const url = (href: string) => t(href, href);
const image = (src: string, es: string, en: string) => ({ src, alt: t(es, en) });

type StudioProduct = ProjectCase & { showcase: ProjectShowcase };

// These are published demonstrations of studio products. The photographs of
// the sample businesses and the bookings shown in them are illustrative.
export const studioProducts: StudioProduct[] = [
  {
    slug: "sobremesa",
    title: t("Sobremesa", "Sobremesa"),
    summary: t("El comensal reserva, elige qué pedir y el equipo recibe la comanda en cocina. Cada restaurante conserva su propia carta y su manera de atender.", "Guests book a table and choose their food. The order reaches the kitchen, with each restaurant keeping its own menu and style of service."),
    tracks: ["create", "build"],
    role: t("Diseño de producto, software y dirección de las cinemáticas.", "Product design, software and film direction."),
    kind: t("Producto del estudio · Demo", "Studio product · Demo"),
    year: "2026",
    challenge: t("Que la reserva y el pedido lleguen a quien tiene que atenderlos.", "Get bookings and orders to the people who need to handle them."),
    constraints: [t("La carta, los horarios y la identidad cambian según el local.", "Every restaurant has its own menu, hours and identity.")],
    decisions: [t("Un recorrido para el comensal y pantallas distintas para recepción, salón y cocina.", "One guest journey and dedicated views for reception, floor staff and kitchen.")],
    result: t("Once restaurantes de ejemplo permiten recorrer el servicio.", "Explore the service across eleven example restaurants."),
    evidence: [t("Webs, cartas y reservas navegables con datos de ejemplo.", "Interactive websites, menus and bookings with sample data.")],
    media: [image("/portfolio/sobremesa/poster.webp", "Casa Bruma, restaurante de ejemplo de Sobremesa", "Casa Bruma, one of Sobremesa’s example restaurants")],
    stack: [], accent: "#A56543", liveUrl: "https://mesa.mmorera.agency/", status: "featured",
    showcase: {
      sector: t("Restaurantes", "Restaurants"),
      demo: url("https://mesa.mmorera.agency/#locales"),
      landing: { href: "https://mesa.mmorera.agency/", label: t("Ver la web de Sobremesa", "Visit the Sobremesa website") },
      preview: { mp4: "/portfolio/sobremesa/mesas.mp4", poster: "/portfolio/sobremesa/mesas.webp" },
      shareImage: "/portfolio/sobremesa/share.jpg",
      film: { mp4: "/portfolio/sobremesa/cada-local.mp4", poster: "/portfolio/sobremesa/cada-local.webp", aspect: "portrait", caption: t("Cada local, su película. Once conceptos de restaurante en el montaje original para redes.", "A film for every restaurant. Eleven restaurant concepts in the original social edit.") },
      scenes: [
        { title: t("Reservar una mesa", "Book a table"), description: t("El comensal elige el día y la hora desde la web del local. Recepción tiene la reserva a mano cuando llega.", "Guests pick a day and time on the restaurant’s website. Reception has the booking ready when they arrive."), image: "/portfolio/sobremesa/reserva.webp", alt: t("Ejemplo de reserva conversacional en Sobremesa", "Sample conversational booking in Sobremesa") },
        { title: t("Elegir desde la mesa", "Order at the table"), description: t("Un QR abre la carta con fotos y precios. El pedido queda asociado a esa mesa.", "A QR code opens the menu with photographs and prices. Orders stay linked to the table."), image: "/portfolio/sobremesa/carta.webp", alt: t("Carta de ejemplo con fotos de los platos", "Example menu with photographs of the dishes") },
        { title: t("Saber qué sale de cocina", "See what’s ready to serve"), description: t("Cocina ve las comandas y marca cada una cuando está lista. El salón sabe qué llevar.", "The kitchen sees incoming orders and marks them ready. Floor staff know what to serve."), image: "/portfolio/sobremesa/cocina.webp", alt: t("Pantalla de cocina con comandas de ejemplo", "Kitchen screen with sample orders") },
      ],
    },
  },
  {
    slug: "oficio", title: t("Oficio", "Oficio"),
    summary: t("Una reserva entra desde la web y el equipo ya sabe a quién atiende, qué trabajo sigue y cuánto queda por cobrar.", "A booking comes in through the website. The team can see who’s next, what needs doing and what’s left to collect."),
    kind: t("Producto del estudio · Demo", "Studio product · Demo"), year: "2026", tracks: ["build", "scale"],
    role: t("Diseño, desarrollo y operación del producto.", "Product design, development and operations."),
    challenge: t("Que la agenda, el mostrador y la caja compartan la misma información.", "Keep scheduling, the front desk and the till working from the same information."),
    constraints: [t("Cada rubro maneja turnos, espacios y servicios distintos.", "Each trade books different people, spaces and services.")],
    decisions: [t("Cada negocio activa los módulos que usa y atiende desde su propia web de reservas.", "Each business uses the modules it needs and takes bookings on its own website."), t("Los mensajes de la web y WhatsApp llegan a una bandeja común. Desde la agenda salen confirmaciones y recordatorios.", "Website and WhatsApp messages reach a shared inbox. The schedule sends confirmations and reminders.")],
    result: t("Seis rubros de ejemplo con su web y un recorrido por la jornada del equipo.", "Six example trades, each with a website and a walkthrough of the team’s day."),
    evidence: [t("Demo pública de seis rubros con datos de ejemplo.", "Public demo of six trades with sample data.")],
    stack: ["TypeScript", "Fastify", "PostgreSQL", "WhatsApp"],
    media: [image("/portfolio/oficio/fachada-abierta.webp", "Los negocios de Oficio al abrir sus puertas", "Oficio’s storefronts opening for business")],
    liveUrl: "https://oficio.mmorera.agency/", embeddable: false, accent: "#1F5246", status: "featured",
    tryIt: [{ kind: "demo", href: url("https://oficio.mmorera.agency/"), label: t("Elegir un rubro", "Choose a trade"), note: t("Demo con datos de ejemplo. Elegí un rubro y un rol para ver el día de ese negocio.", "Demo with sample data. Choose a trade and a role to explore that business’s day.") }],
    proof: { problem: t("Agendas y cobros repartidos entre cuadernos, mensajes y planillas.", "Bookings and payments scattered across notebooks, messages and spreadsheets."), now: t("Reservas, caja y equipo trabajan con la misma agenda.", "Bookings, payments and staff share one schedule."), metric: { value: "6", label: t("rubros de ejemplo", "example trades"), verified: true }, humanStep: t("El equipo confirma qué se atendió y cierra la caja.", "Staff confirm completed work and close the till.") },
    showcase: {
      sector: t("Negocios con turnos", "Appointment businesses"),
      demo: url("https://oficio.mmorera.agency/"),
      landing: { href: "https://oficio.mmorera.agency/", label: t("Ver la web de Oficio", "Visit the Oficio website") },
      preview: { mp4: "/portfolio/oficio/teaser.mp4", poster: "/portfolio/oficio/fachada-abierta.webp" }, shareImage: "/portfolio/oficio/share.jpg",
      film: { mp4: "/portfolio/oficio/film.mp4", subtitles: t("/portfolio/oficio/es.vtt", "/portfolio/oficio/en.vtt"), caption: t("Una jornada en Oficio, de la primera consulta al cierre.", "A day in Oficio, from the first enquiry to closing time.") },
      scenes: [
        { title: t("Recibir una reserva", "Take a booking"), description: t("El cliente elige el servicio y el horario en la web del negocio. El turno aparece en la agenda.", "Customers choose a service and time on the business website. The booking appears on the schedule."), image: "/portfolio/oficio/web.webp", alt: t("Web de reservas de una barbería de ejemplo", "Booking website for a sample barbershop") },
        { title: t("Repartir el trabajo", "Assign the work"), description: t("En la barbería, recepción ve quién llega y qué profesional lo atiende. En el lavadero, cada puesto tiene su orden.", "Barbershop reception sees each arrival and their barber. At the car wash, each bay has its own job."), image: "/portfolio/oficio/agenda.webp", alt: t("Agenda de la barbería con turnos y profesionales", "Barbershop schedule showing appointments and staff") },
        { title: t("Cerrar el día", "Close the day"), description: t("Quien está en el mostrador puede revisar los trabajos, registrar los cobros y cuadrar la caja.", "Front-desk staff can review jobs, record payments and balance the till."), image: "/portfolio/gallery/oficio/caja-desktop.webp", alt: t("Caja de Oficio con movimientos de ejemplo", "Oficio till showing sample transactions") },
      ],
    },
  },
  {
    slug: "te-cargo", title: t("Te Cargo", "Te Cargo"),
    summary: t("Encontrá un cargador compatible con tu auto, reservá la hora y registrá la llegada. La demo permite recorrer los dos lados de la reserva.", "Find a charger that fits your car, book a time and check in. Explore both sides of the booking in the demo."),
    tracks: ["create", "build"], kind: t("Prototipo del estudio · Demo", "Studio prototype · Demo"), year: "2026",
    role: t("Diseño de producto y desarrollo de la plataforma.", "Product design and platform development."),
    challenge: t("Saber dónde cargar, si sirve el conector y cómo reservar.", "Find where to charge, check the connector and reserve a spot."),
    constraints: [t("La ubicación privada de un anfitrión se comparte en el momento de la reserva.", "A private host’s location is shared at booking time.")],
    decisions: [t("El directorio público y las sesiones de ejemplo se distinguen en la experiencia.", "The experience distinguishes the public directory from sample booking sessions."), t("El conductor consulta la versión del auto y su límite de carga. Quien presta el cargador tiene una vista propia para gestionar la llegada.", "Drivers can check their car’s specific version and charging limit. Hosts have a separate view to manage arrivals.")],
    result: t("Prototipo público con dos directorios de carga y reservas de muestra.", "Public prototype with two national charging directories and sample bookings."),
    stack: ["React Router", "TypeScript", "SQLite"], evidence: [t("Landing de producto, tráiler y directorio público.", "Product website, trailer and public directory.")],
    media: [image("/portfolio/te-cargo/poster.webp", "Un auto conectado al cargador junto a una oficina", "A car plugged into a charge point outside an office")],
    liveUrl: "https://tecargo.smorera.tech/producto", embeddable: false, accent: "#1F6B45", status: "featured",
    showcase: {
      sector: t("Movilidad eléctrica", "Electric mobility"), demo: url("https://tecargo.smorera.tech/producto#demo"),
      landing: { href: "https://tecargo.smorera.tech/producto", label: t("Ver la presentación de Te Cargo", "Visit the Te Cargo product site") },
      preview: { mp4: "/portfolio/te-cargo/viaje.mp4", poster: "/portfolio/te-cargo/viaje.webp" }, shareImage: "/portfolio/te-cargo/share.jpg",
      film: { mp4: "/portfolio/te-cargo/film.mp4",
        portrait: { mp4: "/portfolio/te-cargo/film-mobile.mp4", poster: "/portfolio/te-cargo/poster-mobile.webp", subtitles: t("/portfolio/te-cargo/mobile-es.vtt", "/portfolio/te-cargo/mobile-en.vtt") },
        subtitles: t("/portfolio/te-cargo/es.vtt", "/portfolio/te-cargo/en.vtt"), caption: t("La carga desde el punto de vista del conductor y de quien presta el cargador.", "Charging from the driver’s and the host’s perspectives.") },
      scenes: [
        { title: t("Encontrar un punto", "Find a charge point"), description: t("El directorio permite explorar los puntos de dos países y consultar qué conectores sirven para cada vehículo.", "Explore charge points across two countries and check which connectors fit each vehicle."), image: "/portfolio/te-cargo/mapa.webp", alt: t("Mapa de carga de la demo para conductores", "Charging map in the driver demo") },
        { title: t("Reservar una hora", "Book a time"), description: t("El conductor elige una franja disponible y revisa los detalles de la reserva antes de confirmar.", "Drivers choose an available slot and review the booking before confirming."), image: "/portfolio/te-cargo/reserva.webp", alt: t("Reserva de carga de ejemplo", "Example charging reservation") },
        { title: t("Confirmar la llegada", "Check in on arrival"), description: t("El anfitrión dispone de una placa con QR. El conductor la escanea en el punto para registrar su llegada.", "The host has a QR plate for the charger. The driver scans it on site to check in."), image: "/portfolio/te-cargo/placa.webp", alt: t("Placa de un cargador de ejemplo con su QR", "Sample charger plate with its QR code") },
      ],
    },
  },
  {
    slug: "gimnasio-premium", title: t("Gimnasio Premium", "Premium Gym"),
    summary: t("El entrenador arma la rutina y el socio la lleva en el teléfono, con ejercicios en 3D. Recepción acompaña la misma jornada desde su panel.", "Coaches build a routine and members follow it on their phones with 3D exercises. Reception follows the same day from the front desk."),
    tracks: ["create", "build"], kind: t("Edición de Oficio · Demo", "Oficio edition · Demo"), year: "2026",
    role: t("Diseño del servicio, web y aplicaciones para el equipo y los socios.", "Service design, website and apps for staff and members."),
    challenge: t("Mantener conectados al socio, el entrenador y la recepción durante la sesión.", "Connect the member, the coach and the front desk throughout a training session."),
    constraints: [t("Cada persona necesita su propia vista del entrenamiento.", "Everyone needs a different view of the training session.")],
    decisions: [t("Una app del socio, una del entrenador y un panel de recepción para el mismo gimnasio.", "A member app, a coach app and a reception desk for the same gym."), t("El mapa de la rutina muestra en el cuerpo las zonas que trabaja cada ejercicio. El socio puede seguir su entreno desde el teléfono.", "The workout map shows the areas each exercise targets on a body model. Members can follow the session on a phone.")],
    result: t("Un gimnasio de muestra que se puede recorrer desde los tres roles.", "An example gym you can explore from all three perspectives."),
    stack: [], evidence: [t("Simulador abierto y rutina de ejemplo en 3D.", "Public simulator and sample 3D routine.")],
    media: [image("/portfolio/gimnasio-premium/comunidad.webp", "Dos socios conversan entre series en el gimnasio", "Two members talk between sets at the gym")],
    accent: "#986A41", liveUrl: "https://premium.smorera.tech/", status: "featured",
    showcase: {
      sector: t("Gimnasios y estudios", "Gyms and studios"), demo: url("/demos/gimnasios"),
      landing: { href: "https://premium.smorera.tech/?demo=%7B%22n%22%3A%22Atelier%22%2C%22m%22%3A%22A%22%2C%22a%22%3A%22nogal%22%2C%22r%22%3A%22gimnasio%22%7D&desde=mmorera", label: t("Ver la web del gimnasio", "Visit the gym website") },
      preview: { mp4: "/portfolio/gimnasio-premium/comunidad.mp4", poster: "/portfolio/gimnasio-premium/comunidad.webp" },
      shareImage: "/portfolio/gimnasio-premium/comunidad-social.jpg",
      film: {
        mp4: "/portfolio/gimnasio-premium/quedate.mp4",
        poster: "/portfolio/gimnasio-premium/comunidad.webp",
        subtitles: t("/portfolio/gimnasio-premium/quedate-es.vtt", "/portfolio/gimnasio-premium/quedate-en.vtt"),
        caption: t("Quedate un rato más. De un saludo entre series a la última charla cuando cae la noche.", "Stay a little longer. From a greeting between sets to one last conversation at dusk."),
      },
      scenes: [
        { title: t("Llegar al gimnasio", "Arrive at the gym"), description: t("El socio reserva su sesión y lleva su pase de entrada en el teléfono.", "Members book a session and carry their entry pass on their phone."), image: "/demos/gimnasios/socio.webp", alt: t("App del socio del gimnasio", "Gym member app") },
        { title: t("Seguir la rutina", "Follow a routine"), description: t("El entrenador arma la sesión. El socio puede abrir cada ejercicio y ver en 3D qué músculos trabaja.", "Coaches build the session. Members can open each exercise and see the muscles involved in 3D."), image: "/portfolio/gimnasio-premium/rutina.webp", alt: t("Demostración en 3D de un ejercicio de gimnasio", "3D exercise demonstration") },
        { title: t("Coordinar la sala", "Run the floor"), description: t("Recepción tiene a la vista las llegadas, la agenda y los cobros pendientes.", "Reception can see arrivals, the schedule and outstanding payments."), image: "/demos/gimnasios/panel.webp", alt: t("Panel de operación del gimnasio de ejemplo", "Example gym operations dashboard") },
      ],
    },
  },
];
