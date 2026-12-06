"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { localePath } from "@/config/site";
import { useResolvedMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { useSaveData } from "./home/useSaveData";
import type { ProjectCase } from "@/types/site";
import styles from "./WorkReel.module.css";

function ProjectPanel({ project, active, compact, playing, index, total, progress }: {
  project: ProjectCase; active: boolean; compact: boolean; playing: boolean;
  index: number; total: number; progress: MotionValue<number>;
}) {
  const { language } = useLanguage();
  const es = language === "es";
  const preview = project.showcase?.preview;
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(px, { stiffness: 165, damping: 23 });
  const rotateX = useSpring(py, { stiffness: 165, damping: 23 });
  const focus = useTransform(progress, (p) => compact ? 1 : Math.max(0, 1 - Math.abs(p * (total - 1) - index)));
  const scale = useTransform(focus, [0, 1], [.94, 1]);
  const opacity = useTransform(focus, [0, 1], [.4, 1]);
  const x = useTransform(focus, [0, 1], [32, 0]);
  const reset = () => { px.set(0); py.set(0); };
  function move(event: PointerEvent<HTMLDivElement>) {
    if (compact || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    px.set(((event.clientX - box.left) / box.width - .5) * 7);
    py.set((.5 - (event.clientY - box.top) / box.height) * 6);
  }
  const casePath = localePath(language, `/casos-de-exito/${project.slug}`);
  const demo = project.showcase?.demo[language];
  const accent = project.accent ?? "var(--color-signal)";
  return (
    <article data-project={project.slug} className={styles.panel} inert={!active && !compact} style={{ "--reel-color": accent } as CSSProperties}>
      <motion.div className={styles.art} onPointerMove={move} onPointerLeave={reset} style={{ scale: compact ? 1 : scale, opacity: compact ? 1 : opacity }}>
        <motion.div className={styles.window} style={{ rotateX, rotateY, transformPerspective: 1400 }}>
          <Link href={casePath} aria-label={es ? `Ver la presentación de ${project.title.es}` : `View the ${project.title.en} presentation`}>
            <Image src={preview?.poster ?? project.media[0].src} alt={project.media[0].alt[language]} fill sizes="(max-width: 1023px) 90vw, 55vw" className={styles.frame} />
            {playing && preview && <video key={preview.mp4} src={preview.mp4} muted playsInline autoPlay loop preload="none" aria-hidden="true" className={styles.frame} />}
          </Link>
        </motion.div>
      </motion.div>
      <motion.div className={styles.copy} style={{ opacity: compact ? 1 : opacity, x: compact ? 0 : x }}>
        <p className={styles.index}><span>{String(index+1).padStart(2,"0")} / {String(total).padStart(2,"0")}</span>{project.showcase?.sector[language]}</p>
        <h3><Link href={casePath}>{project.title[language]}</Link></h3>
        <p className={styles.summary}>{project.summary[language]}</p>
        <div className={styles.actions}>
          <Link href={casePath} className={styles.primary}><Play size={14} fill="currentColor" aria-hidden />{es ? "Ver el caso" : "View the case"}</Link>
          {demo && <a href={demo} target={demo.startsWith("https:") ? "_blank" : undefined} rel={demo.startsWith("https:") ? "noopener noreferrer" : undefined}>{es ? "Explorar la demo" : "Explore the demo"}<ArrowUpRight size={16} aria-hidden /></a>}
        </div>
      </motion.div>
    </article>
  );
}

/** Desktop pins the original horizontal travelling shot to vertical scroll.
 * Touch, reduced-motion and short windows use the same panels as a native rail. */
export function WorkReel({ projects }: { projects: ProjectCase[] }) {
  const { language } = useLanguage();
  const es = language === "es";
  const pin = useResolvedMediaQuery("(min-width: 1024px) and (min-height: 640px) and (hover: hover) and (pointer: fine)");
  const reduced = useReducedMotionSafe();
  const compact = !pin || reduced !== false;
  const saveData = useSaveData();
  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [current,setCurrent] = useState(0);
  const [distance,setDistance] = useState(0);
  const [inView,setInView] = useState(false);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start","end end"] });
  const travel = useTransform(scrollYProgress, [0,1], [0,-distance]);
  const last = projects.length - 1;
  useMotionValueEvent(scrollYProgress,"change", progress => {
    if (!compact) setCurrent(Math.max(0, Math.min(last,Math.round(progress * last))));
  });
  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const size = () => setDistance((el.clientWidth) * last);
    size();
    const observer = new ResizeObserver(size);
    observer.observe(el);
    return () => observer.disconnect();
  }, [last]);
  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {threshold:.12});
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  function select(index: number) {
    const el = viewport.current;
    const outer = section.current;
    if (!el || !outer || index<0 || index>last) return;
    if (compact) {
      const panel = el.querySelectorAll<HTMLElement>("article")[index];
      if (panel) el.scrollTo({left: panel.offsetLeft, behavior: reduced ? "instant" : "smooth"});
    } else {
      const start = outer.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({top:start + (outer.offsetHeight-window.innerHeight) * index / Math.max(last,1), behavior:"instant"});
    }
  }
  if (!projects.length) return null;
  return <section ref={section} aria-label={es ? "Proyectos destacados" : "Featured projects"} className={styles.rail} data-reel-mode={compact ? "snap" : "pin"} style={{ "--count":projects.length } as CSSProperties}>
    <div className={styles.stage}>
      <div className={styles.viewport} ref={viewport} onScroll={event => {
        if (!compact) return;
        const el=event.currentTarget;
        const panels=el.querySelectorAll<HTMLElement>("article");
        const nearest=Array.from(panels).reduce((a,b)=>Math.abs(b.offsetLeft-el.scrollLeft)<Math.abs(a.offsetLeft-el.scrollLeft) ? b:a);
        setCurrent(Array.from(panels).indexOf(nearest));
      }}>
        <motion.div className={styles.track} style={{x:compact ? 0 : travel}}>
          {projects.map((project,index)=><ProjectPanel key={project.slug} project={project} active={index===current} compact={compact} playing={index===current && inView && reduced===false && !saveData} index={index} total={projects.length} progress={scrollYProgress}/>)}
        </motion.div>
      </div>
      <nav className={styles.chapters} aria-label={es ? "Cambiar de proyecto" : "Choose a project"}>
        <button type="button" aria-label={es ? "Proyecto anterior" : "Previous project"} disabled={current===0} onClick={()=>select(current-1)}><ArrowLeft size={17}/></button>
        <div className={styles.stops}>{projects.map((project,index)=><button key={project.slug} type="button" aria-current={current===index ? "step" : undefined} aria-label={project.title[language]} onClick={()=>select(index)}><span aria-hidden="true"/></button>)}</div>
        <button type="button" aria-label={es ? "Proyecto siguiente" : "Next project"} disabled={current===last} onClick={()=>select(current+1)}><ArrowRight size={17}/></button>
      </nav>
    </div>
  </section>;
}
