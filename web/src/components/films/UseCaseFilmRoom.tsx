"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import type { PlayerRef } from "@remotion/player";
import { useLanguage } from "@/context/LanguageContext";
import { localePath } from "@/config/site";
import { nodeActivationFrame } from "@/data/films/filmTypes";
import { USE_CASE_FILMS } from "@/data/films/systemsFilms";
import { PROJECT_CASES } from "@/data/projectCases";
import { FilmChapters, useFilmPlayback } from "./FilmChapters";
import type { FilmSource } from "./FilmCanvas";
import { FilmStage, useFilmFormat } from "./FilmStage";
import { NodeInspector } from "./NodeInspector";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

const previews: Record<string, { image: string; pain: { es: string; en: string } }> = {
  "barber-crm": { image: "/portfolio/nb-barber-cover.jpg", pain: { es: "Los turnos se pierden en el chat", en: "Bookings get lost in chat" } },
  "after-hours-lead": { image: "/portfolio/oficio/fachada-cerrada.webp", pain: { es: "Escriben cuando ya cerraste", en: "People write after closing" } },
  "cold-lead-revival": { image: "/portfolio/oficio/rubro-beauty.webp", pain: { es: "Quedan consultas sin retomar", en: "Enquiries go without follow-up" } },
};

function tap() {
  try {
    navigator.vibrate(8);
  } catch {}
}

/**
 * Sala de casos de uso de /sistemas: un solo Player cuyo guion cambia con
 * las pestañas. En Sistemas la lámina muestra el problema y el resultado
 * desde el inicio. El recorrido técnico se monta cuando se pide.
 * En /casos-de-uso/<caso>, `only` deja un solo film y `showHeader={false}`
 * cede el encabezado a la página (su H1).
 */
