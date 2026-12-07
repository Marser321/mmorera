"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Play, RotateCcw } from "lucide-react";
import { useRef, useState } from "react";
import { localePath } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";
import { studioScreenings } from "@/data/studioScreenings";
import styles from "./StudioScreenings.module.css";

const copy = {
  es: {
    title: "Dentro del estudio",
    intro: "Mirá un sistema por dentro: lo que ve el cliente, con qué trabaja el equipo y cómo se prepara el contenido de cada marca.",
    list: "Elegir una demostración",
    play: "Reproducir",
    unavailable: "No se pudo reproducir la muestra.",
    retry: "Reintentar",
    factory: "Explorar la fábrica de contenido",
  },
  en: {
    title: "Inside the studio",
    intro: "See a system from the inside: what the customer sees, what the team works with and how content gets made for each brand.",
    list: "Choose a demonstration",
    play: "Play",
    unavailable: "The demo could not play.",
    retry: "Try again",
    factory: "Explore content production",
  },
};

export function StudioScreenings({ inFactory = false }: { inFactory?: boolean }) {
  const { language } = useLanguage();
  const t = copy[language];
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const player = useRef<HTMLVideoElement>(null);
  function playFilm() {
    const video = player.current;
    if (!video) return;
    if (failed) {
      setFailed(false);
      video.load();
    }
    setPlaying(true);
    void video.play().catch(() => {
      if (player.current === video && video.error) setFailed(true);
    });
  }
  const film = studioScreenings[selected];
  if (!film) return null;

  return (
    <section id="muestras" data-studio-screenings className={styles.section} aria-labelledby="muestras-titulo">
      <div className={styles.inner}>
        <header className={styles.header}>
          <h2 id="muestras-titulo">{t.title}</h2>
          <p>{t.intro}</p>
        </header>
        <div className={styles.program}>
          <figure className={styles.figure}>
            <div className={styles.screen} style={{ aspectRatio: film.width > film.height ? film.width / film.height : "4 / 3" }}>
              <video ref={player} key={film.id} className={styles.media} src={film.video} poster={film.poster}
                width={film.width} height={film.height} controls={playing && !failed} playsInline preload="none"
                aria-label={film.title[language]} onError={() => setFailed(true)}>
                {Object.entries(film.captions ?? {}).map(([lang, src]) =>
                  <track key={lang} kind="captions" src={src} srcLang={lang} label={lang === "es" ? "Español" : "English"} default={lang === language} />
                )}
              </video>
              {!playing && !failed && <button type="button" className={styles.play} onClick={playFilm}
                aria-label={t.play + " · " + film.title[language]}><Play aria-hidden="true" /></button>}
              {failed && <div className={styles.failed}>
                <span role="status">{t.unavailable}</span>
                <button type="button" onClick={playFilm}><RotateCcw size={16} aria-hidden />{t.retry}</button>
              </div>}
            </div>
            <figcaption aria-live="polite">
              <div><h3>{film.title[language]}</h3><p>{film.description[language]}</p></div>
            </figcaption>
          </figure>
          <div className={styles.list} role="group" aria-label={t.list}>
            {studioScreenings.map((item, index) => (
              <button type="button" key={item.id} data-screening={item.id} aria-pressed={index === selected} onClick={() => { if (index !== selected) { setFailed(false); setPlaying(false); setSelected(index); } }}>
                <span className={styles.thumb}><Image alt="" src={item.poster} fill sizes="(min-width: 900px) 120px, 100px" /></span>
                <span className={styles.name}>{item.title[language]}</span>
                <span className={styles.clock}>{Math.floor(item.seconds / 60)}:{String(Math.floor(item.seconds % 60)).padStart(2, "0")}</span>
                {index === selected && <Check size={16} aria-hidden className={styles.selected} />}
              </button>
            ))}
          </div>
        </div>
        {!inFactory && <Link className={styles.more} href={localePath(language, "/fabricas")}>{t.factory}<ArrowUpRight size={18} aria-hidden="true" /></Link>}
      </div>
    </section>
  );
}
