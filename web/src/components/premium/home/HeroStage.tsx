"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { localePath } from "@/config/site";
import { useActiveTech } from "@/context/ActiveTechContext";
import { useTheme } from "@/context/ThemeContext";
import { BRAND_GLYPHS } from "@/data/brandGlyphs";
import { HERO_CHAPTERS, HERO_STAGE_MS, heroProject } from "@/data/heroStage";
import { TECH_STACK } from "@/data/techStack";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { particleStage, STAGE_FRAME_NAME, STAGE_OUTSET_PX } from "@/lib/particleStage";
import { useSaveData } from "./useSaveData";
import styles from "./PortfolioHome.module.css";

const forms = [STAGE_FRAME_NAME, ...HERO_CHAPTERS.map(({ tech }) => tech)];
type Phase = "intro" | "logo" | "film";
type Language = "es" | "en";

export function HeroStage({ language, children }: { language: Language; children: ReactNode }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { activeTechName, setFocusTechName } = useActiveTech();
  const { theme } = useTheme();
  const reduced = useReducedMotionSafe();
  const saving = useSaveData();
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [stage, setStage] = useState<{ index: number; phase: Phase }>({ index: 0, phase: "intro" });
  const { index, phase } = stage;
  const chapter = HERO_CHAPTERS[index];
  const { title, reel } = heroProject(chapter);
  const es = language === "es";
  const formed = activeTechName === BRAND_GLYPHS.monogram.name;
  const displayTech = phase === "intro" ? BRAND_GLYPHS.monogram : TECH_STACK.find(item => item.name === chapter.tech);
  const Icon = displayTech?.Icon;
  const isFilm = phase === "film" && !reduced;
  const moving = visible && !paused && !reduced && !saving;

  useEffect(() => {
    const element = stageRef.current;
    if (!element) return;
    let intersecting = false;
    const sync = () => setVisible(intersecting && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { intersecting = entry.isIntersecting; sync(); });
    observer.observe(element);
    document.addEventListener("visibilitychange", sync);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", sync); };
  }, []);

  useEffect(() => {
    if (phase !== "intro" || !moving) return;
    let seen = false;
    try { seen = window.sessionStorage.getItem("mm-obertura") === "1"; } catch { /* La obertura también funciona sin almacenamiento. */ }
    const timer = window.setTimeout(() => setStage({ index: 0, phase: "logo" }), seen ? 0 : formed ? HERO_STAGE_MS.introHold : HERO_STAGE_MS.introLimit);
    return () => window.clearTimeout(timer);
  }, [formed, moving, phase]);

  useEffect(() => {
    if (!moving || phase === "intro" || (phase === "film" && (hovered || focused))) return;
    const timer = window.setTimeout(() => setStage(phase === "logo"
      ? { index, phase: "film" }
      : { index: (index + 1) % HERO_CHAPTERS.length, phase: "logo" }), HERO_STAGE_MS[phase]);
    return () => window.clearTimeout(timer);
  }, [focused, hovered, index, moving, phase]);

  useEffect(() => {
    particleStage.set({ morph: phase !== "intro" && !reduced, warm: reduced ? [] : forms });
    setFocusTechName(phase === "intro" ? null : isFilm ? STAGE_FRAME_NAME : chapter.tech);
  }, [chapter.tech, isFilm, phase, reduced, setFocusTechName]);
  useEffect(() => () => {
    setFocusTechName(null);
    particleStage.set({ morph: false, warm: [] });
    particleStage.reset();
  }, [setFocusTechName]);

  // El mismo enjambre viaja del gran glifo al perímetro de la película.
  // El cine ocupa su propio rectángulo desde el primer paint, incluso en el teléfono.
  useEffect(() => {
    const element = isFilm ? frameRef.current : logoRef.current;
    if (!element || !visible) return;
    const measure = () => {
      const rect = element.getBoundingClientRect();
      const size = isFilm ? rect.width + 2 * STAGE_OUTSET_PX : Math.min(rect.width, rect.height) * .96;
      particleStage.set({
        active: true,
        cx: (rect.left + rect.width * .5) * 2 / window.innerWidth - 1,
        cy: 1 - (rect.top + rect.height * .5) * 2 / window.innerHeight,
        scale: size / window.innerHeight / .48,
        tint: phase === "intro" ? null : theme === "light" ? "#22524A" : chapter.color,
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      particleStage.reset();
    };
  }, [chapter.color, isFilm, phase, theme, visible]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (moving) void video.play().catch(() => {});
    else video.pause();
  }, [moving, reel.mp4, visible]);

  const select = (i: number) => setStage(current =>
    current.index === i && current.phase !== "intro" ? current : { index: i, phase: "logo" });
  return (
    <div ref={stageRef} data-hero-stage="projects" data-stage-pair={chapter.slug} data-stage-phase={phase} className={styles.stage}>
      {children}
      <div ref={logoRef} data-stage-logo className={styles.stageLogo} aria-hidden="true">
        {Icon && <span className={styles.dottedMark} data-keep={isFilm || reduced}><Icon /></span>}
        <p className={styles.techName}>{phase === "intro" ? "MMORERA" : chapter.tech}</p>
      </div>
      <figure className={styles.cinema}>
        <div ref={frameRef} data-stage-screen className={styles.screen}>
          <Link href={localePath(language, `/casos-de-exito/${chapter.slug}`)} className={styles.screenLink} aria-label={es ? `Ver el proyecto ${title.es}` : `View the ${title.en} project`}>
            <Image src={reel.poster} alt="" fill sizes="(min-width: 1024px) 39vw, (min-width: 768px) 35vw, 92vw" preload />
            {visible && !saving && !reduced && <video key={reel.mp4} ref={videoRef} muted playsInline loop preload="none" src={reel.mp4} poster={reel.poster} aria-hidden="true" />}
          </Link>
        </div>
        <figcaption className={styles.cinemaCaption}>
          <strong>{title[language]}</strong>
          <span>{chapter.line[language]}</span>
          <Link href={localePath(language, `/casos-de-exito/${chapter.slug}`)}>{es ? "Ver proyecto" : "View project"}<ArrowUpRight size={14} aria-hidden /></Link>
        </figcaption>
      </figure>
      <div className={styles.stageFooter}>
        <div className={styles.stageControls} role="group"
          onPointerLeave={() => setHovered(false)}
          onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
          aria-label={es ? "Elegir un proyecto" : "Choose a project"}>
          {HERO_CHAPTERS.map((item, i) => {
            const name = heroProject(item).title[language];
            return <button key={item.slug} type="button" data-stage-select={item.slug} aria-label={es ? `Mostrar ${name}` : `Show ${name}`} aria-pressed={index === i} onPointerEnter={event => { if (event.pointerType === "mouse") { setHovered(true); select(i); } }}
              onFocus={event => { setFocused(event.currentTarget.matches(":focus-visible")); select(i); }}
              onClick={() => select(i)}>
                <span className={item.slug === "gimnasio-premium" ? styles.fullProjectName : undefined}>{name}</span>
                {item.slug === "gimnasio-premium" && <span className={styles.compactProjectName} aria-hidden="true">{es ? "Gimnasio" : "Gym"}</span>}
              </button>;
          })}
          {!reduced && !saving && <button type="button" className={styles.playControl} aria-pressed={paused} aria-label={paused ? (es ? "Reanudar el recorrido" : "Resume the tour") : (es ? "Pausar el recorrido" : "Pause the tour")} onClick={() => setPaused(!paused)}>{paused ? <Play size={15} /> : <Pause size={15} />}</button>}
        </div>
      </div>
    </div>
  );
}
