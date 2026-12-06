import type { SiteIdentity } from "@/types/site";

export const STUDIO_NAME = "MMORERA";

export const SITE_IDENTITY: SiteIdentity = {
  brand: "Mario Morera",
  role: {
    es: "Director del estudio MMORERA",
    en: "Founder of the MMORERA software studio",
  },
  canonical: "https://mmorera.agency",
  locale: { default: "es", alternate: "en" },
  contact: {
    email: "mario@mmorera.agency",
    whatsapp: "https://wa.me/59892323675",
    calendar: "https://calendar.app.google/9NE74YtYvPF2eV876",
  },
  metadata: {
    title: {
      es: "Software a medida para tu negocio — MMORERA",
      en: "Custom software for your business — MMORERA",
    },
    description: {
      es: "Conocé el estudio de Mario Morera. Explorá software a medida para restaurantes, gimnasios y negocios de servicios, probá las demos y conversá sobre tu proyecto.",
      en: "Explore Mario Morera’s custom software for restaurants, gyms and service businesses. Watch the films, try the demos and discuss a project for your business.",
    },
  },
};

export const localePath = (language: "es" | "en", path: string) => {
  if (language === "es") return path;
  return path === "/" ? "/en" : `/en${path}`;
};
