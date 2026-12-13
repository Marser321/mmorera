"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, useVelocity } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { localePath } from "@/config/site";
import { useResolvedMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import type { LocalizedText, ProjectCase } from "@/types/site";
import { useSaveData } from "./home/useSaveData";
import styles from "./home/PortfolioHome.module.css";

export const projectSummaries: Record<string, LocalizedText> = {
  "trazo-sur": { es: "Tu tatuaje sobre un cuerpo en 3D, antes de la primera sesión.", en: "Your tattoo on a 3D body, before the first session." },
  sobremesa: { es: "De la reserva a la comanda en cocina.", en: "From the table booking to the kitchen ticket." },
  oficio: { es: "Del primer turno al cobro.", en: "From the first booking to payment." },
  "gimnasio-premium": { es: "La rutina del entrenador en el teléfono del socio.", en: "The trainer’s workout on the member’s phone." },
  "te-cargo": { es: "Un cargador compatible y una hora para reservar.", en: "A compatible charger and a time to book it." },
};

export function ProjectIndex({ projects }: { projects: ProjectCase[] }) {
  const { language } = useLanguage();
  const es = language === "es";
  const [active, setActive] = useState<number | null>(null);
  const [touchIndex, setTouchIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const rail = useRef<HTMLUListElement>(null);
  const desktop = useResolvedMediaQuery("(min-width: 800px) and (hover: hover) and (pointer: fine)");
  const reduced = useReducedMotionSafe();
  const saving = useSaveData();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const followX = useSpring(x, { stiffness: 260, damping: 30, mass: .6 });
  const followY = useSpring(y, { stiffness: 260, damping: 30, mass: .6 });
  const tilt = useSpring(useTransform(useVelocity(x), [-2400, 2400], [-3, 3], { clamp: true }), { stiffness: 90, damping: 26 });
  const project = active !== null ? projects[active] : null;
  const current = project?.showcase?.preview;
  const animate = !reduced && !saving && inView;

  useEffect(() => {
    const list = rail.current;
    if (!list) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  function movePreview(cx: number, cy: number, first = false) {
    const halfWidth = Math.min(window.innerWidth * .16, 206);
    const halfHeight = halfWidth * .65;
    const left = Math.max(halfWidth + 12, Math.min(window.innerWidth - halfWidth - 12, cx));
    const top = Math.max(halfHeight + 12, Math.min(window.innerHeight - halfHeight - 12, cy));
    x.set(left); y.set(top);
    if (first || reduced) { followX.jump(left); followY.jump(top); }
  }

  function updateRail() {
    const list = rail.current;
    if (!list || desktop) return;
    const rows = Array.from(list.children);
    const left = list.getBoundingClientRect().left;
    let closest = 0;
    rows.forEach((row, i) => {
      if (Math.abs(row.getBoundingClientRect().left - left) < Math.abs(rows[closest].getBoundingClientRect().left - left)) closest = i;
    });
    // La última tarjeta puede llegar al final sin alinear su borde con el riel.
    setTouchIndex(list.scrollLeft + list.clientWidth >= list.scrollWidth - 2 ? rows.length - 1 : closest);
  }

  function go(index: number) {
    const list = rail.current;
    const row = list?.children[index];
    if (!list || !row) return;
    const relative = row.getBoundingClientRect().left - list.getBoundingClientRect().left;
    list.scrollTo({ left: list.scrollLeft + relative, behavior: reduced ? "instant" : "smooth" });
  }

  return (
    <div className={styles.interactiveIndex}>
      <ul data-project-rail ref={rail} className={styles.projectRail} onScroll={updateRail}
        onPointerMove={event => { if (event.pointerType === "mouse" && desktop) movePreview(event.clientX, event.clientY); }}
        onPointerLeave={() => setActive(null)}>
        {projects.map((item, i) => {
          const showcase = item.showcase;
          if (!showcase) return null;
          const reel = showcase.preview;
          return (
            <li key={item.slug} className={styles.railItem} data-active={active === i || undefined}>
              <Link href={localePath(language, `/casos-de-exito/${item.slug}`)} className={styles.railLink}
                onPointerEnter={event => {
                  if (event.pointerType !== "mouse" || !desktop) return;
                  movePreview(event.clientX, event.clientY, active === null);
                  setActive(i);
                }}
                onFocus={event => {
                  if (!desktop) return;
                  const rect = event.currentTarget.getBoundingClientRect();
                  movePreview(rect.left + rect.width * .73, rect.top + rect.height * .5, true);
                  setActive(i);
                }}
                onBlur={() => setActive(null)}>
                <div className={styles.railFrame}>
                  <Image loading="lazy" src={reel.poster} alt="" fill sizes="(max-width: 799px) 83vw, 400px" />
                  {desktop === false && touchIndex === i && animate && <video muted playsInline autoPlay preload="none" src={reel.mp4} poster={reel.poster} aria-hidden="true" onTimeUpdate={event => { if (event.currentTarget.currentTime >= 4.5) event.currentTarget.pause(); }} />}
                </div>
                <div className={styles.railName}><h3>{item.title[language]}</h3><span>{showcase.sector[language]}</span></div>
                <p className={styles.railSummary}>{(projectSummaries[item.slug] ?? item.summary)[language]}</p>
                <ArrowUpRight size={24} className={styles.caseArrow} aria-hidden />
              </Link>
            </li>
          );
        })}
      </ul>
      <div className={styles.railControls}>
        <span>{es ? "Proyecto" : "Project"} {touchIndex + 1} / {projects.length}</span>
        <button type="button" disabled={touchIndex === 0} onClick={() => go(touchIndex - 1)} aria-label={es ? "Proyecto anterior" : "Previous project"}><ArrowLeft size={18} /></button>
        <button type="button" disabled={touchIndex === projects.length - 1} onClick={() => go(touchIndex + 1)} aria-label={es ? "Proyecto siguiente" : "Next project"}><ArrowRight size={18} /></button>
      </div>
      {desktop && createPortal(
        <AnimatePresence>
          {project && current && inView && (
            <motion.div aria-hidden="true" className={styles.floatingTrack} style={{ x: followX, y: followY }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <motion.div className={styles.floatingFrame} style={{ rotate: reduced ? 0 : tilt }} initial={{ scale: reduced ? 1 : .72 }} animate={{ scale: 1 }} exit={{ scale: reduced ? 1 : .8 }}>
                <div data-project-preview={project.slug} key={project.slug} className={styles.floatingMedia}>
                  <Image src={current.poster} alt="" fill sizes="410px" />
                  {animate && <video muted playsInline loop autoPlay preload="none" src={current.mp4} poster={current.poster} />}
                </div>
                <span className={styles.floatCaption}>{project.title[language]} <ArrowUpRight size={14} /></span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>, document.body)}
    </div>
  );
}
