"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useResolvedMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { useSaveData } from "./home/useSaveData";
import { localePath } from "@/config/site";
import { consultationContact, projectWhatsApp } from "@/config/consultation";
import type { LocalizedText, ProjectCase, ProjectShowcase } from "@/types/site";
import { getCaseGallery } from "@/data/caseGallery";
import { productEditions, type ProductEdition } from "@/data/productEditions";
import { CaseGallery } from "./CaseGallery";
import { ClinicasEnEscena } from "../demos/ClinicasEnEscena";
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

function BrandScene({ project, edition, language }: { project: ProjectCase; edition: ProductEdition; language: Language }) {
  const frame = useRef<HTMLDivElement>(null);
  const clip = useRef<HTMLVideoElement>(null);
  const fine = useResolvedMediaQuery("(hover: hover) and (pointer: fine)");
  const reduce = useReducedMotionSafe();
  const saveData = useSaveData();
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const canPlay = project.slug !== "oficio" && fine && !reduce && !saveData;
  const preview = project.showcase?.preview;
  useEffect(() => {
    const el = frame.current;
    if (!el || !canPlay) return;
    let inView = false;
    const refresh = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .3;
      refresh();
    }, { threshold: [0, .3] });
    observer.observe(el);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [canPlay]);
  useEffect(() => {
    const el = clip.current;
    if (!el) return;
    if (canPlay && visible && !paused) void el.play().catch(() => {});
    else el.pause();
  }, [canPlay, visible, paused]);
  function move(event: PointerEvent<HTMLDivElement>) {
    if (project.slug !== "oficio" || event.pointerType !== "mouse") return;
    const el = frame.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${event.clientX - box.left}px`);
    el.style.setProperty("--spot-y", `${event.clientY - box.top}px`);
  }
  return <div className={styles.brandScene} ref={frame} onPointerMove={move}>
    <Image src={edition.hero} width={1440} height={810} sizes="(min-width: 1100px) 65vw, 100vw" alt={edition.heroAlt[language]} priority />
    {canPlay && visible && preview && <>
      <video ref={clip} src={preview.mp4} poster={edition.hero} muted playsInline loop preload="none" aria-hidden="true" />
      <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? (language === "es" ? "Reproducir escena" : "Play scene") : (language === "es" ? "Pausar escena" : "Pause scene")}>
        {paused ? <Play size={16} aria-hidden/> : <Pause size={16} aria-hidden/>}
      </button>
    </>}
    {project.slug === "oficio" && <Image className={styles.shutters} src="/portfolio/oficio/fachada-cerrada.webp" alt="" aria-hidden="true" width={1280} height={720} sizes="(min-width: 1100px) 65vw, 100vw" />}
  </div>;
}

function ProductCollection({ edition, language }: { edition: ProductEdition; language: Language }) {
  const reduce = useReducedMotionSafe();
  const saveData = useSaveData();
  const loop = Boolean(edition.collection.loop) && !reduce && !saveData;
  return <section className={styles.collection} aria-labelledby="collection-title">
    <header className={styles.sectionHeading}><h2 id="collection-title">{edition.collection.title[language]}</h2><p>{edition.collection.description[language]}</p></header>
    <ul className={styles.collectionItems} data-cinema={edition.collection.items.some((item) => item.clip) || undefined}>
      {edition.collection.items.map((item) => {
        const label = <span>{item.label[language]} <ArrowUpRight size={17} aria-hidden /></span>;
        return (
          <li key={item.label.es}>
            {item.clip ? (
              <>
                <video
                  className={styles.collectionFilm}
                  src={item.clip}
                  poster={item.image}
                  controls={!loop}
                  muted={loop}
                  autoPlay={loop}
                  loop={loop}
                  playsInline
                  preload={loop ? "metadata" : "none"}
                  aria-label={language === "es" ? `Cinemática de ${item.label.es}` : `${item.label.en} film`}
                />
                <a href={item.href} target="_blank" rel="noopener noreferrer">{label}</a>
              </>
            ) : (
              <a href={item.href} target="_blank" rel="noopener noreferrer">
                <div className={styles.collectionImage}>
                  <Image src={item.image} width={800} height={450} sizes="(max-width: 650px) 76vw, 30vw" alt={item.alt[language]} />
                </div>
                {label}
              </a>
            )}
          </li>
        );
      })}
    </ul>
  </section>;
}

function SceneExplorer({ showcase, edition, language }: { showcase: ProjectShowcase; edition: ProductEdition; language: Language }) {
  const [selected, setSelected] = useState(0);
  const scene = showcase.scenes[selected];
  const destination = edition.steps[selected];
  return <section id="escenas" className={styles.scenes} aria-labelledby="scenes-title">
    <h2 className={styles.storyTitle} id="scenes-title">{edition.story[language]}</h2>
    <div className={styles.explorer}>
      <ol className={styles.sceneSelection}>
        {showcase.scenes.map((step,index) => <li key={step.image}>
          <button type="button" onClick={()=>setSelected(index)} aria-pressed={index===selected} aria-controls="escena-activa">
            <span className={styles.stepIndex} aria-hidden>{String(index+1).padStart(2,"0")}</span><span>{step.title[language]}</span><ArrowRight size={17} aria-hidden />
          </button>
          {index===selected && <p>{step.description[language]}</p>}
        </li>)}
      </ol>
      <figure id="escena-activa" className={styles.screen}>
        <Image key={scene.image} width={1200} height={750} src={scene.image} alt={scene.alt[language]} sizes="(min-width: 850px) 55vw, 92vw" />
        <figcaption><a href={destination.href} target="_blank" rel="noopener noreferrer">{destination.label[language]} <ArrowUpRight size={15} aria-hidden /></a></figcaption>
      </figure>
    </div>
  </section>;
}

function ChargePlanning({ language }: { language: Language }) {
  const es = language === "es";
  const product = "https://tecargo.smorera.tech/producto";
  return <aside className={styles.chargePlanning} aria-label={es ? "Preparar una carga" : "Plan a charge"}>
    <div><h3>{es ? "Tu auto, tu cable, tu parada." : "Your car, your cable, your stop."}</h3>
      <p>{es ? "Dos conectores similares pueden entregar potencias distintas. Entrá con el modelo del auto y compará cuánto demora en sumar 20 kWh." : "Similar-looking plugs can deliver different power. Choose a car model and compare the time it takes to add 20 kWh."}</p>
    </div>
    <div className={styles.planningLinks}>
      <a href={product + "#compatibilidad"} target="_blank" rel="noopener noreferrer">{es ? "Comprobar la compatibilidad" : "Check car compatibility"} <ArrowUpRight size={16} aria-hidden/></a>
      <a href={product + "#potencia"} target="_blank" rel="noopener noreferrer">{es ? "Comparar tiempos de carga" : "Compare charge times"} <ArrowUpRight size={16} aria-hidden/></a>
    </div>
  </aside>;
}

/** La demo técnica, incrustada: póster con su clip hasta que alguien la abre; recién ahí se carga el iframe. */
function LiveLab({ lab, title, language }: { lab: NonNullable<ProjectShowcase["lab"]>; title: string; language: Language }) {
  const es = language === "es";
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotionSafe();
  const saveData = useSaveData();
  const narrow = useResolvedMediaQuery("(max-width: 900px) and (orientation: portrait)");
  const poster = narrow && lab.posterMobile ? lab.posterMobile : lab.poster;
  const clip = narrow && lab.clipMobile ? lab.clipMobile : lab.clip;
  const playClip = Boolean(clip) && !reduce && !saveData;
  return <section id="probador" className={styles.lab} aria-labelledby="lab-title">
    <div className={styles.labInner}>
      <header className={styles.labCopy}>
        <p className={styles.labKicker}><span aria-hidden className={styles.labDot} />{es ? "Demo técnica · en vivo" : "Tech demo · live"}</p>
        <h2 id="lab-title">{lab.title[language]}</h2>
        <p>{lab.description[language]}</p>
        <ul className={styles.labHints}>{lab.hints.map((hint) => <li key={hint.es}>{hint[language]}</li>)}</ul>
        <dl className={styles.labFacts}>{lab.facts.map((fact) => <div key={fact.label.es}><dt>{fact.value}</dt><dd>{fact.label[language]}</dd></div>)}</dl>
      </header>
      <div className={styles.labStage} data-open={open || undefined}>
        {open ? <>
          <iframe src={lab.src} title={es ? `Probador 3D de ${title}` : `${title} 3D try-on`} allow="fullscreen; clipboard-write" loading="eager" />
          <div className={styles.labBar}>
            <a href={lab.src} target="_blank" rel="noopener noreferrer">{es ? "Abrir en pantalla completa" : "Open full screen"} <ArrowUpRight size={15} aria-hidden /></a>
            <button type="button" onClick={() => setOpen(false)} aria-label={es ? "Cerrar el probador" : "Close the try-on"}><X size={18} aria-hidden /></button>
          </div>
        </> : <button type="button" className={styles.labCover} onClick={() => setOpen(true)} aria-label={es ? `Abrir el probador 3D de ${title} aquí` : `Open the ${title} 3D try-on here`}>
          <Image src={poster} alt="" fill sizes="(min-width: 1000px) 62vw, 100vw" />
          {playClip && <video key={clip} src={clip} poster={poster} muted playsInline autoPlay loop preload="metadata" aria-hidden="true" />}
          <span className={styles.labPlay}><Play size={20} aria-hidden />{es ? "Abrir el probador 3D" : "Open the 3D try-on"}</span>
        </button>}
      </div>
    </div>
  </section>;
}

function FilmRoom({ project, showcase, language }: { project: ProjectCase; showcase: ProjectShowcase; language: Language }) {
  const es = language === "es";
  const narrow = useResolvedMediaQuery("(max-width: 640px) and (orientation: portrait)");
  const portrait = narrow ? showcase.film.portrait : undefined;
  const [restaurant,setRestaurant] = useState(false);
  const secondary = project.slug === "sobremesa" && restaurant;
  const src = secondary ? "/portfolio/sobremesa/film.mp4" : portrait?.mp4 ?? showcase.film.mp4;
  const poster = secondary ? "/portfolio/sobremesa/poster.webp" : portrait?.poster ?? showcase.film.poster ?? showcase.preview.poster;
  const vertical = !secondary && Boolean(portrait || showcase.film.aspect === "portrait");
  const caption = secondary
    ? (es ? "El relato de Casa Bruma, junto al mar." : "The story of Casa Bruma, by the sea.")
    : showcase.film.caption[language];
  return <section id="film" className={styles.filmRoom} data-orientation={vertical ? "portrait" : "landscape"} aria-labelledby="film-title">
    <div className={styles.filmNotes}>
      <h2 id="film-title">{es ? "La película" : "The film"}</h2>
      <p>{caption}</p>
      {project.slug==="sobremesa" && <div className={styles.filmSelect} aria-label={es ? "Elegir película" : "Choose a film"}>
        <button type="button" aria-pressed={!restaurant} onClick={()=>setRestaurant(false)}>{es ? "Cada local, su película" : "A film for every restaurant"}</button>
        <button type="button" aria-pressed={restaurant} onClick={()=>setRestaurant(true)}>Casa Bruma</button>
      </div>}
    </div>
    <video key={src} className={styles.originalFilm} controls playsInline preload="none" poster={poster} aria-label={es ? `Película de ${project.title.es}` : `${project.title.en} film`}>
      {!secondary && showcase.film.portrait && <source media="(max-width: 640px) and (orientation: portrait)" src={showcase.film.portrait.mp4} type="video/mp4" />}
      <source src={secondary ? src : showcase.film.mp4} type="video/mp4" />
      {!secondary && <Captions tracks={portrait?.subtitles ?? showcase.film.subtitles} language={language} />}
    </video>
  </section>;
}

export function StudioCase({ project, showcase, underTheHood }: { project: ProjectCase; showcase: ProjectShowcase; underTheHood?: ReactNode }) {
  const { language } = useLanguage();
  const es = language === "es";
  const title = project.title[language];
  const edition = productEditions[project.slug];
  const contact = consultationContact(language);
  const gallery = getCaseGallery(project.slug);
  return (
    <main id="contenido-principal" className={`${styles.page} ${styles.product}`} data-product={project.slug}>
      <article>
        <header className={styles.editionHero}>
          <div className={styles.editionInner}>
            <Link href={localePath(language, "/casos-de-exito")} className={styles.back}><ArrowLeft size={16} aria-hidden />{es ? "Proyectos" : "Projects"}</Link>
            <div className={styles.editionLead}>
              <div className={styles.heroCopy}>
                <p className={styles.context}>{showcase.sector[language]} <span aria-hidden>/</span> {project.kind?.[language]}</p>
                <h1>{title}</h1>
                <p className={styles.tagline}>{edition.line[language]}</p>
                <div className={styles.actions}>
                  {showcase.lab
                    ? <a href="#probador" className={styles.primary}>{es ? "Probar el 3D aquí" : "Try the 3D here"}<ArrowRight size={17} aria-hidden /></a>
                    : <DemoLink project={project} showcase={showcase} language={language} />}
                  <a href="#film" className={styles.textLink}><Play size={15} aria-hidden />{es ? "Ver la película" : "Watch the film"}</a>
                </div>
                {project.slug === "oficio" && <p className={styles.demoNote}>{es ? "Elegí un rubro y un rol para recorrer la demo con datos de ejemplo." : "Choose a trade and a role to explore the Spanish-language demo with sample data."}</p>}
                <a href={contact.href} className={styles.landing} target="_blank" rel="noopener noreferrer">{contact.label}<ArrowUpRight size={14} aria-hidden/></a>
              </div>
              <BrandScene project={project} edition={edition} language={language}/>
            </div>
          </div>
        </header>
        <div className={styles.wrap}>
          <section className={styles.productIntro} aria-label={es ? "El producto" : "The product"}>
            <p>{project.summary[language]}</p>
            {showcase.landing && <a href={showcase.landing.href} className={styles.textLink} target="_blank" rel="noopener noreferrer">{showcase.landing.label[language]} <ArrowUpRight size={16} aria-hidden /></a>}
          </section>
          <nav className={styles.caseChapters} aria-label={es ? "Secciones del proyecto" : "Project sections"}>
            {showcase.lab && <a href="#probador">{es ? "Probador 3D" : "3D try-on"}</a>}
            <a href="#film">{es ? "Película" : "Film"}</a><a href="#escenas">{es ? "Cómo se usa" : "How it works"}</a>
            {project.slug === "oficio" && <a href="#clinicas-en-escena">{es ? "Clínicas" : "Clinics"}</a>}
            {gallery && <a href="#pantallas">{es ? "Pantallas" : "Screens"}</a>}
            {project.slug==="oficio" && <a href="#contenido-estudio">{es ? "Contenido para redes" : "Social content"}</a>}
            <a href="#consulta">{es ? "Contacto" : "Contact"}</a>
          </nav>
          {!showcase.lab && <FilmRoom project={project} showcase={showcase} language={language}/>}
          <ProductCollection edition={edition} language={language}/>
          {showcase.lab && <LiveLab lab={showcase.lab} title={title} language={language}/>}
          {project.slug === "oficio" && <ClinicasEnEscena language={language} />}
          <SceneExplorer edition={edition} showcase={showcase} language={language}/>
          {showcase.lab && <FilmRoom project={project} showcase={showcase} language={language}/>}
          {project.slug === "te-cargo" && <ChargePlanning language={language}/>}
          {gallery && <div id="pantallas" className={styles.screenArchive}><CaseGallery gallery={gallery} name={title} language={language}/></div>}
          {project.slug === "oficio" && <>
            <aside className={styles.relatedCase}>
              <p>{es ? "En una barbería real" : "Inside a real barbershop"}</p>
              <h3>New Brothers</h3>
              <span>{es ? "Otro trabajo del estudio permite seguir la reserva del cliente y la jornada del barbero en su propio sistema." : "A separate studio project follows a customer’s appointment and a barber’s working day in the shop’s own system."}</span>
              <Link className={styles.textLink} href={localePath(language, "/casos-de-exito/new-brothers-barberia")}>{es ? "Ver el caso de New Brothers" : "Explore the New Brothers case"} <ArrowRight size={16} aria-hidden/></Link>
            </aside>
            <SocialContent language={language} />
          </>}
          <details className={styles.details}>
            <summary>{es ? "Ver documentación del proyecto" : "View project documentation"}</summary>
            <div className={styles.notesGrid}>
              <div><h3>{es ? "El encargo" : "The brief"}</h3><p>{project.challenge[language]}</p></div>
              <div><h3>{es ? "Qué necesitaba el equipo" : "What the team needed"}</h3>{project.constraints.map(detail => <p key={detail.es}>{detail[language]}</p>)}</div>
              <div><h3>{es ? "Cómo se resolvió" : "How we approached it"}</h3>{project.decisions.map(detail=><p key={detail.es}>{detail[language]}</p>)}</div>
              <div><h3>{es ? "Qué se puede comprobar" : "What you can verify"}</h3><p>{project.result[language]}</p></div>
            </div>
            {project.stack.length>0 && <p className={styles.technologies}>{project.stack.map(item=>typeof item==="string" ? item : item[language]).join(" · ")}</p>}
          </details>
          {underTheHood}
        </div>
      </article>
      <section className={styles.contact} id="consulta">
        <h2>{es ? "¿Te serviría algo así en tu negocio?" : "Would something like this work for your business?"}</h2>
        <div className={styles.actions}>
          <a href={contact.href} className={styles.primary} target="_blank" rel="noopener noreferrer">{contact.label}<ArrowUpRight size={16} aria-hidden /></a>
          <a href={projectWhatsApp(language,title)} className={styles.textLink} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <Link className={styles.textLink} href={localePath(language, "/casos-de-exito")}>{es ? "Ver otros proyectos" : "More projects"}</Link>
        </div>
      </section>
    </main>
  );
}
