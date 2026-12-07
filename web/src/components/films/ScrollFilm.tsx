"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Check, Pause, Play } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FILM_FPS } from "@/data/films/filmTypes";
import { OPENING_BEATS, SYSTEM_RAIL_STAGES } from "@/data/films/systemsFilms";
import styles from "./SystemsStory.module.css";

const lastScene = OPENING_BEATS.length - 1;

export function ScrollFilm() {
  const { language } = useLanguage();
  const es = language === "es";
  const [current, setCurrent] = useState(0);
  const [running, setRunning] = useState(false);
  const scene = OPENING_BEATS[current];

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      if (current === lastScene) setRunning(false);
      else setCurrent(current + 1);
    }, scene.durationInFrames * 1_000 / FILM_FPS);
    return () => window.clearTimeout(timer);
  }, [current, running, scene.durationInFrames]);

  function select(index: number) {
    setRunning(false);
    setCurrent(index);
  }

  function togglePlayback() {
    if (!running && current === lastScene) setCurrent(0);
    setRunning(!running);
  }

  return (
    <section id="recorrido-del-sistema" className={styles.map} data-systems-map aria-labelledby="opening-film-title">
      <header className={styles.inner}>
        <div className={styles.heading}>
          <h2 id="opening-film-title" className={styles.title}>
            {es ? "De herramientas sueltas a un sistema." : "From scattered tools to one system."}
          </h2>
          <p>{es ? "Una reserva contada en cuatro escenas." : "One booking told in four scenes."}</p>
        </div>
        <div role="group" aria-label={es ? "Escenas de la reserva" : "Booking scenes"} className={styles.mapChapters}>
          {OPENING_BEATS.map((beat, index) => (
            <button key={beat.id} type="button" aria-controls="escena-del-sistema" aria-pressed={current === index} onClick={() => select(index)}>
              <Image src={beat.image} alt="" fill sizes="(min-width: 768px) 25vw, 50vw" />
              <strong>{beat.label[language]}</strong>
              <span className={styles.chapterIcon} aria-hidden="true">{current === index ? <Check size={15} /> : <ArrowRight size={15} />}</span>
            </button>
          ))}
        </div>
      </header>

      <div id="escena-del-sistema" className={styles.screen} data-system-beat={scene.id}>
        <div className={styles.frame} key={scene.id}>
          <Image src={scene.image} alt={scene.alt[language]} fill sizes="100vw" loading={current === 0 ? "lazy" : "eager"} />
        </div>
        <div className={`${styles.inner} ${styles.screenInner}`}>
          <article className={styles.mapCopy} aria-live={running ? "off" : "polite"} aria-atomic="true">
            <h3>{scene.title[language]}</h3>
            <p>{scene.caption[language]}</p>
            <p className={styles.record}><time>{scene.time}</time><span>{scene.record[language]}</span></p>
            {current === lastScene && (
              <ol className={styles.flow} aria-label={es ? "Pasos del sistema" : "System steps"}>
                {SYSTEM_RAIL_STAGES.map((step, index) => (
                  <li key={step.id}>
                    {step.id === "handoff" && es ? "Pase al equipo" : step.title[language]}
                    {index < SYSTEM_RAIL_STAGES.length - 1 && <ArrowRight size={13} aria-hidden />}
                  </li>
                ))}
              </ol>
            )}
          </article>

          <div className={styles.mapControls}>
            <button type="button" disabled={current === 0} onClick={() => select(current - 1)}
              aria-label={es ? "Escena anterior" : "Previous scene"}><ArrowLeft size={17} aria-hidden /></button>
            <button className={styles.mapPlay} type="button" onClick={togglePlayback}>
              {running ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />}
              {running ? (es ? "Pausar recorrido" : "Pause the story") : (es ? "Ver recorrido" : "Play the story")}
            </button>
            <button type="button" disabled={current === lastScene} onClick={() => select(current + 1)}
              aria-label={es ? "Escena siguiente" : "Next scene"}><ArrowRight size={17} aria-hidden /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
