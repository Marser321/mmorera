import type { LocalizedText, ProjectCase } from "@/types/site";
import { studioProducts } from "./studioProducts";

const t = (es: string, en: string): LocalizedText => ({ es, en });
const liveEvidence = t("Producto desplegado y captura del trabajo.", "Deployed product and project capture.");

const ownDemo = t("Demo publicada con marca ficticia y datos de ejemplo.", "Published demo with a fictional brand and sample data.");

export const ARCHIVE_CASES: ProjectCase[] = [
  {
    // Demo propia sobre Oficio (lava, apps/premium). Fuente: la demo en vivo (12/12) y la bitácora
    // de central (lava #826, #831, #841, #883). Marca y pacientes de ejemplo; escenas generadas con IA.
    slug: "clinica-aurea",
    title: t("Clínica Áurea", "Clínica Áurea"),
    summary: t(
      "Una clínica estética de muestra en Punta del Este: la web con sus tratamientos y, detrás, el panel donde el plan de cada paciente se marca sobre el cuerpo.",
      "A sample aesthetic clinic in Punta del Este: the website with its treatments and, behind it, the panel where each patient's plan is marked on the body.",
    ),
    tracks: ["create", "build"],
    role: t("Producto propio: diseño, escenas generadas con IA y desarrollo.", "My own product: design, AI-generated scenes and development."),
    challenge: t(
      "Que una clínica estética muestre sus tratamientos con cuidado y lleve el plan de cada paciente sin planillas sueltas.",
      "Let an aesthetic clinic show its treatments with care and keep each patient's plan without loose spreadsheets.",
    ),
    constraints: [
      t("Marca y pacientes de ejemplo: no representa a ninguna clínica real.", "A sample brand and patients: it doesn't represent any real clinic."),
      t("La figura del cuerpo y las escenas son generadas con IA.", "The body figure and the scenes are AI-generated."),
      t("Lo que se manda al paciente no puede exponer su tratamiento.", "What goes out to the patient can't expose their treatment."),
    ],
    decisions: [
      t("El plan se marca sobre el cuerpo: siete zonas, de frente y de espalda, y un mapa en 3D.", "The plan is marked on the body: seven zones, front and back, and a 3D map."),
      t("«Dónde actúa»: el tratamiento se ve en la zona del cuerpo o del rostro donde trabaja.", "“Where it works”: each treatment shows the area of the body or face it works on."),
      t("Presupuesto en cuotas y consentimiento de datos dentro del mismo plan.", "Instalment quotes and data consent inside the same plan."),
      t("El recordatorio para volver es discreto: el mensaje no nombra el tratamiento.", "The reminder to come back is discreet: the message doesn't name the treatment."),
      t("Cuatro vistas de la misma clínica: la web, el panel, el paciente y el profesional.", "Four views of the same clinic: the website, the panel, the patient and the practitioner."),
    ],
    result: t(
      "Una demo en vivo con la web de la clínica y el panel del equipo, con datos de ejemplo.",
      "A live demo with the clinic's website and the team's panel, with sample data.",
    ),
    evidence: [ownDemo],
    stack: ["Next.js", "TypeScript", "Three.js", "Oficio", t("Video con IA", "AI video")],
    media: [
      { src: "/portfolio/clinica-aurea/portada.jpg", alt: t("Portada de la web de Clínica Áurea", "Clínica Áurea website home page") },
      { src: "/portfolio/clinica-aurea/plan.jpg", alt: t("El plan de una paciente marcado sobre el cuerpo en el panel de Clínica Áurea", "A patient's plan marked on the body in the Clínica Áurea panel") },
    ],
    liveUrl: "https://clinica.mmorera.agency/",
    tryIt: [
      { href: t("https://clinica.mmorera.agency/", "https://clinica.mmorera.agency/"), label: t("Recorre la web de la clínica", "Browse the clinic's website"), kind: "demo", note: t("Marca ficticia, con escenas generadas con IA.", "Fictional brand, with AI-generated scenes.") },
      { href: t("https://clinica.mmorera.agency/panel/plan", "https://clinica.mmorera.agency/panel/plan"), label: t("Abre el plan de una paciente", "Open a patient's plan"), kind: "demo", note: t("Datos de ejemplo: ocho pacientes con su plan en curso.", "Sample data: eight patients with a plan under way.") },
    ],
    embeddable: false,
    accent: "#D9B48F",
    year: "2026",
    kind: t("Demo propia · Clínica estética", "Own demo · Aesthetic clinic"),
    proof: {
      problem: t("Llevar el plan de cada paciente de una clínica estética sin planillas sueltas, y mostrar los tratamientos con cuidado.", "Keep each patient's plan at an aesthetic clinic without loose spreadsheets, and show the treatments with care."),
      now: t("La web con sus tratamientos y un panel donde el plan se marca sobre el cuerpo, con presupuesto en cuotas y recordatorio discreto.", "The website with its treatments and a panel where the plan is marked on the body, with instalment quotes and a discreet reminder."),
      metric: { value: "12", label: t("tratamientos en cuatro categorías", "treatments in four categories"), verified: true },
      humanStep: t("La valoración y la indicación las hace el profesional; el panel ordena el plan.", "The practitioner does the assessment and decides the treatment; the panel keeps the plan in order."),
      pending: t("Es una demo con datos de ejemplo: no da turnos reales.", "It's a demo with sample data: it doesn't book real appointments."),
    },
    status: "archive",
  },
  {
    // Demo propia sobre Oficio (lava, apps/premium). Fuente: la demo en vivo (12/12) y la bitácora
    // de central (lava #826, #836, #844). Marca y pacientes de ejemplo; escenas generadas con IA.
    slug: "dental-norte",
    title: t("Dental Norte", "Dental Norte"),
    summary: t(
      "Una clínica dental de muestra: la web con sus tratamientos y un plan pieza por pieza, con la boca en 3D y cada diente numerado.",
      "A sample dental clinic: the website with its treatments and a tooth-by-tooth plan, with the mouth in 3D and every tooth numbered.",
    ),
    tracks: ["create", "build"],
    role: t("Producto propio: diseño, escenas generadas con IA y desarrollo.", "My own product: design, AI-generated scenes and development."),
    challenge: t(
      "Que el paciente entienda qué le van a hacer y que la clínica siga el tratamiento de cada pieza sin perderse.",
      "Help the patient understand what's going to be done and let the clinic follow the treatment of each tooth without losing track.",
    ),
    constraints: [
      t("Marca y pacientes de ejemplo: no representa a ninguna clínica real.", "A sample brand and patients: it doesn't represent any real clinic."),
      t("La boca en 3D y las escenas son generadas: no hay pacientes reales.", "The 3D mouth and the scenes are generated: there are no real patients."),
      t("Lo que se manda al paciente no puede exponer su tratamiento.", "What goes out to the patient can't expose their treatment."),
    ],
    decisions: [
      t("El plan se arma por pieza, con la numeración FDI: 28 dientes en cuatro cuadrantes.", "The plan is built tooth by tooth, with FDI numbering: 28 teeth in four quadrants."),
      t("La boca en 3D se abre y se cierra para ver cada arcada.", "The 3D mouth opens and closes to show each arch."),
      t("«Así funciona»: cada tratamiento con su antes, su durante y su después.", "“How it works”: each treatment with its before, during and after."),
      t("Presupuesto en cuotas y un recordatorio que no nombra el tratamiento.", "Instalment quotes and a reminder that doesn't name the treatment."),
    ],
    result: t(
      "Una demo en vivo con la web de la clínica, el pedido de visita y el plan pieza por pieza, con datos de ejemplo.",
      "A live demo with the clinic's website, the visit request and the tooth-by-tooth plan, with sample data.",
    ),
    evidence: [ownDemo],
    stack: ["Next.js", "TypeScript", "Three.js", "Oficio", t("Video con IA", "AI video")],
    media: [
      { src: "/portfolio/dental-norte/portada.jpg", alt: t("Portada de la web de Dental Norte", "Dental Norte website home page") },
      { src: "/portfolio/dental-norte/plan.jpg", alt: t("El plan pieza por pieza con la boca en 3D en el panel de Dental Norte", "The tooth-by-tooth plan with the 3D mouth in the Dental Norte panel") },
    ],
    liveUrl: "https://dental.mmorera.agency/",
    tryIt: [
      { href: t("https://dental.mmorera.agency/", "https://dental.mmorera.agency/"), label: t("Pide una visita en la web", "Request a visit on the website"), kind: "demo", note: t("Marca ficticia: el pedido no llega a ninguna clínica.", "Fictional brand: the request doesn't reach any clinic.") },
      { href: t("https://dental.mmorera.agency/panel/plan", "https://dental.mmorera.agency/panel/plan"), label: t("Abre el plan pieza por pieza", "Open the tooth-by-tooth plan"), kind: "demo", note: t("Datos de ejemplo.", "Sample data.") },
    ],
    embeddable: false,
    accent: "#5ED3B3",
    year: "2026",
    kind: t("Demo propia · Clínica dental", "Own demo · Dental clinic"),
    proof: {
      problem: t("Que el paciente entienda su tratamiento y que la clínica siga cada pieza sin perderse.", "Help the patient understand their treatment and let the clinic follow each tooth without losing track."),
      now: t("La web con sus tratamientos y un plan pieza por pieza sobre la boca en 3D, con presupuesto en cuotas.", "The website with its treatments and a tooth-by-tooth plan on the 3D mouth, with instalment quotes."),
      metric: { value: "28", label: t("piezas numeradas en el plan, en cuatro cuadrantes", "numbered teeth in the plan, in four quadrants"), verified: true },
      humanStep: t("El diagnóstico y el plan los decide el odontólogo; el sistema los ordena y los explica.", "The dentist decides the diagnosis and the plan; the system keeps them in order and explains them."),
      pending: t("Es una demo con datos de ejemplo: no da turnos reales.", "It's a demo with sample data: it doesn't book real appointments."),
    },
    status: "archive",
  },
  {
    // Tienda demo sobre Oficio (lava, apps/storefront; lava #970). Fuente: la demo en vivo (12/12)
    // y ASSETS.md de la tienda: marca sintética, personas y objetos generados con IA.
    slug: "tienda-3d-plus",
    title: t("3D Plus", "3D Plus"),
    summary: t(
      "Una tienda de impresión 3D de muestra en Montevideo, hecha con la tienda de Oficio: la colección, el pedido a medida desde una foto o un boceto y el retiro en dos locales.",
      "A sample 3D printing shop in Montevideo, built on the Oficio store: the collection, custom orders from a photo or a sketch and pickup at two locations.",
    ),
    tracks: ["create", "build"],
    role: t("Producto propio: diseño, escenas generadas con IA y desarrollo.", "My own product: design, AI-generated scenes and development."),
    challenge: t(
      "Vender piezas impresas en 3D, de catálogo y a medida, sin que pedir algo único se vuelva complicado.",
      "Sell 3D-printed pieces, from the catalogue and made to order, without making a one-off order complicated.",
    ),
    constraints: [
      t("Marca ficticia: las personas y los objetos de las imágenes son generados con IA.", "A fictional brand: the people and objects in the images are AI-generated."),
      t("En la demo, el pedido a medida no se envía.", "In the demo, the custom order isn't sent."),
    ],
    decisions: [
      t("El pedido a medida en cuatro pasos: la foto o el boceto, el modelo, la impresión y la pintura, y la entrega.", "Custom orders in four steps: the photo or sketch, the model, printing and painting, and delivery."),
      t("«Cuéntanos tu idea»: seis materiales para elegir y un archivo adjunto.", "“Tell us your idea”: six materials to choose from and a file upload."),
      t("Capítulos en video que avanzan con el scroll.", "Video chapters that move forward with the scroll."),
      t("Bolsa, pedidos y guardados, con retiro en Cordón o en el taller de Ciudad Vieja.", "Bag, orders and saved items, with pickup in Cordón or at the Ciudad Vieja workshop."),
    ],
    result: t(
      "Una tienda demo en vivo, con su propio dominio, sobre el mismo sistema que usa Oficio.",
      "A live demo store, on its own domain, running on the same system as Oficio.",
    ),
    evidence: [ownDemo],
    stack: ["Next.js", "TypeScript", "Three.js", "Oficio", t("Video con IA", "AI video")],
    media: [
      { src: "/portfolio/tienda-3d-plus/portada.jpg", alt: t("Portada de la tienda 3D Plus", "3D Plus store home page") },
      { src: "/portfolio/tienda-3d-plus/coleccion.jpg", alt: t("La colección de 3D Plus", "The 3D Plus collection") },
    ],
    liveUrl: "https://3dplus.mmorera.agency/",
    tryIt: [
      { href: t("https://3dplus.mmorera.agency/3d-plus/coleccion", "https://3dplus.mmorera.agency/3d-plus/coleccion"), label: t("Recorre la colección", "Browse the collection"), kind: "demo", note: t("Marca ficticia: no vende piezas reales.", "Fictional brand: it doesn't sell real pieces.") },
      { href: t("https://3dplus.mmorera.agency/3d-plus#cuentanos", "https://3dplus.mmorera.agency/3d-plus#cuentanos"), label: t("Cuéntale tu idea", "Tell it your idea"), kind: "demo", note: t("El formulario de la demo no envía nada.", "The demo form doesn't send anything.") },
    ],
    embeddable: false,
    accent: "#F2A33A",
    year: "2026",
    kind: t("Demo propia · Tienda de impresión 3D", "Own demo · 3D printing shop"),
    proof: {
      problem: t("Vender piezas impresas en 3D, de catálogo y a medida, sin que pedir algo único sea complicado.", "Sell 3D-printed pieces, from the catalogue and made to order, without making a one-off order complicated."),
      now: t("Una tienda con colección, pedido a medida en cuatro pasos y retiro en dos locales.", "A store with a collection, four-step custom orders and pickup at two locations."),
      metric: { value: "11", label: t("piezas en seis categorías", "pieces in six categories"), verified: true },
      pending: t("Es una demo con marca ficticia: no cobra ni envía pedidos.", "It's a demo with a fictional brand: it doesn't charge or ship orders."),
    },
    status: "archive",
  },
  {
    slug: "new-brothers-barberia",
    title: t("New Brothers Barbería", "New Brothers Barbershop"),
    summary: t("Barbería premium con reserva online y un CRM propio: agenda, clientes, caja y liquidaciones en un solo panel.", "A premium barbershop with online booking and its own CRM: schedule, clients, cash and barber payouts in one panel."),
    tracks: ["build", "scale"],
    role: t("Producto, arquitectura de datos y desarrollo full-stack.", "Product, data architecture and full-stack development."),
    challenge: t("Reunir reservas, clientes, caja y liquidaciones de una barbería en un solo sistema, sin depender de un CRM externo.", "Bring a barbershop's bookings, clients, cash and payouts into one system, without depending on an external CRM."),
    constraints: [t("Decisiones rápidas desde el teléfono.", "Quick decisions on mobile."), t("Cuatro roles con permisos distintos: cliente, barbero, gerente y admin.", "Four roles with different permissions: client, barber, manager and admin.")],
    decisions: [t("Reserva en seis pasos, una decisión por paso.", "Six-step booking, one decision per step."), t("Un CRM propio sobre Supabase en lugar de uno externo.", "Its own CRM on Supabase instead of an external one."), t("Las reglas del negocio viven en la base: agenda sin solapes, cierre de caja y liquidaciones.", "Business rules live in the database: no double booking, cash close and barber payouts.")],
    result: t("La reserva se vuelve autoservicio y el negocio se gestiona desde su propio panel: agenda, clientes, caja, stock y liquidaciones.", "Booking becomes self-service and the business runs from its own panel: schedule, clients, cash, stock and payouts."),
    evidence: [liveEvidence],
    stack: ["Next.js", "Supabase", "PostgreSQL", "POS", t("IA", "AI")],
    media: [{ src: "/portfolio/nb-barber-cover.jpg", alt: t("Sitio de New Brothers Barbería", "New Brothers Barbershop website") }],
    liveUrl: "https://nb-barber.vercel.app/",
    // «Pruébalo tú»: rutas verificadas en T28 (docs/triada/gemini/T28-pruebalo.md).
    tryIt: [
      { href: t("https://nb-barber.vercel.app/reservar", "https://nb-barber.vercel.app/reservar"), label: t("Prueba la reserva en 6 pasos", "Try the 6-step booking"), kind: "demo" },
      { href: t("https://nb-barber.vercel.app/admin-login", "https://nb-barber.vercel.app/admin-login"), label: t("Entra al CRM", "Open the CRM"), kind: "demo", note: t("Con el botón de acceso demo; incluye el asistente con base de conocimiento.", "Use the demo access button; it includes the assistant with its knowledge base.") },
    ],
    accent: "#D4AF37",
    // Ficha: docs/films/dossiers/otros-casos.md (New Brothers). No tiene cobro en línea.
    proof: {
      problem: t("Reunir reservas, clientes, caja y liquidaciones de una barbería en un solo sistema, sin un CRM externo.", "Bring a barbershop's bookings, clients, cash and payouts into one system, without an external CRM."),
      now: t("Reserva en 6 pasos y un panel propio con agenda, clientes, caja, stock y liquidaciones.", "A 6-step booking and its own panel with schedule, clients, cash, stock and payouts."),
      metric: { value: "14", label: t("secciones en un solo panel, de la agenda a las liquidaciones", "sections in one panel, from the schedule to the payouts"), verified: true },
      humanStep: t("El cobro lo hace una persona en el mostrador: efectivo, tarjeta, transferencia o Mercado Pago.", "A person takes payment at the counter: cash, card, transfer or Mercado Pago."),
    },
    status: "archive",
  },
  {
    // Demo propia de portfolio, con marca ficticia. Fuente: README.md de `viajes-demo` y la demo
    // publicada (16/11). Todas las escenas son generadas con IA: no hay personas reales.
    slug: "vespera",
    title: t("Vespera", "Vespera"),
    summary: t(
      "Una agencia de viajes ficticia, «Europa para dos»: la portada es un vuelo que se recorre con el scroll, con la ventanilla, el avión entre nubes y la llegada a cada ciudad.",
      "A fictional travel agency, “Europe for two”: the home page is a flight you scroll through, with the window, the plane among clouds and the arrival in each city.",
    ),
    tracks: ["create", "build"],
    role: t("Demo propia de portfolio: dirección de arte, escenas generadas con IA y desarrollo.", "My own portfolio demo: art direction, AI-generated scenes and development."),
    challenge: t(
      "Que la web de una agencia de viajes a medida se viva como el viaje desde la primera pantalla, y no como un catálogo de paquetes.",
      "Make a tailor-made travel agency's website feel like the trip from the first screen, not like a catalogue of packages.",
    ),
    constraints: [
      t("Marca, nombre y pasajes ficticios: no representa a ninguna agencia real.", "A fictional brand, name and tickets: it doesn't represent any real agency."),
      t("Todas las escenas y las imágenes son generadas con IA; no hay personas reales.", "Every scene and image is AI-generated; there are no real people."),
      t("El vuelo se guía con el scroll y también se puede recorrer con el movimiento reducido.", "The flight is driven by scroll and can also be viewed with reduced motion."),
    ],
    decisions: [
      t("La portada es el vuelo: la ventanilla, el avión de perfil y la llegada a cada ciudad entre nubes.", "The home page is the flight: the window, the plane in profile and the arrival in each city through the clouds."),
      t("El avión visto desde arriba es la transición: descubre la ciudad que sigue por detrás de sus alas.", "The plane seen from above is the transition: it reveals the next city behind its wings."),
      t("Cada destino deja su tarjeta y un sello de pasaporte, y el pie de la página es el pasaje.", "Each destination leaves its card and a passport stamp, and the page footer is the boarding pass."),
      t("«Tu ruta»: un globo donde el recorrido se arma por ciudades, con la tarjeta de embarque para dos.", "“Your route”: a globe where the trip is built city by city, with a boarding pass for two."),
      t("Postales en profundidad: cada ciudad en capas, con el avión que rompe el marco.", "Postcards with depth: each city in layers, with the plane breaking out of the frame."),
    ],
    result: t(
      "Una demo publicada, en español y en inglés, que muestra cómo queda una landing de viajes contada como cine.",
      "A published demo, in Spanish and English, that shows what a travel landing page looks like when it's told as cinema.",
    ),
    evidence: [t("Demo publicada con marca ficticia y escenas generadas con IA.", "Published demo with a fictional brand and AI-generated scenes.")],
    stack: ["Next.js", "React", "TypeScript", "GSAP", "MapLibre", t("Video e imágenes con IA", "AI video and images")],
    media: [{ src: "/portfolio/trailers/vespera-poster.jpg", alt: t("El avión de Vespera de perfil sobre un mar de nubes", "The Vespera plane in profile above a sea of clouds") }],
    liveUrl: "https://vespera-demo-psi.vercel.app/",
    tryIt: [
      { href: t("https://vespera-demo-psi.vercel.app/", "https://vespera-demo-psi.vercel.app/en"), label: t("Recorre el vuelo de Vespera", "Take the Vespera flight"), kind: "demo", note: t("Marca ficticia. Baja con el scroll: el avión cruza entre ciudad y ciudad.", "Fictional brand. Scroll down: the plane crosses between one city and the next.") },
    ],
    embeddable: false,
    accent: "#F08A72",
    year: "2026",
    kind: t("Demo propia · Agencia de viajes", "Own demo · Travel agency"),
    proof: {
      problem: t("Que una agencia de viajes a medida se sienta como el viaje desde la primera pantalla.", "Make a tailor-made travel agency feel like the trip from the first screen."),
      now: t("Un vuelo guiado por el scroll, un armador de ruta sobre el globo y postales en profundidad.", "A scroll-driven flight, a route builder on a globe and postcards with depth."),
      metric: { value: "6", label: t("destinos con su llegada entre nubes y su sello de pasaporte", "destinations with their arrival through the clouds and their passport stamp"), verified: true },
      humanStep: t("El armador de ruta entrega una primera idea; las rutas, las fechas y la disponibilidad las confirma una persona.", "The route builder gives a first idea; a person confirms routes, dates and availability."),
      pending: t("Es una demo con marca ficticia: no vende viajes ni toma reservas.", "It's a demo with a fictional brand: it doesn't sell trips or take bookings."),
    },
    trailer: {
      mp4: "/portfolio/trailers/vespera.mp4",
      webm: "/portfolio/trailers/vespera.webm",
      poster: "/portfolio/trailers/vespera-poster.jpg",
      seconds: 27,
      caption: t(
        "El vuelo de la portada, de corrido: la ventanilla, el avión y la llegada a Venecia, París y Granada. Escenas generadas con IA.",
        "The home page flight, start to finish: the window, the plane and the arrival in Venice, Paris and Granada. AI-generated scenes.",
      ),
    },
    status: "archive",
  },
  {
    // Source: output/portfolio-v1/canavacation. Static-only until Mario's case cinematic is ready.
    slug: "cana-vacations",
    title: t("Cana Vacations", "Cana Vacations"),
    summary: t(
      "Experiencia bilingüe de viajes en Punta Cana para explorar excursiones, comparar planes Classic y VIP y preparar una cotización guiada. Se muestra una implementación local; no se verificó que coincida con el dominio activo.",
      "A bilingual Punta Cana travel experience to explore excursions, compare Classic and VIP plans, and prepare a guided quote. This is a local implementation; its match to the active domain has not been verified.",
    ),
    tracks: ["create", "build"],
    role: t(
      "Estructura del producto, diseño visual y desarrollo frontend de un recorrido de viaje bilingüe.",
      "Product structure, visual design and frontend development for a bilingual travel journey.",
    ),
    challenge: t(
      "Hacer más fácil comparar excursiones, entender las opciones de transporte y preparar una solicitud sin perderse entre pasos.",
      "Make it easier to compare excursions, understand pickup options and prepare an enquiry without losing the thread.",
    ),
    constraints: [
      t("La experiencia presenta contenido en español e inglés.", "The experience presents content in Spanish and English."),
      t("Los planes Classic y VIP se muestran junto a la selección de excursiones.", "Classic and VIP plans are presented alongside excursion selection."),
      t("La cotización considera cantidad de viajeros y zona de pickup antes del formulario guiado.", "The quote flow considers traveler count and pickup zone before the guided form."),
    ],
    decisions: [
      t("Separar descubrimiento, selección del plan y solicitud de cotización en etapas legibles.", "Separate discovery, plan selection and quote request into legible steps."),
      t("Usar una cotización guiada que calcula un total y presenta el depósito opcional como desglose, sin afirmar que se haya procesado un pago.", "Use a guided quote that calculates a total and presents an optional deposit breakdown, without claiming that a payment was processed."),
      t("Mantener la jerarquía del escritorio y reorganizar acciones y contenido para la pantalla móvil.", "Keep the desktop hierarchy while reorganizing actions and content for mobile."),
    ],
    result: t(
      "La implementación local conecta exploración, elección del plan y preparación de la cotización. No se verificó el despliegue actual ni se afirman reservas o ingresos.",
      "The local implementation connects discovery, plan selection and quote preparation. The current deployment has not been verified, and no booking or revenue results are claimed.",
    ),
    evidence: [t(
      "Capturas de la implementación local en escritorio y móvil; el estado del dominio activo no está verificado.",
      "Desktop and mobile captures of the local implementation; the active domain status is unverified.",
    )],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    media: [
      { src: "/portfolio/brands/cana-vacations/atlas-litoral-cana-cover.webp", alt: t("Portada estática de Cana Vacations con capturas de escritorio y móvil", "Cana Vacations static cover with desktop and mobile captures") },
      { src: "/portfolio/brands/cana-vacations/shots/desktop.png", alt: t("Página de inicio de la implementación local de Cana Vacations en escritorio", "Cana Vacations local implementation homepage on desktop") },
      { src: "/portfolio/brands/cana-vacations/shots/mobile.png", alt: t("Página de inicio de la implementación local de Cana Vacations en móvil", "Cana Vacations local implementation homepage on mobile") },
    ],
    accent: "#1C7EA8",
    kind: t("Viajes · implementación local", "Travel · local implementation"),
    status: "archive",
    cinematicPending: true,
  },
  {
    slug: "autohub-360",
    title: t("AutoHub 360", "AutoHub 360"),
    summary: t("Un catálogo de vehículos que convierte la exploración 360° en parte natural de la compra.", "A vehicle catalogue that makes 360° exploration a natural part of the buying journey."),
    tracks: ["create", "build"],
    role: t("Diseño de experiencia, interfaz y desarrollo WebGL.", "Experience design, interface and WebGL development."),
    challenge: t("Presentar inventario automotor inmersivo sin convertir cada consulta en una carga pesada o frágil.", "Present immersive vehicle inventory without turning every visit into a heavy or fragile load."),
    constraints: [
      t("Imágenes 360° de alto peso.", "Heavy 360° image assets."),
      t("Uso frecuente desde móviles.", "Frequent mobile usage."),
    ],
    decisions: [
      t("Carga progresiva y jerarquía visual centrada en el vehículo.", "Progressive loading and a visual hierarchy centred on the vehicle."),
      t("Interacción 360° directa, sin controles innecesarios.", "Direct 360° interaction without unnecessary controls."),
    ],
    result: t("El catálogo se siente más tangible y mantiene un recorrido claro desde la exploración hasta la consulta.", "The catalogue feels more tangible while keeping a clear path from exploration to enquiry."),
    evidence: [liveEvidence],
    stack: ["Next.js", "WebGL", "Three.js", "Tailwind CSS"],
    media: [{ src: "/portfolio/autohub-cover-v2.webp", alt: t("Interfaz de AutoHub 360", "AutoHub 360 interface") }],
    liveUrl: "https://auto-indol-five.vercel.app/",
    accent: "#DC2626",
    status: "archive",
  },
  {
    slug: "lnb-saas",
    title: t("La Nueva Brasil", "La Nueva Brasil"),
    summary: t("Plataforma gastronómica y SaaS operativo para pastelería y cafetería de especialidad con configuradores interactivos, fidelización Crumb Club y suscripciones LNB Pass.", "Gastronomic platform and operational SaaS for specialty bakery and coffee shop with interactive studios, Crumb Club loyalty, and LNB Pass subscriptions."),
    tracks: ["build", "scale"],
    role: t("Arquitectura de información, diseño de producto y desarrollo.", "Information architecture, product design and development."),
    challenge: t("Integrar pedidos rápidos de playa, personalización de tortas por capas y fidelización recurrente en una única experiencia sin fricción.", "Integrate beach express orders, layer-by-layer cake customization, and recurring customer loyalty into a seamless experience."),
    constraints: [t("Múltiples unidades de negocio (cafetería, panadería, catering, tortas a medida).", "Multiple business units (coffee shop, bakery, catering, custom cakes)."), t("Operación en temporada de alta demanda en Punta del Este.", "High-demand seasonal operation in Punta del Este.")],
    decisions: [t("Modular la plataforma en Craving Studios dedicados (Cake Studio, Pizza, Burger, Empanadas).", "Modularize the platform into dedicated Craving Studios (Cake Studio, Pizza, Burger, Empanadas)."), t("Implementar club de puntos Crumb Club y membresía LNB Pass con retiro express sin filas.", "Implement Crumb Club rewards and LNB Pass membership with zero-queue express pickup.")],
    result: t("Una plataforma que reúne pedidos con retiro express programado, tortas por capas, el club de puntos Crumb Club y la suscripción LNB Pass.", "One platform bringing together scheduled express pickup orders, layer-by-layer cakes, the Crumb Club points program and the LNB Pass subscription."),
    evidence: [liveEvidence],
    stack: ["Next.js", "React", "Tailwind CSS", "Product Design"],
    media: [{ src: "/portfolio/lnb-saass.webp", alt: t("Dashboard de La Nueva Brasil", "La Nueva Brasil platform dashboard") }],
    liveUrl: "https://lnb-saass.vercel.app/",
    accent: "#D97706",
    status: "archive",
  },
  {
    slug: "hub-profesional-ai",
    title: t("Hub Profesional", "Hub Profesional"),
    summary: t(
      "Plataforma de plantillas premium y herramientas de autoridad para profesionales independientes, con la suite insignia de Mecánica Premium.",
      "Premium template platform and authority engines for independent professionals, featuring the flagship Mechanics suite.",
    ),
    tracks: ["create", "build"],
    role: t("Dirección de diseño, arquitectura frontend y desarrollo de plantillas.", "Design direction, frontend architecture and template development."),
    challenge: t("Elevar la percepción de valor de profesionales independientes mediante herramientas de autoridad que transformen tráfico en clientes calificados.", "Elevate the perceived value of independent professionals with authority tools that transform traffic into qualified clients."),
    constraints: [t("6 rubros con necesidades narrativas y cromáticas distintas.", "6 industries with distinct narrative and color requirements."), t("Estética Dark Mode de alta gama y carga instantánea.", "High-end Dark Mode aesthetics with instant page loads.")],
    decisions: [t("Construir sobre Next.js 15 con metamorfosis dinámica de estilos en el cliente.", "Build on Next.js 15 with dynamic client-side style transitions."), t("Desplegar la suite de Mecánica Premium como caso insignia de alta fidelidad.", "Deploy the Mechanics suite as the high-fidelity flagship showcase.")],
    result: t("Una plataforma con 6 plantillas por rubro, diseño mobile-first y cambio de especialidad en vivo.", "A platform with 6 field templates, mobile-first design and live specialty switching."),
    evidence: [liveEvidence],
    stack: ["Next.js 15", "Tailwind CSS", "Dark Mode", "Authority Templates"],
    media: [{ src: "/portfolio/brands/hub-profesional-ai/shots/hero.jpg", alt: t("Interfaz de Hub Profesional", "Hub Profesional interface") }],
    liveUrl: "https://profecionalcv.vercel.app/",
    accent: "#FF3B30",
    status: "archive",
  },
  {
    slug: "evowrap",
    title: t("EvoWrap", "EvoWrap"),
    summary: t("Una experiencia visual para presentar personalización vehicular con una percepción más premium.", "A visual experience that presents vehicle customisation with a more premium feel."),
    tracks: ["create", "build"],
    role: t("Dirección visual, diseño de interacción y frontend.", "Visual direction, interaction design and frontend."),
    challenge: t("Traducir un servicio físico y visual a una experiencia digital que impulse la consulta.", "Translate a physical, visual service into a digital experience that encourages enquiries."),
    constraints: [t("Material visual protagonista.", "Visual material as the protagonist."), t("Necesidad de velocidad y claridad comercial.", "Need for speed and commercial clarity.")],
    decisions: [t("Usar el vehículo y los acabados como navegación visual.", "Use the vehicle and finishes as visual navigation."), t("Contener el motion para conservar una lectura premium.", "Keep motion restrained to preserve a premium reading experience.")],
    result: t("La marca gana una presentación más propia y un camino de contacto fácil de entender.", "The brand gains a more distinctive presentation and an easy-to-understand contact path."),
    evidence: [liveEvidence],
    stack: ["Next.js", "Motion", "Creative Direction", "SEO"],
    media: [{ src: "/portfolio/evowrap.webp", alt: t("Experiencia web de EvoWrap", "EvoWrap web experience") }],
    liveUrl: "https://evowrap.vercel.app/",
    accent: "#F59E0B",
    status: "archive",
  },
  {
    slug: "punta-360",
    title: t("Punta 360", "Punta 360"),
    summary: t(
      "Marketing visual y plataforma de producción inmobiliaria premium en Punta del Este: fotografía editorial, tours inmersivos 3D, cinematografía aérea y planes de suscripción para agentes.",
      "Visual marketing and luxury real-estate production platform in Punta del Este: editorial photography, 3D immersive tours, aerial cinematography and agent subscriptions.",
    ),
    tracks: ["create", "build", "scale"],
    role: t(
      "Dirección visual, plataforma web, catálogo de producción multimedia y arquitectura de planes.",
      "Visual direction, web platform, multimedia production catalog and tier architecture.",
    ),
    challenge: t(
      "Transformar la presentación de propiedades de lujo reduciendo la fricción para compradores a distancia y estandarizando la producción para agencias.",
      "Elevate luxury property presentation to eliminate friction for remote buyers while standardizing production for agencies.",
    ),
    constraints: [
      t("Contenido visual de altísima resolución optimizado para carga ágil.", "Ultra high-resolution visual assets optimized for rapid loading."),
      t("Presentación de 4 disciplinas de producción y comparación técnica HDR.", "Presentation of 4 production disciplines and technical HDR comparison."),
      t("Tres perfiles operativos: propietarios, agentes y equipo interno.", "Three operational profiles: owners, agents and internal team."),
    ],
    decisions: [
      t("Estructura de 4 disciplinas de marketing: Fotografía Editorial, Tour Inmersivo 3D, Cinematografía Aérea y Redes.", "Structure of 4 marketing disciplines: Editorial Photography, 3D Immersive Tour, Aerial Cinematography and Socials."),
      t("Proceso estandarizado en 4 pasos: Agenda, Producción Visual, Lanzamiento Global y Cierre.", "Standardized 4-step workflow: Booking, Visual Production, Global Launch and Closing."),
      t("Catálogo de suscripciones para agentes con 3 niveles: Agente Solo, Agencia Growth y Scale.", "Agent subscription catalog with 3 tiers: Agente Solo, Agencia Growth and Scale."),
      t("Comparador interactivo de calidad: HDR Profesional vs Foto Celular.", "Interactive quality comparison demo: Professional HDR vs Mobile Photo."),
    ],
    result: t(
      "Una plataforma visual que reúne fotografía editorial, tours 3D, video aéreo y planes para agentes en un solo catálogo.",
      "A visual platform bringing editorial photography, 3D tours, aerial video and agent plans together in one catalog.",
    ),
    evidence: [liveEvidence],
    stack: ["Next.js", "Tailwind CSS", "Geist", "Multimedia"],
    media: [{ src: "/portfolio/brands/punta-360/shots/owners.jpg", alt: t("Portal de Punta360", "Punta360 portal") }],
    liveUrl: "https://punta-360.vercel.app/",
    accent: "#F59E0B",
    status: "archive",
  },
  {
    slug: "america-tramites",
    title: t("América Trámites", "América Trámites"),
    summary: t(
      "Asistencia administrativa y educación documental para la comunidad hispana: clasificador de intención, catálogo por familias y derivación responsable.",
      "Administrative assistance and document education for the Hispanic community: intent classifier, family catalog and responsible referral.",
    ),
    tracks: ["build", "scale"],
    role: t("Diseño de flujo, arquitectura de información y frontend interactivo.", "Flow design, information architecture and interactive frontend."),
    challenge: t(
      "Clarificar opciones y alcance documental para una comunidad vulnerable a falsas promesas o desinformación.",
      "Clarify options and document scope for a community vulnerable to false promises or misinformation.",
    ),
    constraints: [
      t("Límites éticos y legales visibles: sin asesoría legal ni falsas garantías.", "Visible ethical and legal boundaries: no legal advice or false guarantees."),
      t("Acceso móvil y derivación directa a WhatsApp con contexto.", "Mobile access and direct WhatsApp routing with context."),
    ],
    decisions: [
      t("Clasificador interactivo de entrada por tres rutas: emprender, tramitar y aprender.", "Inbound interactive classifier across three routes: enterprise, filings and learning."),
      t("Catálogo de cuatro trámites en tres familias con alcance y checklist previo.", "Catalog of four filings across three families with scope and preliminary checklist."),
      t("Formulario contextual que valida en cliente y deriva directamente sin guardar datos.", "Contextual form validating in-client and routing directly without storing data."),
    ],
    result: t(
      "Un portal con transparencia institucional donde la persona entiende el alcance antes de solicitar apoyo.",
      "An institutional portal with transparency where users understand the scope before seeking support.",
    ),
    evidence: [liveEvidence],
    stack: ["React", "Tailwind CSS", "Vite", t("Validación en cliente", "Client-side validation")],
    media: [{ src: "/portfolio/america-cover.webp", alt: t("Portal de América Trámites", "América Trámites portal") }],
    liveUrl: "https://atreact.vercel.app/",
    accent: "#BE0000",
    status: "archive",
  },
  {
    slug: "doge-sm",
    title: t("DOGE.S.M LLC", "DOGE.S.M LLC"),
    summary: t(
      "Limpieza técnica y preservación de activos inmobiliarios en Miami: catálogo de membresías en 3 niveles, flujo de solicitud en 4 pasos y tienda de insumos profesionales.",
      "Technical cleaning and architectural asset preservation in Miami: 3-tier membership catalog, 4-step request flow and professional supplies store.",
    ),
    tracks: ["create", "build"],
    role: t(
      "Dirección visual Titanium Noir, experiencia digital, catálogo de membresías y frontend.",
      "Titanium Noir visual direction, digital experience, membership catalog and frontend.",
    ),
    challenge: t(
      "Presentar un servicio de mantenimiento de alta gama con transparencia técnica en métodos y estructura clara de precios por frecuencia.",
      "Present a high-end maintenance service with technical transparency across methods and clear cadence pricing.",
    ),
    constraints: [
      t("Presupuesto dependiente de evaluación técnica presencial del inmueble.", "Estimate subject to preliminary on-site property technical evaluation."),
      t("Especialidades técnicas con equipamiento comercial (WFP agua pura, presión calibrada).", "Technical disciplines with commercial equipment (WFP pure water, calibrated pressure)."),
      t("Acceso ágil y derivación directa a WhatsApp sin fricción administrativa.", "Agile access and direct WhatsApp routing without administrative friction."),
    ],
    decisions: [
      t("Oferta por niveles en 3 membresías (Essential, Signature y Estate) con cadencias de 30, 14 y 7 días.", "Tiered offer in 3 memberships (Essential, Signature and Estate) with 30, 14 and 7 day cadences."),
      t("Flujo de solicitud en 4 etapas: alcance, estimado técnico, agenda de cuadrilla y reporte de control fotográfico.", "4-step request flow: scope, technical estimate, crew scheduling and photographic inspection report."),
      t("Presentación técnica de 3 especialidades: Cristales WFP sin químicos, Presión Calibrada y Extracción Térmica.", "Technical breakdown of 3 disciplines: chemical-free WFP glass, calibrated pressure and thermal extraction."),
      t("Catálogo de insumos profesionales organizado en 7 departamentos de tienda.", "Professional supplies catalog organized across 7 store departments."),
    ],
    result: t(
      "Una presencia digital con estética Titanium Noir y un catálogo transparente de métodos, membresías e insumos.",
      "A digital presence with Titanium Noir aesthetics and a transparent catalog of methods, memberships and supplies.",
    ),
    evidence: [liveEvidence],
    stack: ["Next.js", "Tailwind CSS", "TypeScript", t("Catálogo de tienda", "Store catalog")],
    media: [{ src: "/portfolio/brands/doge-sm/shots/hero.jpg", alt: t("Portal de DOGE.S.M LLC", "DOGE.S.M LLC portal") }],
    liveUrl: "https://doge-27dp.vercel.app/",
    accent: "#D62828",
    status: "archive",
  },

];

export const FEATURED_CASES = studioProducts;
export const PROJECT_CASES: ProjectCase[] = [...FEATURED_CASES, ...ARCHIVE_CASES];

export function getProjectCase(slug: string) {
  return PROJECT_CASES.find((project) => project.slug === slug);
}
