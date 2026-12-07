import type { LocalizedText } from "@/types/site";
import { componentBox, type ArchifyArchitecture, type ArchifyComponent, type ArchifyLayout } from "../archify";
import type { ArchitectureBundle, ArchitectureOrientation } from "../bundle";

const t = (es: string, en: string): LocalizedText => ({ es, en });
const roles = [
  { id: "customer", type: "external" },
  { id: "web", type: "frontend" },
  { id: "server", type: "backend" },
  { id: "data", type: "database" },
  { id: "team", type: "frontend" },
] as const;

type NodeCopy = readonly [label: LocalizedText, description: LocalizedText];
type StudioFlow = {
  slug: string;
  title: string;
  nodes: readonly [NodeCopy, NodeCopy, NodeCopy, NodeCopy, NodeCopy];
  request: LocalizedText;
  operation: LocalizedText;
};

const coords: Record<ArchitectureOrientation, Array<ArchifyComponent["pos"]>> = {
  landscape: [[20, 94], [245, 94], [470, 94], [725, 38], [725, 150]],
  portrait: [[112, 20], [112, 125], [112, 230], [15, 355], [209, 355]],
};

function studioArchitecture(flow: StudioFlow): ArchitectureBundle {
  function variant(orientation: ArchitectureOrientation) {
    const portrait = orientation === "portrait";
    const components = roles.map<ArchifyComponent>((role, index) => ({
      ...role,
      label: flow.nodes[index][0].es,
      sublabel: flow.nodes[index][1].es,
      pos: coords[orientation][index],
      size: [portrait ? 180 : 195, 74],
    }));
    const connections = [
      { from: "customer", to: "web" },
      { from: "web", to: "server" },
      { from: "server", to: "data" },
      { from: "server", to: "team" },
    ];
    const diagram: ArchifyArchitecture = {
      schema_version: 1,
      diagram_type: "architecture",
      meta: { title: flow.title, views: [
        { id: "request", label: "Desde la web", focus: ["customer", "web", "server", "data"], note: flow.request.es },
        { id: "operation", label: "Operación", focus: ["server", "data", "team"], note: flow.operation.es },
      ] },
      components,
      connections,
    };

    const boxes = Object.fromEntries(components.map((component) => [component.id, componentBox(component)]));
    const layout: ArchifyLayout = {
      source: flow.slug,
      viewBox: portrait ? [404, 449] : [940, 244],
      components: components.map((component) => ({ id: component.id, ...boxes[component.id] })),
      boundaries: [],
      connections: connections.map(({ from, to }) => {
        const start = boxes[from];
        const end = boxes[to];
        const a: [number, number] = portrait ? [start.x + start.w / 2, start.y + start.h] : [start.x + start.w, start.y + start.h / 2];
        const b: [number, number] = portrait ? [end.x + end.w / 2, end.y] : [end.x, end.y + end.h / 2];
        let points = [a, b];
        if (portrait && a[0] !== b[0]) points = [a, [a[0], 331], [b[0], 331], b];
        if (!portrait && a[1] !== b[1]) points = [a, [694, a[1]], [694, b[1]], b];
        return { from, to, points };
      }),
    };
    return { diagram, layout };
  }

  const landscape = variant("landscape");
  const portrait = variant("portrait");
  return {
    slug: flow.slug,
    diagrams: { landscape: landscape.diagram, portrait: portrait.diagram },
    layouts: {
      landscape: { es: landscape.layout, en: landscape.layout },
      portrait: { es: portrait.layout, en: portrait.layout },
    },
    translation: {
      title: flow.title,
      components: Object.fromEntries(roles.map(({ id }, index) => [id, { label: flow.nodes[index][0].en, sublabel: flow.nodes[index][1].en }])),
      boundaries: {},
      connections: {},
      views: {
        request: { label: "From the website", note: flow.request.en },
        operation: { label: "Operations", note: flow.operation.en },
      },
    },
  };
}

// Flujos de las demos actuales, según la web y API de Lava, server/ de
// Sobremesa y las rutas y app/db/ de Te Cargo.
export const oficio = studioArchitecture({
  slug: "oficio",
  title: "Oficio",
  nodes: [
    [t("Cliente", "Customer"), t("Elige servicio y horario", "Chooses a service and time")],
    [t("Web del negocio", "Business website"), t("Servicios y reservas", "Services and bookings")],
    [t("API de Oficio", "Oficio API"), t("Disponibilidad y turnos", "Availability and bookings")],
    [t("PostgreSQL", "PostgreSQL"), t("Turnos, clientes y cobros", "Bookings and payments")],
    [t("Panel del equipo", "Staff dashboard"), t("Agenda, trabajos y caja", "Calendar, work and till")],
  ],
  request: t("El cliente elige hora en la web y la API registra el turno para el negocio.", "The customer picks a time online and the API books it for that business."),
  operation: t("El equipo abre la agenda y registra cómo avanzó cada trabajo y su cobro.", "Staff open the calendar and record job progress and payment."),
});

export const sobremesa = studioArchitecture({
  slug: "sobremesa",
  title: "Sobremesa",
  nodes: [
    [t("Comensal", "Guest"), t("Reserva o pide por QR", "Books or orders by QR")],
    [t("Carta y reservas", "Menu and bookings"), t("Web de cada local", "Each restaurant’s website")],
    [t("Servidor del local", "Restaurant server"), t("Reservas, mesas y comandas", "Bookings, tables and orders")],
    [t("SQLite", "SQLite"), t("Datos de cada local", "Data for each restaurant")],
    [t("Recepción y cocina", "Front desk and kitchen"), t("Mesas y comandas activas", "Tables and active orders")],
  ],
  request: t("Una reserva de la web o un pedido del QR entra al sistema de su propio restaurante.", "A website booking or QR order enters that restaurant’s own system."),
  operation: t("Recepción ve la reserva y cocina marca el estado de cada comanda.", "The front desk sees the booking and the kitchen updates each order."),
});

export const teCargo = studioArchitecture({
  slug: "te-cargo",
  title: "Te Cargo",
  nodes: [
    [t("Conductor", "Driver"), t("Busca un lugar para cargar", "Looks for a place to charge")],
    [t("Directorio y mapa", "Directory and map"), t("Conectores y horarios", "Connectors and times")],
    [t("Servidor Te Cargo", "Te Cargo server"), t("Reservas y sesiones", "Bookings and sessions")],
    [t("SQLite", "SQLite"), t("Puntos, reservas y sesiones", "Chargers and sessions")],
    [t("Vista del anfitrión", "Host dashboard"), t("Cargadores y llegadas", "Chargers and arrivals")],
  ],
  request: t("El conductor filtra conectores, elige un horario y registra su llegada.", "The driver filters connectors, chooses a time and checks in."),
  operation: t("El anfitrión administra sus puntos y sigue las reservas y llegadas.", "The host manages charge points and tracks bookings and arrivals."),
});
