"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, Pause, Play } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { OPENING_BEATS, SYSTEM_RAIL_STAGES } from "@/data/films/systemsFilms";
import styles from "./SystemsStory.module.css";

const frames = [
  { image: "hoy", title: { es: "Las consultas llegan por todos lados", en: "Enquiries arrive everywhere" },
    alt: { es: "Un mostrador con agenda de papel, computadora y teléfono", en: "A front desk with a paper calendar, laptop, and phone" } },
  { image: "grieta", title: { es: "Una consulta queda sin respuesta", en: "One enquiry goes unanswered" },
    alt: { es: "Un teléfono queda en el mostrador mientras se atiende a otra persona", en: "A phone is left at the front desk while another person is helped" } },
  { image: "conexion", title: { es: "El mensaje y la agenda van juntos", en: "Messages and bookings stay together" },
    alt: { es: "Recepción compara una cita en el teléfono y en una agenda digital", en: "Reception checks the same appointment on a phone and digital calendar" } },
  { image: "sistema", title: { es: "El equipo sabe qué sigue", en: "The team knows what comes next" },
    alt: { es: "Una recepcionista consulta una tableta mientras recibe a una clienta", en: "A receptionist checks a tablet while welcoming a customer" } },
] as const;
const FRAME_MS = 3_000;

export function ScrollFilm() {
  const { language } = useLanguage();
  const es = language === "es";
  const [current, setCurrent] = useState(0);
  const [running, setRunning] = useState(false);
  const frame = frames[current];

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      if (current === frames.length - 1) setRunning(false);
      else setCurrent(current + 1);
    }, FRAME_MS);
    return () => window.clearTimeout(timer);
  }, [current, running]);

  return (
    <section className={styles.map} data-systems-map aria-labelledby="opening-film-title">
      <div className={styles.inner}>
        <h2 id="opening-film-title" className={styles.title}>{es ? "De herramientas sueltas a un sistema." : "From scattered tools to one system."}</h2>
        <div className={styles.mapControls}>
          <div role="group" aria-label={es ? "Etapas del mapa" : "Map stages"} className={styles.mapChapters}>
            {OPENING_BEATS.map((beat, index) => (
              <button key={beat.id} type="button" aria-pressed={current === index} onClick={() => { setRunning(false); setCurrent(index); }}>{beat.label[language]}</button>
            ))}
          </div>
          <button className={styles.mapPlay} type="button" onClick={() => {
            if (!running && current === frames.length - 1) setCurrent(0);
            setRunning(!running);
          }}>
            {running ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />}
            {running ? (es ? "Pausar" : "Pause") : (es ? "Ver recorrido" : "Play the story")}
          </button>
        </div>
        <div className={styles.mapSpread} data-system-beat={OPENING_BEATS[current].id}>
          <div className={styles.mapImage}>
            <Image key={frame.image} src={`/portfolio/sistemas/mapa-${frame.image}.webp`} alt={frame.alt[language]} fill sizes="(min-width: 1024px) 60vw, 100vw" loading={current === 0 ? "lazy" : "eager"} />
          </div>
          <div className={styles.mapCopy} aria-live={running ? "off" : "polite"}>
            <h3>{frame.title[language]}</h3>
            <p>{OPENING_BEATS[current].caption[language]}</p>
            {current === frames.length - 1 && (
              <ol className={styles.flow} aria-label={es ? "Pasos del sistema" : "System steps"}>
                {SYSTEM_RAIL_STAGES.map((step, index) => <li key={step.id}>{step.id === "handoff" && es ? "Pase al equipo" : step.title[language]}{index < SYSTEM_RAIL_STAGES.length - 1 && <ArrowRight size={13} aria-hidden />}</li>)}
              </ol>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
