import { getProjectCase } from "./projectCases";
import type { LocalizedText } from "@/types/site";

interface HeroChapter {
  slug: string;
  tech: string;
  color: string;
  line: LocalizedText;
}

export const HERO_CHAPTERS: readonly HeroChapter[] = [
  { slug: "sobremesa", tech: "JavaScript", color: "#f1bd75", line: { es: "De la carta a una mesa reservada.", en: "From the menu to a booked table." } },
  { slug: "oficio", tech: "PostgreSQL", color: "#77c9ff", line: { es: "Un turno que llega directo a la agenda.", en: "A booking straight into the calendar." } },
  { slug: "te-cargo", tech: "React", color: "#71f3a2", line: { es: "Un cargador y una hora para tu auto.", en: "A charger and a time for your car." } },
  { slug: "gimnasio-premium", tech: "Three.js", color: "#c7b9ff", line: { es: "La rutina de tu entrenador, en 3D.", en: "Your trainer’s workout, in 3D." } },
];

export const HERO_STAGE_MS = { logo: 4800, film: 6400, introHold: 1600, introLimit: 12000 } as const;

export function heroProject(chapter: HeroChapter) {
  const project = getProjectCase(chapter.slug);
  if (!project?.showcase) throw new Error(`Falta la presentación de ${chapter.slug}`);
  return { title: project.title, reel: project.showcase.preview };
}
