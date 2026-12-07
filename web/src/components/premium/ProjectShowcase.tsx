"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { localePath } from "@/config/site";
import { useResolvedMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import type { ProjectCase } from "@/types/site";
import { ProjectIndex, projectSummaries } from "./ProjectIndex";
import { useSaveData } from "./home/useSaveData";
import home from "./home/PortfolioHome.module.css";
import styles from "./ProjectShowcase.module.css";

function Card({ project, index, position, active, playing, onSelect }: {
  project: ProjectCase; index: number; position: MotionValue<number>;
  active: boolean; playing: boolean; onSelect: () => void;
}) {
  const { language } = useLanguage();
  const offset = useTransform(position, p => Math.max(-2, Math.min(2, index - p)));
  const distance = useTransform(offset, d => Math.min(1, Math.abs(d)));
  const preview = project.showcase?.preview;
  return (
    <motion.div className={styles.card} data-showcase-card={project.slug} data-active={active || undefined} style={{ "--offset": offset, "--distance": distance } as never}>
      <Link href={localePath(language, `/casos-de-exito/${project.slug}`)} tabIndex={-1} aria-hidden="true"
        onClick={event => { if (!active) { event.preventDefault(); onSelect(); } }}>
        <Image src={preview?.poster ?? project.media[0].src} alt="" fill sizes="70vw" />
        {playing && preview && <video src={preview.mp4} muted playsInline autoPlay loop preload="none" />}
      </Link>
    </motion.div>
  );
}

/** Una sola sección: las cinemáticas giran arriba con el scroll y la lista de
 * abajo elige cuál se ve. Sin mouse, sin alto o con movimiento reducido queda
 * solo la lista (tarjetas deslizables en el teléfono). */
export function ProjectShowcase({ projects }: { projects: ProjectCase[] }) {
  const pin = useResolvedMediaQuery("(min-width: 1024px) and (min-height: 640px) and (hover: hover) and (pointer: fine)");
  const reduced = useReducedMotionSafe();
  if (!pin || reduced !== false) return <div className={home.sectionInner}><ProjectIndex projects={projects} /></div>;
  return <PinnedShowcase projects={projects} />;
}

function PinnedShowcase({ projects }: { projects: ProjectCase[] }) {
  const { language } = useLanguage();
  const es = language === "es";
  const saveData = useSaveData();
  const section = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const scrolled = useRef(0);
  const [current, setCurrent] = useState(0);
  const [inView, setInView] = useState(false);
  const target = useMotionValue(0);
  const position = useSpring(target, { stiffness: 130, damping: 24, mass: .8 });
  const last = projects.length - 1;
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });

  function show(index: number) {
    target.set(index);
    setCurrent(index);
  }
  // El scroll solo manda cuando cambia de proyecto: así lo elegido con el mouse
  // se queda quieto mientras se va a tocar el video o la demo.
  useMotionValueEvent(scrollYProgress, "change", progress => {
    const next = Math.max(0, Math.min(last, Math.round(progress * last)));
    if (next === scrolled.current) return;
    scrolled.current = next;
    show(next);
  });
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: .2 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={section} className={styles.section} data-project-showcase style={{ height: `calc(100svh + ${last * 55}svh)` }}>
      <div ref={stage} className={styles.stage}>
        <div className={styles.reel}>
          {projects.map((project, index) => (
            <Card key={project.slug} project={project} index={index} position={position} active={index === current}
              playing={index === current && inView && !saveData} onSelect={() => show(index)} />
          ))}
        </div>
        <ul data-project-rail className={`${home.sectionInner} ${styles.list}`}>
          {projects.map((project, index) => {
            const demo = project.showcase?.demo[language];
            return (
              <li key={project.slug} data-active={index === current || undefined}
                onPointerMove={() => { if (index !== current) show(index); }}
                onFocus={() => show(index)}>
                <Link href={localePath(language, `/casos-de-exito/${project.slug}`)} className={styles.row}>
                  <span className={styles.name}><h3>{project.title[language]}</h3><span>{project.showcase?.sector[language]}</span></span>
                  <span className={styles.summary}>{(projectSummaries[project.slug] ?? project.summary)[language]}</span>
                  <ArrowUpRight size={22} aria-hidden />
                </Link>
                {demo && <a className={styles.demo} href={demo} target={demo.startsWith("https:") ? "_blank" : undefined} rel={demo.startsWith("https:") ? "noopener noreferrer" : undefined}>{es ? "Explorar la demo" : "Explore the demo"}</a>}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
