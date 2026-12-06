"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowDownRight, ArrowRight, ArrowUpRight, ChevronDown, Mail, MessageCircle } from "lucide-react";
import { consultationContact } from "@/config/consultation";
import { localePath, SITE_IDENTITY } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";
import { useActiveTech } from "@/context/ActiveTechContext";
import { BRAND_GLYPHS } from "@/data/brandGlyphs";
import { FEATURED_CASES } from "@/data/projectCases";
import { particleScatter } from "@/lib/particleScatter";
import { particleStage, STAGE_FRAME_NAME } from "@/lib/particleStage";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { MonogramaFundido } from "@/components/marca/MonogramaFundido";
import { ChapterDock, type DockChapter } from "@/components/layout/IslandBar";
import { HeroStage } from "./home/HeroStage";
import styles from "./home/PortfolioHome.module.css";

const ProjectIndex = dynamic(() => import("./ProjectIndex").then((m) => m.ProjectIndex));
const AuthorTrailer = dynamic(() => import("./home/AuthorTrailer").then((m) => m.AuthorTrailer));
const AplicarOS = dynamic(() => import("@/components/portfolio-isolated/AplicarOS").then((m) => m.AplicarOS));

const CHAPTERS: DockChapter[] = [
  { id: "hero", icon: "home", es: "Inicio", en: "Home" },
  { id: "proyectos", icon: "briefcase", es: "Proyectos", en: "Projects" },
  { id: "perfil", icon: "user", es: "El estudio", en: "The studio" },
  { id: "contacto", icon: "message", es: "Contacto", en: "Contact" },
];

const copy = {
  es: {
    title: "Software a medida.",
    intro: "Soy Mario Morera. Diseño webs y aplicaciones para que tus clientes puedan reservar y tu equipo pueda seguir cada trabajo hasta el cobro.",
    projects: "Ver proyectos",
    casesTitle: "Proyectos seleccionados",
    archive: "Explorar el portafolio",
    creative: "Cine y contenido para redes",
    creativeBody: "Para Oficio, una escena creada con IA y las pantallas de un salón se convierten en un reel y un carrusel. Mirá el proceso y el resultado.",
    creativeLink: "Ver el proceso y las piezas",
    contactTitle: "¿Qué querés resolver?",
    contactBody: "Contame cómo funciona hoy tu negocio y dónde se tranca. En la consulta vemos juntos qué conviene construir primero.",
    brief: "Enviar un brief de proyecto",
  },
  en: {
    title: "Custom software.",
    intro: "I’m Mario Morera. I build websites and apps where your customers can book and your team can follow each job through to payment.",
    projects: "View projects",
    casesTitle: "Selected projects",
    archive: "Explore the portfolio",
    creative: "Film and social content",
    creativeBody: "For Oficio, we turned an AI-generated scene and screens from a salon booking system into a reel and a carousel. See how they came together.",
    creativeLink: "Explore the process and the work",
    contactTitle: "What would you like to solve?",
    contactBody: "Tell me how your business works today and where things get stuck. On the call, we’ll work out what’s worth building first.",
    brief: "Send a project brief",
  },
};

