"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { HERO_STAGE } from "@/data/heroStage";
import { localePath } from "@/config/site";
import { useResolvedMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { particleStage, STAGE_OUTSET_PX } from "@/lib/particleStage";
import { useSaveData } from "./useSaveData";
import styles from "./PortfolioHome.module.css";

export function HeroStage({ framed, language }: { framed: boolean; language: "es" | "en" }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mobile = useResolvedMediaQuery("(max-width: 767px)");
  const reduced = useReducedMotionSafe();
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const savingData = useSaveData();
  const [visited, setVisited] = useState(false);
  const active = HERO_STAGE.aspect[mobile ? "mobile" : "desktop"];
  const es = language === "es";

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting) setVisited(true);
    });
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  // La obertura se dibuja en el espacio libre sobre la imagen. Una vez formada la doble M,
  // las mismas partículas pasan al marco y después se dispersan al desplazar la página.
  useEffect(() => {
    if (reduced || !visible || mobile === null) return;
    const anchor = framed ? frameRef.current : introRef.current;
    if (!anchor) return;
    const measure = () => {
      const rect = anchor.getBoundingClientRect();
      const width = rect.width + (framed ? 2 * STAGE_OUTSET_PX : 0);
      particleStage.set({
        active: true,
        cx: 2 * (rect.left + rect.width / 2) / window.innerWidth - 1,
        cy: 1 - 2 * (rect.top + rect.height / 2) / window.innerHeight,
        scale: width / window.innerHeight / 0.48,
        tint: framed ? "#71F3A2" : null,
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(anchor);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure);
      particleStage.reset();
    };
  }, [framed, mobile, reduced, visible]);

  const allowVideo = mobile !== null && !reduced && !savingData;
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const sync = () => {
      if (visible && !paused && !document.hidden) {
        void video.play().catch(() => {});
      } else video.pause();
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, [active.video, allowVideo, paused, visible, visited]);

  return (
    <figure data-hero-stage="sobremesa" className={styles.stage}>
      <div aria-hidden="true" ref={introRef} className={styles.overture} />
      <div className={styles.screen} ref={frameRef}>
        <Link href={localePath(language, `/casos-de-exito/${HERO_STAGE.slug}`)} aria-label={es ? "Ver el proyecto Sobremesa" : "View the Sobremesa project"} className={styles.screenLink}>
          <picture>
            <source media="(max-width: 767px)" srcSet={HERO_STAGE.aspect.mobile.poster} />
            <img src={HERO_STAGE.aspect.desktop.poster} alt={es ? "La web de Casa Bruma, un restaurante frente al mar, en Sobremesa" : "Casa Bruma’s waterfront restaurant website in Sobremesa"} width={1280} height={800} fetchPriority="high" />
          </picture>
          {allowVideo && visited && (
            <video key={active.video} ref={videoRef} muted loop playsInline preload="none" poster={active.poster} src={active.video} aria-hidden="true" />
          )}
        </Link>
        {allowVideo && <button type="button" className={styles.playback} aria-pressed={paused} onClick={() => setPaused(!paused)} aria-label={paused ? (es ? "Reproducir la cinemática" : "Play the film") : (es ? "Pausar la cinemática" : "Pause the film")}>
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>}
      </div>
      <figcaption className={styles.caption}>
        <span><span className={styles.filmMark} aria-hidden="true" />{es ? "Sobremesa · Demo para restaurantes" : "Sobremesa · Restaurant demo"}</span>
        <Link href={localePath(language, "/casos-de-exito/sobremesa")}>{es ? "Ver el proyecto" : "View project"} <ArrowUpRight size={15} /></Link>
      </figcaption>
    </figure>
  );
}
