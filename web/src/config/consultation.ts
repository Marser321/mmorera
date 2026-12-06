import { SITE_IDENTITY } from "./site";
import type { Language } from "@/data/seo/paginas";

export function projectWhatsApp(language: Language, projectTitle?: string) {
  const text = projectTitle
    ? language === "es"
      ? `Hola Mario, vi ${projectTitle} y me gustaría conversar sobre algo parecido para mi negocio.`
      : `Hi Mario, I saw ${projectTitle} and would like to discuss something similar for my business.`
    : language === "es"
      ? "Hola Mario, quisiera coordinar una consulta sobre mi negocio."
      : "Hi Mario, I'd like to arrange a consultation about my business.";
  const url = new URL(SITE_IDENTITY.contact.whatsapp);
  url.searchParams.set("text", text);
  return url.toString();
}

/** Página de citas pública de Mario. Google gestiona horarios, zona local y Meet. */
export function consultationContact(language: Language) {
  return {
    href: SITE_IDENTITY.contact.calendar,
    label: language === "es" ? "Agendar una consulta" : "Book a consultation",
    external: true,
  };
}
