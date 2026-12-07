"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Pause, Play } from "lucide-react";
import { useDeferredMount } from "@/hooks/useDeferredMount";
import { useResolvedMediaQuery } from "@/hooks/useMediaQuery";
import type { BriefToPieceItem, BriefToPieceStageId, BriefToPieceWho } from "@/types/briefToPiece";

const copy = {
  es: {
    stages: { brief: "Brief", guion: "Guion", arte: "Arte", revision: "Revisión humana", final: "Pieza final" },
    who: { ia: "IA", persona: "Persona", herramienta: "Herramienta" },
    title: "Del brief a la pieza", examples: "Elegí un caso", process: "Etapas de producción", artwork: "Ampliar la lámina",
    previous: "Anterior", next: "Siguiente", watch: "Ver el reel", watchFilm: "Ver la secuencia", watchShot: "Ver esta toma", watchSlide: "Ver lámina animada", close: "Volver a la lámina",
    pause: "Pausar el fondo", resume: "Reproducir el fondo",
  },
  en: {
    stages: { brief: "Brief", guion: "Script", arte: "Art", revision: "Human review", final: "Final piece" },
    who: { ia: "AI", persona: "Person", herramienta: "Tool" },
    title: "From brief to finished piece", examples: "Choose a case", process: "Production stages", artwork: "Enlarge the artwork",
    previous: "Previous", next: "Next", watch: "Watch the reel", watchFilm: "Watch the sequence", watchShot: "Watch this shot", watchSlide: "Play animated slide", close: "Back to the artwork",
    pause: "Pause the background", resume: "Play the background",
  },
} satisfies Record<"es" | "en", {
  stages: Record<BriefToPieceStageId, string>;
  who: Record<BriefToPieceWho, string>;
} & Record<string, string | Record<string, string>>>;

export interface BriefToPieceProps {
  pieces: BriefToPieceItem[];
  language: "es" | "en";
  demo?: boolean;
}

function tabDestination(event: KeyboardEvent, active: number, count: number) {
  const direction = event.key === "ArrowRight" ? 1 : -1;
  switch (event.key) {
    case "Home": return 0;
    case "End": return count - 1;
    case "ArrowLeft":
    case "ArrowRight": return (active + direction + count) % count;
    default: return null;
  }
}

