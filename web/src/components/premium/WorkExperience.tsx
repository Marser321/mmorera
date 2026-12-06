"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { consultationContact } from "@/config/consultation";
import { ARCHIVE_CASES, FEATURED_CASES } from "@/data/projectCases";
import { ScrollProgressBar } from "@/components/scroll/ScrollProgressBar";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { FilmRail } from "@/components/films/FilmRail";
import { ChapterDock, type DockChapter } from "@/components/layout/IslandBar";
import { CaseBento } from "./CaseBento";
import { WorkReel } from "./WorkReel";
import styles from "./StudioCases.module.css";

const chapters: DockChapter[] = [
  { id: "destacados", icon: "clapperboard", es: "Proyectos", en: "Projects" },
  { id: "pruebalo", icon: "pointer", es: "Demos", en: "Demos" },
  { id: "films", icon: "film", es: "Películas", en: "Films" },
  { id: "archivo", icon: "grid", es: "Archivo", en: "Archive" },
];

export function WorkExperience() {
  const { language } = useLanguage();
  const es = language === "es";
  const contact = consultationContact(language);
  return (
    <main id="contenido-principal" className={styles.page}>
      <ScrollProgressBar />
      <header className={`${styles.wrap} ${styles.workHead}`}>
        <div>
          <h1 className={styles.display}><SplitReveal as="span" mode="load" text={es ? "Proyectos" : "Projects"} /></h1>
          <p className={styles.intro}>{es ? "Cuatro sistemas a medida. Mirá su película, entrá a la demo y recorré el trabajo por dentro." : "Four custom systems. Watch their films and explore the work in a live demo."}</p>
        </div>
        <nav className={styles.actions} aria-label={es ? "Ir a una sección" : "Jump to a section"}>
          <a className={styles.textLink} href="#pruebalo">{es ? "Abrir una demo" : "Open a demo"} <ArrowDown size={15} aria-hidden /></a>
          <a className={styles.textLink} href="#archivo">{es ? "Ir al archivo" : "Jump to the archive"} <ArrowDown size={15} aria-hidden /></a>
        </nav>
      </header>
      <div id="destacados" className={styles.fullReel}><WorkReel projects={FEATURED_CASES} /></div>
      <div className={styles.wrap}>
        <section id="pruebalo" className={styles.quickDemos} aria-labelledby="demo-heading">
          <h2 id="demo-heading">{es ? "Probá una solución" : "Try a solution"}</h2>
          <div className={styles.demoLinks}>
            {FEATURED_CASES.map(project=><a key={project.slug} href={project.showcase.demo[language]} target={project.showcase.demo[language].startsWith("https:") ? "_blank" : undefined} rel="noopener noreferrer">{project.title[language]} <ArrowUpRight size={16} aria-hidden/></a>)}
          </div>
        </section>
        <section id="films" className={styles.films}><FilmRail /></section>
      </div>
      <section id="archivo" className={styles.archive} aria-labelledby="archive-title">
        <header className={styles.sectionHeading}><h2 id="archive-title">{es ? "Archivo de proyectos" : "Project archive"}</h2><p>{es ? "Trabajos para clientes y otras exploraciones del estudio." : "Client work and other studio explorations."}</p></header>
        <CaseBento projects={ARCHIVE_CASES} />
      </section>
      <section id="hablemos" className={styles.contact}>
        <h2>{es ? "¿Qué te gustaría resolver?" : "What would you like to solve?"}</h2>
        <a href={contact.href} className={styles.primary} target={contact.external ? "_blank" : undefined} rel="noopener noreferrer">{contact.label} <ArrowUpRight size={17} aria-hidden /></a>
      </section>
      <ChapterDock chapters={chapters} language={language}/>
    </main>
  );
}
