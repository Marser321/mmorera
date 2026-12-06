"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useResolvedMediaQuery } from "@/hooks/useMediaQuery";
import { localePath } from "@/config/site";
import { consultationContact, projectWhatsApp } from "@/config/consultation";
import type { LocalizedText, ProjectCase, ProjectShowcase } from "@/types/site";
import { getCaseGallery } from "@/data/caseGallery";
import { CaseGallery } from "./CaseGallery";
import styles from "./StudioCases.module.css";

type Language = "es" | "en";
const labels: Record<Language, string[]> = {
  es: ["El salón y la foto de su presentación", "La agenda de papel y la foto casera", "La web con la confirmación de reserva", "La agenda del día y la ficha de la clienta", "Invitación a ver el sistema"],
  en: ["The salon and its presentation photo", "The paper schedule and a snapshot", "The website and booking confirmation", "The day’s schedule and a client record", "An invitation to explore the system"],
};

function Captions({ tracks, language }: { tracks?: LocalizedText; language: Language }) {
  if (!tracks) return null;
  return <>
    <track kind="captions" srcLang="es" label="Español" src={tracks.es} default={language === "es"} />
    <track kind="subtitles" srcLang="en" label="English" src={tracks.en} default={language === "en"} />
  </>;
}

function SocialContent({ language }: { language: Language }) {
  const [slide, setSlide] = useState(0);
  const es = language === "es";
  const slides = labels[language];
  const base = "/portfolio/oficio/social";
  return (
    <section id="contenido-estudio" className={styles.content}>
      <header className={styles.sectionHeading}>
        <h2>{es ? "Del fotograma a las redes" : "From a still to a social post"}</h2>
        <p>{es ? "Para presentar Oficio a un salón, partimos de una escena creada con IA. La combinamos con una reserva real de la demo y la adaptamos a dos formatos." : "To introduce Oficio to a salon, we started with an AI-generated scene. We paired it with a real booking from the demo and edited it for two formats."}</p>
      </header>
      <div className={styles.socialGrid}>
        <figure><div className={styles.socialFrame}><Image src={`${base}/fotograma.webp`} width={1000} height={562} alt={es ? "Escena del salón de estética creada con IA" : "AI-generated scene of the beauty salon"} /></div><figcaption>{es ? "El fotograma que dio origen a la escena." : "The still that established the scene."}</figcaption></figure>
        <figure><video className={styles.socialReel} src={`${base}/reel.mp4`} poster={`${base}/portada.webp`} controls playsInline preload="none" aria-label={es ? "Reel de Oficio para un salón de estética" : "Oficio reel for a beauty salon"}>
          <Captions tracks={{ es: `${base}/es.vtt`, en: `${base}/en.vtt` }} language={language} />
        </video><figcaption>{es ? "El reel combina la cinemática con pantallas del producto." : "The reel pairs the film with screens from the product."}</figcaption></figure>
        <figure>
          <Image src={`${base}/carrusel-${slide + 1}.webp`} width={660} height={825} className={styles.slide} alt={slides[slide]} />
          <div className={styles.slideNav}>
            <button type="button" aria-label={es ? "Tarjeta anterior" : "Previous slide"} disabled={!slide} onClick={() => setSlide(slide - 1)}><ArrowLeft size={18} aria-hidden /></button>
            <span aria-live="polite">{es ? "Carrusel" : "Carousel"} · {slide + 1} / {slides.length}</span>
            <button type="button" aria-label={es ? "Tarjeta siguiente" : "Next slide"} disabled={slide === slides.length - 1} onClick={() => setSlide(slide + 1)}><ArrowRight size={18} aria-hidden /></button>
          </div>
          <figcaption>{slides[slide]}</figcaption>
        </figure>
      </div>
    </section>
  );
}

