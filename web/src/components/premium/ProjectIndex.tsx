"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform, useVelocity } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { localePath } from "@/config/site";
import { useResolvedMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import type { LocalizedText, ProjectCase } from "@/types/site";
import { useSaveData } from "./home/useSaveData";
import styles from "./home/PortfolioHome.module.css";

const summaries: Record<string, LocalizedText> = {
  sobremesa: { es: "De la reserva a la comanda en cocina.", en: "From the table booking to the kitchen ticket." },
  oficio: { es: "Del primer turno al cobro.", en: "From the first booking to payment." },
  "gimnasio-premium": { es: "La rutina del entrenador en el teléfono del socio.", en: "The trainer’s workout on the member’s phone." },
  "te-cargo": { es: "Un cargador compatible y una hora para reservar.", en: "A compatible charger and a time to book it." },
};

export function ProjectIndex({ projects }: { projects: ProjectCase[] }) {
  const { language } = useLanguage();
  const [focus, setFocus] = useState(0);
  const [inView, setInView] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const savingData = useSaveData();
  const list = useRef<HTMLUListElement>(null);
  const desktop = useResolvedMediaQuery("(min-width: 800px) and (hover: hover) and (pointer: fine)");
  const reduced = useReducedMotionSafe();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mediaX = useSpring(x, { stiffness: 100, damping: 24 });
  const mediaY = useSpring(y, { stiffness: 100, damping: 24 });
  const tilt = useSpring(useTransform(useVelocity(x), [-160, 160], [-1.6, 1.6], { clamp: true }), { stiffness: 85, damping: 24 });
  const project = projects[focus] ?? projects[0];

  useEffect(() => {
    if (!list.current) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(list.current);
    return () => observer.disconnect();
  }, []);

  // En táctil solo se reproduce la miniatura más próxima al centro de la pantalla.
  useEffect(() => {
    if (desktop !== false || !list.current || !inView) return;
    const rows = Array.from(list.current.children);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setFocus(rows.indexOf(entry.target));
      }
    }, { rootMargin: "-43% 0px -43% 0px", threshold: 0 });
    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, [desktop, inView]);

  if (!project?.showcase) return null;
  const preview = project.showcase.preview;
  const animated = !reduced && !savingData && inView;

  return (
    <div className={styles.index} onPointerLeave={() => { setEngaged(false); x.set(0); y.set(0); }}>
      <ul ref={list} className={styles.caseList}>
        {projects.map((item, i) => {
          if (!item.showcase) return null;
          const reel = item.showcase.preview;
          return (
            <li key={item.slug}>
              <Link href={localePath(language, `/casos-de-exito/${item.slug}`)}
                className={styles.caseLink} data-selected={focus === i}
                onPointerEnter={(event) => { if (event.pointerType === "mouse") { setFocus(i); setEngaged(true); } }}
                onPointerMove={(event) => {
                  if (event.pointerType !== "mouse" || reduced) return;
                  const rect = event.currentTarget.getBoundingClientRect();
                  x.set(((event.clientX - rect.left) / rect.width - 0.5) * 15);
                  y.set(((event.clientY - rect.top) / rect.height - 0.5) * 10);
                }}
                onFocus={() => { setFocus(i); setEngaged(true); }} onBlur={() => setEngaged(false)}>
                <div className={styles.thumb}>
                  <Image loading="lazy" src={reel.poster} alt="" fill sizes="(max-width: 520px) 90px, 180px" />
                  {desktop === false && i === focus && animated && <video
                    muted playsInline autoPlay preload="none"
                    src={reel.mp4} poster={reel.poster} aria-hidden="true"
                    onTimeUpdate={event => {
                      const video = event.currentTarget;
                      if (video.currentTime >= 4.5) video.pause();
                    }}
                  />}
                </div>
                <div className={styles.caseCopy}><h3>{item.title[language]}</h3><p>{(summaries[item.slug] ?? item.summary)[language]}</p></div>
                <ArrowUpRight size={23} className={styles.caseArrow} aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
      <motion.div className={styles.indexPreview} style={{ x: mediaX, y: mediaY, rotate: reduced ? 0 : tilt }} aria-hidden="true">
        <div key={project.slug} className={styles.previewPicture}>
          <Image loading="lazy" src={preview.poster} alt="" fill sizes="(min-width: 800px) 44vw, 1px" />
          {desktop && animated && engaged && <video src={preview.mp4} poster={preview.poster} muted playsInline autoPlay loop preload="none" />}
        </div>
      </motion.div>
    </div>
  );
}
