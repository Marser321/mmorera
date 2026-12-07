"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { localePath } from "@/config/site";
import { getFilmOfDoor } from "@/data/doorFilms";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { useSaveData } from "./useSaveData";
import styles from "./PortfolioHome.module.css";

const doors = [
  { id: "web-ecommerce", film: "webs", title: { es: "Webs que reservan", en: "Booking websites" }, body: { es: "De ver el menú a elegir una mesa, sin salir del sitio.", en: "From browsing the menu to booking a table, on one website." }, href: "/estudio", proof: "/casos-de-exito/sobremesa", example: "Sobremesa" },
  { id: "booking-payments", film: "agentes", title: { es: "Atención al cliente", en: "Customer support" }, body: { es: "Un asistente contesta la consulta y le pasa el contexto a quien la atiende.", en: "An assistant answers the question and briefs the person taking over." }, href: "/agentes", proof: "/agentes", example: "" },
  { id: "crm-automation", film: "sistemas", title: { es: "Reservas y cobros", en: "Bookings and payments" }, body: { es: "El equipo sigue cada reserva y sabe qué queda por cobrar.", en: "The team can follow each booking and see which payments are due." }, href: "/sistemas", proof: "/casos-de-exito/te-cargo", example: "Te Cargo" },
  { id: "ai-software", film: "contenido", title: { es: "Video y contenido", en: "Video and content" }, body: { es: "Una escena se convierte en un video para la web y piezas para redes.", en: "One scene becomes a website video and a series of social posts." }, href: "/fabricas", proof: "/casos-de-exito/vespera", example: "Vespera" },
] as const;

export function ServicesStage() {
  const { language } = useLanguage();
  const es = language === "es";
  const reduced = useReducedMotionSafe();
  const saving = useSaveData();
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [steered, setSteered] = useState(false);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const autoplay = visible && !paused && !saving && !reduced;

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    let intersects = false;
    const sync = () => setVisible(intersects && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { intersects = entry.isIntersecting; sync(); }, { threshold: .1 });
    observer.observe(element);
    document.addEventListener("visibilitychange", sync);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", sync); };
  }, []);

  useEffect(() => {
    if (!autoplay || steered) return;
    const timer = window.setTimeout(() => setActive((active + 1) % doors.length), 8000);
    return () => window.clearTimeout(timer);
  }, [active, autoplay, steered]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (autoplay) void video.play().catch(() => {});
    else video.pause();
  }, [active, autoplay]);

  const open = (i: number) => { setActive(i); setSteered(true); };
  return (
    <section id="servicios" data-home-section="servicios" ref={section} className={styles.serviceDoors}>
      <div className={styles.sectionInner}>
        <div className={styles.sectionHead}>
          <h2>{es ? "¿Qué necesitás resolver?" : "What do you need to solve?"}</h2>
          {!reduced && !saving && <button type="button" className={styles.textAction} aria-pressed={paused} onClick={() => setPaused(!paused)}>
            {paused ? <Play size={15} /> : <Pause size={15} />}
            {paused ? (es ? "Reanudar las películas" : "Resume films") : (es ? "Pausar las películas" : "Pause films")}
          </button>}
        </div>
      </div>
      <ul className={styles.doors}>
        {doors.map((door, i) => {
          const media = door.film === "webs"
            ? { poster: "/portfolio/sobremesa/fuegos.webp", mp4: "/portfolio/sobremesa/fuegos.mp4", webm: undefined, tone: "#78ADBA" }
            : getFilmOfDoor(door.film, language);
          const selected = active === i;
          return <li key={door.id} data-door={door.id} data-active={selected || undefined} className={styles.door}
            style={{ "--door-color": media.tone } as React.CSSProperties}
            onPointerEnter={event => { if (event.pointerType === "mouse") open(i); }}>
            <button type="button" className={styles.doorToggle} aria-expanded={selected} aria-controls={`prueba-${door.id}`} onFocus={() => open(i)} onClick={() => open(i)}>
              <span>{door.title[language]}</span><ArrowUpRight size={18} />
            </button>
            <div className={styles.doorImage} aria-hidden="true">
              <Image src={media.poster} alt="" fill sizes="(min-width: 900px) 56vw, 100vw" />
              {selected && visible && !reduced && !saving && <video ref={videoRef} key={media.mp4} muted playsInline loop preload="none" poster={media.poster}>
                {media.webm && <source src={media.webm} type='video/webm; codecs="av01.0.05M.08"' />}
                <source src={media.mp4} type="video/mp4" />
              </video>}
            </div>
            <div className={styles.doorDetail} hidden={!selected} id={`prueba-${door.id}`}>
              <p>{door.body[language]}</p>
              <div>
                <Link href={localePath(language, door.href)}>{es ? "Ver el servicio" : "Explore the service"}<ArrowUpRight size={14} /></Link>
                {door.example && <Link href={localePath(language, door.proof)} data-door-case={door.proof.split("/").pop()}>{door.example}<ArrowUpRight size={14} /></Link>}
              </div>
            </div>
          </li>;
        })}
      </ul>
      <div className={styles.sectionInner}>
        <Link className={styles.textAction} href={localePath(language, "/capacidades")} data-explore-door="capacidades">{es ? "Explorar las capacidades del estudio" : "Explore the studio’s capabilities"}<ArrowUpRight size={16} /></Link>
      </div>
    </section>
  );
}
