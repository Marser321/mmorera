"use client";

import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { localePath } from "@/config/site";
import { consultationContact } from "@/config/consultation";
import { ARCHIVE_CASES, FEATURED_CASES } from "@/data/projectCases";
import { ScrollProgressBar } from "@/components/scroll/ScrollProgressBar";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { ProjectIndex } from "./ProjectIndex";
import styles from "./StudioCases.module.css";

export function WorkExperience() {
  const { language } = useLanguage();
  const es = language === "es";
  const contact = consultationContact(language);

  return (
    <main id="contenido-principal" className={styles.page}>
      <ScrollProgressBar />
      <section id="destacados" className={styles.wrap} aria-labelledby="work-title">
        <header className={styles.workHead}>
          <div>
            <h1 id="work-title" className={styles.display}>
              <SplitReveal as="span" mode="load" text={es ? "Proyectos" : "Projects"} />
            </h1>
            <p className={styles.intro}>{es ? "Elegí un proyecto para ver cómo se trabaja con él y probar su demo." : "Pick a project to see what it feels like to use, then try the demo."}</p>
          </div>
          <a className={styles.textLink} href="#archivo">{es ? "Ir al archivo" : "Jump to the archive"} <ArrowDown size={16} aria-hidden /></a>
        </header>
        {/* Destinos compartidos en propuestas anteriores: las demos y films ahora viven en las fichas. */}
        <span id="pruebalo" aria-hidden="true" className="block scroll-mt-24" />
        <span id="films" aria-hidden="true" className="block scroll-mt-24" />
        <ProjectIndex projects={FEATURED_CASES} />
      </section>

      <section id="archivo" className={styles.archive} aria-labelledby="archive-title">
        <header className={styles.sectionHeading}>
          <h2 id="archive-title">{es ? "Archivo de proyectos" : "Project archive"}</h2>
          <p>{es ? "Trabajos para clientes y otras exploraciones del estudio." : "Client work and other studio explorations."}</p>
        </header>
        <ul className={styles.archiveList}>
          {ARCHIVE_CASES.map((project) => (
            <li key={project.slug}>
              <Link href={localePath(language, `/casos-de-exito/${project.slug}`)} className={styles.archiveLink}>
                <span>{project.title[language]}</span>
                <ArrowUpRight aria-hidden size={19} />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="hablemos" className={styles.contact}>
        <h2>{es ? "¿Qué te gustaría resolver?" : "What would you like to solve?"}</h2>
        <a href={contact.href} className={styles.primary} target={contact.external ? "_blank" : undefined} rel={contact.external ? "noopener noreferrer" : undefined}>
          {contact.label} <ArrowUpRight size={17} aria-hidden />
        </a>
      </section>
    </main>
  );
}