function DemoLink({ project, showcase, language }: { project: ProjectCase; showcase: ProjectShowcase; language: Language }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const es = language === "es";
  const href = showcase.demo[language];
  const label = es ? "Explorar la demo" : "Explore the demo";
  const external = href.startsWith("https://");
  if (project.slug !== "oficio") return <a href={href} className={styles.primary} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>{label}<ArrowUpRight size={17} aria-hidden /></a>;
  return <>
    <a href={href} className={styles.primary} onClick={(event) => {
      if (!dialog.current?.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      setOpen(true);
      dialog.current.showModal();
    }}>{label}<ArrowUpRight size={17} aria-hidden /></a>
    <dialog className={styles.demoDialog} ref={dialog} onClose={() => setOpen(false)} aria-label={es ? "Demo de Oficio" : "Oficio demo"}>
      <div className={styles.demoBar}><strong>Oficio</strong>
        <a href={href} target="_blank" rel="noopener noreferrer">{es ? "Abrir en otra pestaña" : "Open in a new tab"} <ArrowUpRight size={15} aria-hidden /></a>
        <button type="button" aria-label={es ? "Cerrar la demo" : "Close demo"} onClick={() => dialog.current?.close()}><X size={20} /></button>
      </div>
      {open && <iframe title={es ? "Demo navegable de Oficio" : "Interactive Oficio demo"} src={href} />}
    </dialog>
  </>;
}

export function StudioCase({ project, showcase, underTheHood }: { project: ProjectCase; showcase: ProjectShowcase; underTheHood?: ReactNode }) {
  const { language } = useLanguage();
  const es = language === "es";
  const title = project.title[language];
  const contact = consultationContact(language);
  const whatsApp = projectWhatsApp(language, title);
  const phoneQuery = "(max-width: 640px) and (orientation: portrait)";
  const narrow = useResolvedMediaQuery(phoneQuery);
  const portrait = narrow ? showcase.film.portrait : undefined;
  const gallery = getCaseGallery(project.slug);
  const [detailsOpen, setDetailsOpen] = useState(false);
  return (
    <main id="contenido-principal" className={styles.page}>
      <article className={styles.wrap}>
        <Link href={localePath(language, "/casos-de-exito")} className={styles.back}><ArrowLeft size={16} aria-hidden />{es ? "Proyectos" : "Projects"}</Link>
        <header className={styles.caseHero}>
          <div className={styles.heroCopy}>
            <p className={styles.context}>{showcase.sector[language]} <span aria-hidden> / </span> {project.kind?.[language]}</p>
            <h1 className={styles.display}>{title}</h1>
            <p className={styles.intro}>{project.summary[language]}</p>
            <div className={styles.actions}>
              <DemoLink project={project} showcase={showcase} language={language} />
              <a href={contact.href} className={styles.textLink} target={contact.external ? "_blank" : undefined} rel={contact.external ? "noopener noreferrer" : undefined}>{contact.label}</a>
            </div>
            {showcase.landing && <a href={showcase.landing.href} className={styles.landing} target="_blank" rel="noopener noreferrer">{showcase.landing.label[language]} <ArrowUpRight size={14} aria-hidden /></a>}
          </div>
          <figure className={styles.caseFilm}>
            <video key={portrait?.mp4 ?? showcase.film.mp4} data-portrait={showcase.film.portrait ? "" : undefined} controls playsInline preload="none" poster={portrait?.poster ?? showcase.preview.poster} aria-label={es ? `Película de ${title}` : `${title} film`}>
              {showcase.film.portrait && <source media={phoneQuery} src={showcase.film.portrait.mp4} type="video/mp4" />}
              <source src={showcase.film.mp4} type="video/mp4" />
              <Captions tracks={portrait?.subtitles ?? showcase.film.subtitles} language={language} />
            </video>
            <figcaption>{showcase.film.caption[language]}</figcaption>
          </figure>
        </header>

        <section className={styles.scenes} aria-labelledby="scenes-title">
          <div className={styles.sectionHeading}><h2 id="scenes-title">{es ? "Cómo se usa" : "How it works"}</h2></div>
          <ol className={styles.sceneGrid}>
            {showcase.scenes.map(scene => <li key={scene.image}>
              <div className={styles.sceneImage}><Image src={scene.image} alt={scene.alt[language]} fill sizes="(min-width: 900px) 30vw, (min-width: 600px) 46vw, 92vw" /></div>
              <h3>{scene.title[language]}</h3><p>{scene.description[language]}</p>
            </li>)}
          </ol>
        </section>

        {project.slug === "oficio" && <SocialContent language={language} />}
        {(underTheHood || gallery) && <details className={styles.details} onToggle={event => setDetailsOpen(event.currentTarget.open)}>
          <summary>{es ? "Ver documentación del proyecto" : "View project documentation"}</summary>
          {detailsOpen && <>
            {project.stack.length > 0 && <p className={styles.technologies}>{project.stack.map(item => typeof item === "string" ? item : item[language]).join(" · ")}</p>}
            {underTheHood}
            {gallery && <CaseGallery gallery={gallery} name={title} language={language} />}
          </>}
        </details>}
      </article>

      <section className={styles.contact}>
        <h2>{es ? "¿Te serviría algo así en tu negocio?" : "Would something like this work for your business?"}</h2>
        <div className={styles.actions}>
          <a href={contact.href} className={styles.primary} target={contact.external ? "_blank" : undefined} rel={contact.external ? "noopener noreferrer" : undefined}>{contact.label}<ArrowUpRight size={16} aria-hidden /></a>
          {contact.href !== whatsApp && <a href={whatsApp} className={styles.textLink} target="_blank" rel="noopener noreferrer">WhatsApp</a>}
          <Link className={styles.textLink} href={localePath(language, "/casos-de-exito")}>{es ? "Ver otros proyectos" : "More projects"}</Link>
        </div>
      </section>
    </main>
  );
}
