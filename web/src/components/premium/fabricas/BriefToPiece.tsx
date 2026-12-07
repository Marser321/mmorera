"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { BriefToPieceItem, BriefToPieceStageId, BriefToPieceWho } from "@/types/briefToPiece";

const copy = {
  es: {
    stages: { brief: "Brief", guion: "Guion", arte: "Arte", revision: "Revisión humana", final: "Pieza final" },
    who: { ia: "IA", persona: "Persona", herramienta: "Herramienta" },
    title: "Del brief a la pieza", examples: "Elegir un ejemplo", process: "Etapas de producción", artwork: "Abrir la lámina",
    previous: "Anterior", next: "Siguiente",
  },
  en: {
    stages: { brief: "Brief", guion: "Script", arte: "Art", revision: "Human review", final: "Final piece" },
    who: { ia: "AI", persona: "Person", herramienta: "Tool" },
    title: "From brief to finished piece", examples: "Choose an example", process: "Production stages", artwork: "Open the artwork",
    previous: "Previous", next: "Next",
  },
} satisfies Record<"es" | "en", { stages: Record<BriefToPieceStageId, string>; who: Record<BriefToPieceWho, string>; title: string; examples: string; process: string; artwork: string; previous: string; next: string }>;

export interface BriefToPieceProps {
  pieces: BriefToPieceItem[];
  language: "es" | "en";
  label?: string;
  demo?: boolean;
}

/** Comparar etapas no necesita una transición: cada cambio es inmediato en ambos modos. */
export function BriefToPiece({ pieces, language, label, demo = false }: BriefToPieceProps) {
  const [pieceIndex, setPieceIndex] = useState(0);
  const [stageIndex, setStageIndex] = useState(0);
  const pieceTabs = useRef<(HTMLButtonElement | null)[]>([]);
  const stageTabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const c = copy[language];
  const currentPieceIndex = Math.min(pieceIndex, Math.max(0, pieces.length - 1));
  const piece = pieces[currentPieceIndex];
  const currentStageIndex = Math.min(stageIndex, Math.max(0, (piece?.stages.length ?? 0) - 1));
  const stage = piece?.stages[currentStageIndex];
  if (!piece || !stage) return null;
  const titleId = `${id}-title`;
  const piecePanelId = `${id}-piece-panel`;
  const stagePanelId = `${id}-stage-panel`;

  function selectPiece(index: number, focus = false) {
    setPieceIndex(index);
    setStageIndex(0);
    if (focus) pieceTabs.current[index]?.focus();
  }
  function selectStage(index: number, focus = false) {
    const next = Math.max(0, Math.min(index, piece.stages.length - 1));
    setStageIndex(next);
    if (focus) stageTabs.current[next]?.focus();
  }
  function step(delta: number) {
    const next = currentStageIndex + delta;
    selectStage(next, next === 0 || next === piece.stages.length - 1);
  }
  function navigateStages(event: KeyboardEvent<HTMLDivElement>) {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    selectStage(event.key === "Home" ? 0 : event.key === "End" ? piece.stages.length - 1 : currentStageIndex + (event.key === "ArrowRight" ? 1 : -1), true);
  }

  return <section data-brief-to-piece aria-labelledby={titleId} className="brief-to-piece-section">
    <header className="brief-to-piece-inner brief-to-piece-heading">
      <h3 id={titleId}>{c.title}</h3>
      {demo && <span className="brief-to-piece-credit">Demo</span>}
      {pieces.length > 1 && <div role="tablist" aria-label={label || c.examples} className="brief-to-piece-examples" onKeyDown={event => {
        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        const next = event.key === "Home" ? 0 : event.key === "End" ? pieces.length - 1 : (currentPieceIndex + (event.key === "ArrowRight" ? 1 : -1) + pieces.length) % pieces.length;
        selectPiece(next, true);
      }}>
        {pieces.map((item, index) => <button key={item.slug} ref={node => { pieceTabs.current[index] = node; }} id={`${id}-piece-${index}`} type="button" role="tab" aria-selected={index === currentPieceIndex} aria-controls={piecePanelId} tabIndex={index === currentPieceIndex ? 0 : -1} onClick={() => selectPiece(index)}>{item.title[language]}</button>)}
      </div>}
    </header>

    <div id={piecePanelId} role={pieces.length > 1 ? "tabpanel" : undefined} aria-labelledby={pieces.length > 1 ? `${id}-piece-${currentPieceIndex}` : titleId} className="brief-to-piece-screening">
      {piece.cover && <Image src={piece.cover} alt="" fill sizes="100vw" className="brief-to-piece-cover" />}
      <div className="brief-to-piece-scrim" />
      <div className="brief-to-piece-inner brief-to-piece-screening-inner">
        <div role="tablist" aria-label={c.process} className="brief-to-piece-stages" onKeyDown={navigateStages}>
          {piece.stages.map((item, index) => <button key={item.stage} ref={node => { stageTabs.current[index] = node; }} id={`${id}-stage-${index}`} type="button" role="tab" aria-selected={index === currentStageIndex} aria-controls={stagePanelId} tabIndex={index === currentStageIndex ? 0 : -1} onClick={() => selectStage(index)}>{c.stages[item.stage]}</button>)}
        </div>
        <div id={stagePanelId} role="tabpanel" aria-labelledby={`${id}-stage-${currentStageIndex}`} data-stage={stage.stage} className="brief-to-piece-panel">
          <div>
            <h4>{piece.title[language]}</h4>
            <p className="brief-to-piece-credit">{stage.label[language]} · {c.who[stage.who]}</p>
            <p className="brief-to-piece-summary">{stage.summary[language]}</p>
            <div className="brief-to-piece-navigation">
              <button type="button" disabled={currentStageIndex === 0} onClick={() => step(-1)}><ArrowLeft size={16} aria-hidden />{c.previous}</button>
              <button type="button" disabled={currentStageIndex === piece.stages.length - 1} onClick={() => step(1)}>{c.next}<ArrowRight size={16} aria-hidden /></button>
            </div>
          </div>
          <figure className="brief-to-piece-artwork">
            <Image src={stage.image.src} alt={stage.image.alt[language]} fill sizes="(min-width: 768px) 27rem, 90vw" unoptimized={stage.image.src.startsWith("data:")} />
            {!stage.image.src.startsWith("data:") && <a href={stage.image.src} target="_blank" rel="noopener noreferrer" className="brief-to-piece-open-artwork" aria-label={c.artwork} title={c.artwork}><ArrowUpRight size={17} aria-hidden /></a>}
          </figure>
        </div>
      </div>
    </div>
  </section>;
}