export function BriefToPiece({ pieces, language, demo = false }: BriefToPieceProps) {
  const [pieceIndex, setPieceIndex] = useState(0);
  const [stageIndex, setStageIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [backgroundPaused, setBackgroundPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const pieceTabs = useRef<(HTMLButtonElement | null)[]>([]);
  const stageTabs = useRef<(HTMLButtonElement | null)[]>([]);
  const screening = useRef<HTMLDivElement>(null);
  const backdrop = useRef<HTMLVideoElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const watchButton = useRef<HTMLButtonElement>(null);
  const id = useId();
  const c = copy[language];
  const currentPieceIndex = Math.min(pieceIndex, Math.max(0, pieces.length - 1));
  const piece = pieces[currentPieceIndex];
  const currentStageIndex = Math.min(stageIndex, Math.max(0, (piece?.stages.length ?? 0) - 1));
  const stage = piece?.stages[currentStageIndex];
  const nearScreening = useDeferredMount(screening, { visibleRatio: 0.12, onVisibleChange: setInView });
  const reducedMotion = useResolvedMediaQuery("(prefers-reduced-motion: reduce)");
  const showAmbient = nearScreening && reducedMotion === false && Boolean(piece?.ambient);

  useEffect(() => {
    const video = backdrop.current;
    if (!video || !showAmbient) return;
    function syncPlayback() {
      if (!video) return;
      if (inView && !backgroundPaused && !playing && !document.hidden) void video.play().catch(() => undefined);
      else video.pause();
    }
    syncPlayback();
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      document.removeEventListener("visibilitychange", syncPlayback);
      video.pause();
    };
  }, [backgroundPaused, inView, piece?.ambient, playing, showAmbient]);
  useEffect(() => {
    if (playing) player.current?.focus({ preventScroll: true });
  }, [playing]);

  if (!piece || !stage) return null;
  const artworkIsFile = !stage.image.src.startsWith("data:");
  const media = stage.video ?? (stage.stage === "final" ? piece.reel : undefined);
  const artworkWidth = stage.image.width ?? 480;
  const artworkHeight = stage.image.height ?? 640;
  const cinematic = piece.reel?.format === "landscape";
  const videoRatio = media?.aspectRatio ?? (media?.format === "landscape" ? 16 / 9 : 9 / 16);
  const tallMedia = playing ? videoRatio < .625 : artworkHeight / artworkWidth >= 1.6;
  const watchText = stage.video ? (cinematic ? c.watchShot : c.watchSlide) : (cinematic ? c.watchFilm : c.watch);
  const titleId = `${id}-title`;
  const piecePanelId = `${id}-piece-panel`;
  const stagePanelId = `${id}-stage-panel`;

  function selectPiece(index: number) {
    if (index === currentPieceIndex) return;
    setPlaying(false);
    setPieceIndex(index);
    setStageIndex(0);
  }

  function selectStage(index: number) {
    if (index === currentStageIndex) return;
    setPlaying(false);
    setStageIndex(index);
  }

  function step(index: number) {
    selectStage(index);
    if (index === 0 || index === piece.stages.length - 1) stageTabs.current[index]?.focus({ preventScroll: true });
  }

  return (
    <section id="del-brief-a-la-pieza" data-brief-to-piece aria-labelledby={titleId} className="brief-to-piece-section">
      <header className="brief-to-piece-inner brief-to-piece-heading">
        <div className="brief-to-piece-heading-line">
          <h3 id={titleId}>{c.title}</h3>
          {demo && <span>Demo</span>}
          {pieces.length > 1 && <p>{c.examples}</p>}
        </div>
        {pieces.length > 1 && <div role="tablist" aria-label={c.examples} className="brief-to-piece-examples" onKeyDown={event => {
          const next = tabDestination(event, currentPieceIndex, pieces.length);
          if (next == null) return;
          event.preventDefault();
          selectPiece(next);
          pieceTabs.current[next]?.focus();
        }}>
          {pieces.map((item, index) => (
            <button key={item.slug} ref={node => { pieceTabs.current[index] = node; }} id={`${id}-piece-${index}`} type="button"
              role="tab" aria-selected={index === currentPieceIndex} aria-controls={piecePanelId} tabIndex={index === currentPieceIndex ? 0 : -1}
              onClick={() => selectPiece(index)}>
              {item.cover && <Image src={item.cover} alt="" fill sizes="(min-width: 768px) 33vw, 35vw" />}
              <span className="brief-to-piece-case">
                {item.category && <strong>{item.category[language]}</strong>}
                <span>{item.title[language]}</span>
              </span>
              <span className="brief-to-piece-case-icon" aria-hidden="true">{index === currentPieceIndex ? <Check size={16} /> : <ArrowRight size={16} />}</span>
            </button>
          ))}
        </div>}
      </header>

      <div ref={screening} id={piecePanelId} role={pieces.length > 1 ? "tabpanel" : undefined}
        aria-labelledby={pieces.length > 1 ? `${id}-piece-${currentPieceIndex}` : titleId} className="brief-to-piece-screening">
        {piece.ambient && piece.cover && <Image src={piece.cover} alt="" fill sizes="100vw" className="brief-to-piece-cover" />}
        {showAmbient && <video key={piece.ambient} ref={backdrop} src={piece.ambient} poster={piece.cover}
          className="brief-to-piece-cover" muted loop playsInline preload="none" aria-hidden="true" />}
        <div className="brief-to-piece-scrim" />
        <div className="brief-to-piece-inner brief-to-piece-screening-inner">
          <div className="brief-to-piece-controls">
            <div role="tablist" aria-label={c.process} className="brief-to-piece-stages" onKeyDown={event => {
              const next = tabDestination(event, currentStageIndex, piece.stages.length);
              if (next == null) return;
              event.preventDefault();
              selectStage(next);
              stageTabs.current[next]?.focus();
            }}>
              {piece.stages.map((item, index) => <button key={item.stage} ref={node => { stageTabs.current[index] = node; }} id={`${id}-stage-${index}`}
                type="button" role="tab" aria-selected={index === currentStageIndex} aria-controls={stagePanelId}
                tabIndex={index === currentStageIndex ? 0 : -1} onClick={() => selectStage(index)}>{c.stages[item.stage]}</button>)}
            </div>
            {showAmbient && <button type="button" className="brief-to-piece-motion" disabled={playing}
              onClick={() => setBackgroundPaused(!backgroundPaused)} aria-label={backgroundPaused ? c.resume : c.pause} title={backgroundPaused ? c.resume : c.pause}>
              {backgroundPaused ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
            </button>}
          </div>

          <div id={stagePanelId} role="tabpanel" aria-labelledby={`${id}-stage-${currentStageIndex}`} data-stage={stage.stage} data-cinematic={cinematic || undefined} className="brief-to-piece-panel">
            <div className="brief-to-piece-story">
              <div key={`${piece.slug}-${stage.stage}`} className="brief-to-piece-reveal">
                <h4>{(stage.headline ?? piece.title)[language]}</h4>
                {!cinematic && <p className="brief-to-piece-credit">{stage.label[language]} · {c.who[stage.who]}</p>}
                <p className="brief-to-piece-summary">{stage.summary[language]}</p>
                {stage.beats && <ol className="brief-to-piece-beats">
                  {stage.beats.map(({ time, action }) => <li key={time}><span>{time}</span>{action[language]}</li>)}
                </ol>}
              </div>
              <div className="brief-to-piece-navigation">
                <button type="button" disabled={currentStageIndex === 0} onClick={() => step(currentStageIndex - 1)}><ArrowLeft size={16} aria-hidden />{c.previous}</button>
                <button type="button" disabled={currentStageIndex === piece.stages.length - 1} onClick={() => step(currentStageIndex + 1)}>{c.next}<ArrowRight size={16} aria-hidden /></button>
              </div>
            </div>

            <figure className="brief-to-piece-artwork" data-tall={tallMedia || undefined}>
              <div className="brief-to-piece-preview" key={stage.image.src}>
                {playing && media ? <video key={media.src} ref={player} src={media.src} poster={media.poster} playsInline autoPlay controls preload="metadata"
                  aria-label={media.label[language]} style={{ aspectRatio: videoRatio }} tabIndex={0} /> : <>
                  <Image src={stage.image.src} alt={stage.image.alt[language]} width={artworkWidth} height={artworkHeight}
                    sizes={cinematic ? "(min-width: 768px) 51vw, 90vw" : "(min-width: 768px) 26rem, calc(100vw - 3.5rem)"} unoptimized={!artworkIsFile} />
                  {artworkIsFile && <a href={stage.image.src} target="_blank" rel="noopener noreferrer" className="brief-to-piece-open-artwork"
                    aria-label={c.artwork} title={c.artwork}><ArrowUpRight size={17} aria-hidden /></a>}
                </>}
              </div>
              {media && <figcaption>
                <span>{media.label[language]}</span>
                <button ref={watchButton} type="button" className="brief-to-piece-watch" onClick={() => {
                  if (!playing) setPlaying(true);
                  else {
                    setPlaying(false);
                    watchButton.current?.focus({ preventScroll: true });
                  }
                }}>
                  {playing ? c.close : <><Play size={16} aria-hidden />{watchText} <span>{media.duration} s</span></>}
                </button>
              </figcaption>}
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