export function HomeExperience() {
  const { language } = useLanguage();
  const c = copy[language];
  const consult = consultationContact(language);
  const heroRef = useRef<HTMLElement>(null);
  const briefRef = useRef<HTMLDivElement>(null);
  const [briefOpen, setBriefOpen] = useState(false);
  const [briefVisited, setBriefVisited] = useState(false);
  const { setFocusTechName, activeTechName } = useActiveTech();
  const [framed, setFramed] = useState(false);
  const reduced = useReducedMotionSafe();
  const monogramReady = activeTechName === BRAND_GLYPHS.monogram.name;

  useEffect(() => {
    const fromHash = () => {
      if (window.location.hash === "#brief") { setBriefVisited(true); setBriefOpen(true); }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  useEffect(() => {
    if (!briefOpen || !briefRef.current) return;
    const focusInput = () => {
      const input = briefRef.current?.querySelector<HTMLElement>('input:not([type="hidden"]):not([tabindex="-1"]), textarea, select');
      input?.focus();
      return Boolean(input);
    };
    if (focusInput()) return;
    const observer = new MutationObserver(() => { if (focusInput()) observer.disconnect(); });
    observer.observe(briefRef.current, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [briefOpen]);

  useEffect(() => {
    if (reduced || framed) return;
    let seen = false;
    try { seen = window.sessionStorage.getItem("mm-obertura") === "1"; } catch { /* La obertura corre en esta visita. */ }
    const timer = window.setTimeout(() => setFramed(true), seen ? 0 : monogramReady ? 1600 : 14000);
    return () => window.clearTimeout(timer);
  }, [framed, monogramReady, reduced]);

  useEffect(() => {
    particleStage.set({ morph: framed && !reduced, warm: reduced ? [] : [STAGE_FRAME_NAME] });
    setFocusTechName(framed && !reduced ? STAGE_FRAME_NAME : null);
    return () => {
      setFocusTechName(null);
      particleStage.set({ morph: false, warm: [] });
    };
  }, [framed, reduced, setFocusTechName]);

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  useMotionValueEvent(scrollYProgress, "change", (value) => particleScatter.set(value * 1.6));
  useEffect(() => () => particleScatter.set(0), []);

  return (
    <main id="contenido-principal" className={styles.home}>
      <section id="hero" ref={heroRef} data-home-section="hero" className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <SplitReveal as="h1" text={c.title} mode="load" className={styles.heroTitle} />
            <p className={styles.intro}>{c.intro}</p>
            <div className={styles.actions}>
              <Magnetic><a href="#proyectos" className={styles.primary}>{c.projects}<ArrowDownRight size={18} /></a></Magnetic>
              <a href={consult.href} target={consult.external ? "_blank" : undefined} rel={consult.external ? "noopener noreferrer" : undefined} className={styles.textAction}>{consult.label}<ArrowUpRight size={16} /></a>
            </div>
          </div>
          <HeroStage language={language} framed={framed} />
        </div>
      </section>

      <section id="proyectos" data-home-section="proyectos" className={styles.projects}>
        <span id="casos" className={styles.anchor} aria-hidden="true" />
        <span id="servicios" className={styles.anchor} aria-hidden="true" />
        <div className={styles.sectionInner}>
          <div className={styles.sectionHead}>
            <h2>{c.casesTitle}</h2>
            <Link href={localePath(language, "/casos-de-exito")} className={styles.textAction}>{c.archive}<ArrowRight size={17} /></Link>
          </div>
          <ProjectIndex projects={FEATURED_CASES} />
        </div>
      </section>

      <AuthorTrailer />

      <aside className={styles.creative}>
        <div className={styles.creativeInner}>
          <Link tabIndex={-1} aria-hidden="true" href={localePath(language, "/casos-de-exito/oficio#contenido-estudio")} className={styles.creativeArt}>
            <Image src="/portfolio/oficio/social/portada.webp" alt="" width="160" height="200" loading="lazy" />
            <Image src="/portfolio/oficio/social/carrusel-3.webp" alt="" width="180" height="215" loading="lazy" />
          </Link>
          <div><h2>{c.creative}</h2><p>{c.creativeBody}</p><Link className={styles.textAction} href={localePath(language, "/casos-de-exito/oficio#contenido-estudio")}>{c.creativeLink}<ArrowUpRight size={16} /></Link></div>
        </div>
      </aside>

      <section id="contacto" data-home-section="contacto" className={styles.contact}>
        <MonogramaFundido className={styles.contactMonogram} fundido="diagonal" />
        <div className={styles.contactInner}>
          <h2>{c.contactTitle}</h2><p>{c.contactBody}</p>
          <div className={styles.contactActions}>
            <a className={styles.primary} href={consult.href} target={consult.external ? "_blank" : undefined} rel={consult.external ? "noopener noreferrer" : undefined}>{consult.label}<ArrowUpRight size={17} /></a>
            {!consult.href.startsWith(SITE_IDENTITY.contact.whatsapp) && <a className={styles.textAction} href={SITE_IDENTITY.contact.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} />WhatsApp</a>}
            <a className={styles.textAction} href={`mailto:${SITE_IDENTITY.contact.email}`}><Mail size={17} />{SITE_IDENTITY.contact.email}</a>
          </div>
          <button type="button" className={styles.briefButton} aria-controls="brief" aria-expanded={briefOpen} onClick={() => { setBriefVisited(true); setBriefOpen(!briefOpen); }}>{c.brief}<ChevronDown size={16} /></button>
        </div>
        <div ref={briefRef} id="brief" hidden={!briefOpen} className={styles.brief}>{briefVisited && <AplicarOS />}</div>
      </section>
      <ChapterDock chapters={CHAPTERS} language={language} />
    </main>
  );
}
