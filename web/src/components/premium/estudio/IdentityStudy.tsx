"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { localePath } from "@/config/site";
import { IDENTITY_STUDIES } from "@/data/identityStudy";
import styles from "./IdentityStudy.module.css";

const copy = {
  es: { projects: "Elegir un proyecto", applications: "Ver una aplicación de la marca", case: "Ver el caso completo" },
  en: { projects: "Choose a project", applications: "See a brand application", case: "View the full case" },
};

export function IdentityStudy({ language }: { language: "es" | "en" }) {
  const [selection, setSelection] = useState({ study: 0, application: 0 });
  const study = IDENTITY_STUDIES[selection.study];
  const application = study.applications[selection.application];
  const c = copy[language];

  return (
    <section id="estudio-identidad" className={styles.studio} data-identity-study={study.slug} aria-label={c.projects}>
      <div role="group" aria-label={c.projects} className={styles.projects}>
        {IDENTITY_STUDIES.map((item, index) => (
          <button key={item.slug} type="button" aria-pressed={index === selection.study}
            onClick={() => { if (index !== selection.study) setSelection({ study: index, application: 0 }); }}>
            {item.name}
          </button>
        ))}
      </div>
      <div role="group" aria-label={c.applications} className={styles.applications}>
        {study.applications.map((item, index) => (
          <button key={item.image} type="button" aria-pressed={index === selection.application}
            onClick={() => setSelection({ study: selection.study, application: index })}>
            {item.label[language]}
          </button>
        ))}
      </div>
      <div className={styles.spread}>
        <figure data-identity-plate className={styles.plate} data-portrait={application.portrait || undefined}>
          <Image src={application.image} alt={application.alt[language]} fill sizes="(min-width: 1024px) 65vw, 100vw" loading="eager" />
        </figure>
        <div className={styles.note}>
          <div aria-live="polite">
            <h2>{application.label[language]}</h2>
            <p>{application.note[language]}</p>
          </div>
          <Link href={localePath(language, `/casos-de-exito/${study.slug}`)}>{c.case}<ArrowUpRight size={16} aria-hidden /></Link>
        </div>
      </div>
    </section>
  );
}
