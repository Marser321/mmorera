import type { LocalizedText } from "@/types/site";

const t = (es: string, en: string): LocalizedText => ({ es, en });

interface IdentityApplication {
  label: LocalizedText;
  image: string;
  alt: LocalizedText;
  note: LocalizedText;
  portrait?: boolean;
}

interface IdentityStudy {
  slug: string;
  name: string;
  applications: IdentityApplication[];
}

export const IDENTITY_STUDIES: IdentityStudy[] = [
  {
    slug: "te-cargo",
    name: "Te Cargo",
    applications: [
      {
        label: t("Portada", "Website"),
        image: "/portfolio/gallery/te-cargo/inicio-desktop.webp",
        alt: t("Portada de Te Cargo con un auto cargando junto a un edificio", "Te Cargo website showing a car charging by a building"),
        note: t("El verde oscuro acompaña la foto. El verde lima señala el botón para buscar dónde cargar.", "Dark green sits behind the photo. Lime green marks the button for finding a charger."),
      },
      {
        label: t("Directorio", "Directory"),
        image: "/portfolio/te-cargo/mapa.webp",
        alt: t("Mapa de Te Cargo con puntos de carga y filtros de búsqueda", "Te Cargo directory map with charging points and search filters"),
        note: t("En el mapa, el mismo acento distingue el punto seleccionado entre los demás. La compatibilidad y la disponibilidad quedan al lado de la ficha.", "On the map, the same accent singles out the selected charger. Compatibility and availability sit next to its details."),
      },
      {
        label: t("Placa QR", "QR plate"),
        image: "/portfolio/te-cargo/placa.webp",
        alt: t("Vista previa de la placa de Te Cargo con un código QR", "Preview of the Te Cargo charger plate with a QR code"),
        note: t("La propuesta de señalización lleva ese verde a la placa. El QR queda sobre blanco para que se pueda leer al llegar al cargador.", "The sign concept carries the same green onto the plate. The QR code sits on white for easy scanning on arrival."),
      },
    ],
  },
  {
    slug: "sobremesa",
    name: "Sobremesa",
    applications: [
      {
        label: t("Portada de Casa Bruma", "Casa Bruma cover"),
        image: "/portfolio/sobremesa/poster.webp",
        alt: t("Terraza de Casa Bruma sobre el mar", "Casa Bruma’s terrace overlooking the sea"),
        note: t("Casa Bruma parte de su terraza. El blanco sal y el azul tinta de su carta salen de la luz y el paisaje de la portada.", "Casa Bruma starts with its terrace. The salt white and ink blue of its menu come from the light and scenery of the cover."),
      },
      {
        label: t("Carta de Casa Bruma", "Casa Bruma menu"),
        image: "/portfolio/sobremesa/carta.webp",
        alt: t("Carta de Casa Bruma con fotos, nombres y precios de los platos", "Casa Bruma menu with dish photographs, names and prices"),
        note: t("En la carta, las fotos llevan el peso visual. La serif distingue los títulos y deja nombres y precios fáciles de comparar.", "On the menu, the photographs lead. Serif headings give the menu structure while dish names and prices stay easy to compare."),
      },
      {
        label: t("Reserva de El Puesto", "El Puesto booking"),
        image: "/portfolio/sobremesa/reserva.webp",
        alt: t("Pantalla de reserva de El Puesto que pregunta por el tamaño del grupo", "El Puesto booking screen asking for the party size"),
        note: t("El Puesto usa tonos cálidos y su propio logo. La reserva hace una pregunta por vez para que elegir mesa siga siendo fácil en el teléfono.", "El Puesto uses warmer colors and its own logo. Its booking asks one question at a time to keep choosing a table easy on a phone."),
      },
    ],
  },
  {
    slug: "oficio",
    name: "Oficio",
    applications: [
      {
        label: t("Web del negocio", "Business website"),
        image: "/portfolio/oficio/web.webp",
        alt: t("Portada de una barbería de ejemplo con el selector de turnos", "Sample barbershop website with its appointment selector"),
        note: t("La tipografía y la foto identifican a la barbería. Elegir servicio y hora forma parte de esa misma portada.", "Typography and photography identify the barbershop. Choosing a service and time happens right on that page."),
      },
      {
        label: t("Panel del equipo", "Staff dashboard"),
        image: "/portfolio/gallery/oficio/operacion-desktop.webp",
        alt: t("Panel de operación de Oficio con el resumen del día", "Oficio operations dashboard with a summary of the day"),
        note: t("El panel usa fondos neutros y guarda el color para lo que pide atención. Recepción puede distinguir el estado del día de un vistazo.", "The dashboard uses neutral backgrounds and reserves color for things that need attention. Reception can read the state of the day at a glance."),
      },
      {
        label: t("Pieza para redes", "Social post"),
        image: "/portfolio/oficio/social/carrusel-1.webp",
        alt: t("Primera lámina del carrusel de Oficio sobre un salón", "First slide of Oficio’s social carousel about a salon"),
        note: t("El carrusel mantiene la voz del estudio con la misma tipografía y el verde de acento. La imagen presenta el ejemplo del salón.", "The carousel keeps the studio’s typography and green accent. Its image introduces the salon example."),
        portrait: true,
      },
    ],
  },
];