export function UseCaseFilmRoom({ only, showHeader = true, allHref }: { only?: string; showHeader?: boolean; allHref?: string } = {}) {
  const { language } = useLanguage();
  const isEs = language === "es";
  const format = useFilmFormat();
  const reducedMotion = useReducedMotionSafe() === true;
  const featured = Boolean(allHref);
  const [walkthrough, setWalkthrough] = useState(!featured);
  const [player, setPlayer] = useState<PlayerRef | null>(null);
  const [active, setActive] = useState(0);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const userPausedRef = useRef(false);
  /** Cuadro al que ir cuando el Player termine de cargar (un nodo tocado antes de tiempo). */
  const pendingSeekRef = useRef<number | null>(null);

  const films = useMemo(() => (only ? USE_CASE_FILMS.filter((item) => item.id === only) : USE_CASE_FILMS), [only]);
  const film = films[active] ?? films[0];
  const systemChapter = film.chapters[2];
  const caseTitle = film.caseTitle?.[language];
  const badgeLabel = film.kind === "real"
    ? `${isEs ? "Caso real" : "Real case"} · ${caseTitle ?? ""}`
    : isEs ? "Flujo de ejemplo · datos de muestra" : "Example flow · sample data";
  const { chapterIndex, playing, barsRef } = useFilmPlayback(player, film.chapters);

  /* Con reduced-motion no hay reproducción automática: cada capítulo se
     muestra como un cuadro fijo, ya compuesto. */
  const stillFrame = useCallback((index: number) => {
    const chapter = film.chapters[index];
    return chapter.from + chapter.durationInFrames - 24;
  }, [film]);

  const selectNode = useCallback((stageId: string) => {
    player?.pause();
    userPausedRef.current = true;
    setSelectedNodeId(stageId);
    tap();
  }, [player]);

  function selectFilm(index: number) {
    if (index === active) return;
    player?.pause();
    pendingSeekRef.current = null;
    setActive(index);
    setSelectedNodeId(null);
    userPausedRef.current = false;
    setWalkthrough(false);
  }

  // Reproduce solo mientras se ve; respeta la pausa manual y reduced-motion.
  useEffect(() => {
    if (!player) return;
    if (visible && !reducedMotion && !userPausedRef.current) player.play();
    else player.pause();
  }, [player, visible, reducedMotion]);

  useEffect(() => {
    const pauseHidden = () => {
      if (document.hidden) player?.pause();
    };
    document.addEventListener("visibilitychange", pauseHidden);
    return () => document.removeEventListener("visibilitychange", pauseHidden);
  }, [player]);

  const seekChapter = (index: number) => {
    setSelectedNodeId(null);
    tap();
    const frame = reducedMotion ? stillFrame(index) : film.chapters[index].from;
    if (!player) {
      pendingSeekRef.current = frame;
      return;
    }
    player.seekTo(frame);
    if (!reducedMotion && !userPausedRef.current) player.play();
  };

  const togglePlay = () => {
    if (!player) return;
    tap();
    if (player.isPlaying()) {
      userPausedRef.current = true;
      player.pause();
      return;
    }
    userPausedRef.current = false;
    setSelectedNodeId(null);
    if (player.getCurrentFrame() >= film.durationInFrames - 1) player.seekTo(0);
    player.play();
  };

  // El inspector es HTML: abre aunque el film todavía esté cargando; el salto
  // al nodo (o al capítulo) se hace cuando el Player está listo.
  const inspectStage = (index: number) => {
    const frame = systemChapter.from + Math.round(nodeActivationFrame(index, film.stages.length)) + 16;
    if (player) player.seekTo(frame);
    else pendingSeekRef.current = frame;
    selectNode(film.stages[index].id);
  };

  useEffect(() => {
    if (!player || pendingSeekRef.current === null) return;
    player.seekTo(pendingSeekRef.current);
    pendingSeekRef.current = null;
  }, [player]);

  const resume = () => {
    userPausedRef.current = false;
    setSelectedNodeId(null);
    if (!reducedMotion) player?.play();
  };

  const source = useMemo<FilmSource>(() => ({
    kind: "use-case",
    durationInFrames: film.durationInFrames,
    props: { script: film, language, badgeLabel, selectedNodeId, onNodeSelect: selectNode },
  }), [badgeLabel, film, language, selectNode, selectedNodeId]);

  const selectedIndex = selectedNodeId ? film.stages.findIndex((stage) => stage.id === selectedNodeId) : -1;
  const preview = previews[film.id];
  const inspector = selectedIndex >= 0 ? (
    <NodeInspector
      stage={film.stages[selectedIndex]}
      index={selectedIndex}
      total={film.stages.length}
      language={language}
      example={film.kind === "example"}
      onClose={() => setSelectedNodeId(null)}
      onResume={resume}
    />
  ) : null;

  return (
    <section className="relative isolate border-y border-white/10 bg-card px-5 py-16 light:border-[rgb(var(--ink-rgb)/0.1)] sm:px-8 lg:px-12 lg:py-24" {...(showHeader ? { "aria-labelledby": "use-cases-title" } : { "aria-label": film.title[language] })}>
      <div className="mx-auto max-w-[1480px]">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          {showHeader && <div>
            <h2 id="use-cases-title" className="max-w-[24ch] font-heading text-[clamp(2rem,4vw,4rem)] font-medium leading-[1.08] tracking-[-.04em] text-foreground">
              {isEs ? "Dónde se tranca el trabajo" : "Where the work gets stuck"}
            </h2>
            {allHref && (
              <Link href={allHref} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-signal underline underline-offset-4 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal">
                {isEs ? "Ver todos los casos de uso" : "See all use cases"}<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>}
          {!featured && <p className="text-sm text-muted-foreground">
            {isEs ? "Toca un nodo para inspeccionarlo" : "Tap a node to inspect it"}
          </p>}
        </div>

        {films.length > 1 && <div role="tablist" aria-label={isEs ? "Casos de uso" : "Use cases"} className="mt-6 grid gap-x-6 md:grid-cols-3"
          onKeyDown={event => {
            if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
            event.preventDefault();
            const next = event.key === "Home" ? 0 : event.key === "End" ? films.length - 1 : (active + (event.key === "ArrowRight" ? 1 : -1) + films.length) % films.length;
            selectFilm(next);
            event.currentTarget.querySelectorAll<HTMLButtonElement>("button")[next]?.focus();
          }}>
          {films.map((item, index) => {
            const selected = index === active;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`use-case-tab-${item.id}`}
                aria-selected={selected}
                aria-controls="use-case-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => selectFilm(index)}
                className={`min-h-11 border-b-2 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal ${selected ? "border-signal" : "border-foreground/20 hover:border-foreground/60"}`}
              >
                <span className="block text-base font-semibold text-foreground">{previews[item.id]?.pain[language] ?? item.category[language]}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{item.title[language]}</span>
              </button>
            );
          })}
        </div>}

        <div id="use-case-panel" {...(films.length > 1 ? { role: "tabpanel", "aria-labelledby": `use-case-tab-${film.id}` } : {})}>
          {featured && preview && <div className="mt-6 grid items-center gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:gap-12">
            <div className="relative aspect-video overflow-hidden rounded-lg bg-background">
              <Image key={preview.image} src={preview.image} alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
            </div>
            <div>
              <p className="text-sm font-medium text-signal">{film.kind === "real" ? (isEs ? "Caso real" : "Real case") : (isEs ? "Flujo de ejemplo con datos de muestra" : "Example flow with sample data")}</p>
              <h3 className="mt-3 max-w-[21ch] font-heading text-[clamp(1.65rem,3vw,3.2rem)] font-medium leading-[1.08] tracking-[-.04em]">{film.problem.headline[language]}</h3>
              <p className="mt-3 max-w-[44ch] leading-relaxed text-muted-foreground">{film.result.headline[language]}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                <button type="button" aria-controls="use-case-walkthrough" aria-expanded={walkthrough}
                  onClick={() => { if (walkthrough) player?.pause(); setWalkthrough(!walkthrough); }}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-foreground px-4 text-sm font-semibold text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <Play size={15} aria-hidden />{walkthrough ? (isEs ? "Cerrar recorrido" : "Close walkthrough") : (isEs ? "Ver el recorrido" : "See the walkthrough")}
                </button>
                {film.caseSlug && caseTitle && <Link href={localePath(language, `/casos-de-exito/${film.caseSlug}`)} className="inline-flex min-h-11 items-center gap-2 text-sm underline underline-offset-4 hover:text-signal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  {isEs ? `Ver el caso ${caseTitle}` : `See the ${caseTitle} case`}<ArrowUpRight size={15} aria-hidden />
                </Link>}
              </div>
            </div>
          </div>}

          <div id="use-case-walkthrough" hidden={!walkthrough} className="mx-auto mt-6" style={{ maxWidth: "min(100%, calc((100svh - 230px) * 16 / 9))" }}>
          {walkthrough && <>
          <FilmStage
            source={source}
            format={format}
            onPlayer={setPlayer}
            onVisibleChange={setVisible}
            initialFrame={reducedMotion ? stillFrame(2) : 0}
            poster={
              <div className="flex h-full flex-col justify-end p-6 sm:p-10">
                <p className="font-mono text-[10px] uppercase tracking-[.18em] text-signal">{film.category[language]}</p>
                <p className="mt-3 max-w-xl text-3xl font-medium tracking-[-.04em] text-foreground sm:text-5xl">{film.problem.headline[language]}</p>
              </div>
            }
          >
            {inspector && format === "landscape" ? (
              <div className="absolute right-4 top-4 z-10 flex max-h-[calc(100%-2rem)] w-[min(360px,46%)] flex-col">{inspector}</div>
            ) : null}
          </FilmStage>
          {inspector && format !== "landscape" ? <div className="mt-4">{inspector}</div> : null}

          <FilmChapters
            chapters={film.chapters}
            chapterIndex={chapterIndex}
            playing={playing}
            barsRef={barsRef}
            language={language}
            onSeekChapter={seekChapter}
            onTogglePlay={togglePlay}
          />

          <div className="mt-6 flex flex-col gap-4 border-t border-white/10 pt-5 light:border-[rgb(var(--ink-rgb)/0.1)] md:flex-row md:items-center md:justify-between">
            <ol aria-label={isEs ? "Etapas del flujo" : "Flow steps"} className="flex flex-wrap gap-2">
              {film.stages.map((stage, index) => (
                <li key={stage.id}>
                  <button
                    type="button"
                    onClick={() => inspectStage(index)}
                    aria-pressed={selectedNodeId === stage.id}
                    className={`pressable rounded-full border px-3 py-1.5 font-mono text-[10px] tracking-[.06em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal ${
                      selectedNodeId === stage.id
                        ? "border-accent/60 text-foreground"
                        : "border-white/12 text-foreground/60 hover:text-foreground light:border-[rgb(var(--ink-rgb)/0.12)] light:text-muted-foreground"
                    }`}
                  >
                    0{index + 1} · {stage.title[language]}
                  </button>
                </li>
              ))}
            </ol>
            {!featured && film.caseSlug && caseTitle ? (
              <Link href={localePath(language, `/casos-de-exito/${film.caseSlug}`)} className="inline-flex min-h-10 shrink-0 items-center gap-2 text-sm text-foreground hover:text-signal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal">
                {isEs ? `Ver el caso ${caseTitle}` : `See the ${caseTitle} case`}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            ) : film.kind === "example" && (
              <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2">
                {!featured && <p className="font-mono text-[10px] uppercase tracking-[.14em] text-foreground/55 light:text-muted-foreground/85">
                  {isEs ? "Flujo de ejemplo con datos de muestra" : "Example flow with sample data"}
                </p>}
                {/* Un caso real que resuelve algo parecido, directo al capítulo de su film. */}
                {film.seenIn?.map((seen) => {
                  const title = PROJECT_CASES.find((project) => project.slug === seen.slug)?.title[language];
                  return title ? (
                    <Link key={seen.slug} href={localePath(language, `/casos-de-exito/${seen.slug}#film-${seen.chapter}`)} className="inline-flex min-h-10 shrink-0 items-center gap-2 text-sm text-foreground hover:text-signal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal">
                      {isEs ? `Visto en ${title}` : `Seen in ${title}`}
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  ) : null;
                })}
              </div>
            )}
          </div>
          </>}
          </div>
        </div>
      </div>
    </section>
  );
}
