import type { LocalizedText } from "./site";

/** Contrato de «Del brief a la pieza» (M3, brief T08): datos en src/data/briefToPiece.ts. */
export type BriefToPieceStageId = "brief" | "guion" | "arte" | "revision" | "final";
export type BriefToPieceWho = "ia" | "persona" | "herramienta";

export interface BriefToPieceVideo {
  src: string;
  poster: string;
  duration: number;
  label: LocalizedText;
  format?: "landscape";
  aspectRatio?: number;
}

export interface BriefToPieceStage {
  stage: BriefToPieceStageId;
  who: BriefToPieceWho;
  label: LocalizedText;
  summary: LocalizedText;
  headline?: LocalizedText;
  beats?: { time: string; action: LocalizedText }[];
  image: { src: string; alt: LocalizedText; width?: number; height?: number };
  video?: BriefToPieceVideo;
}

export interface BriefToPieceItem {
  slug: string;
  title: LocalizedText;
  cover?: string;
  ambient?: string;
  category?: LocalizedText;
  reel?: BriefToPieceVideo & { description: LocalizedText };
  stages: BriefToPieceStage[];
}

export type BriefToPieceData = BriefToPieceItem[];

/** Una pieza de la galería «Video y contenido con IA» (T09): datos en src/data/videoGallery.ts. */
export interface VideoGalleryEntry {
  slug: string;
  group: "fabrica" | "te-cargo" | "sobremesa" | "gimnasios" | "clinicas";
  title: LocalizedText;
  src: string | LocalizedText;
  poster: string | LocalizedText;
  format?: "portrait" | "landscape";
  captions?: string;
  landscape?: { src: string | LocalizedText; poster: string | LocalizedText; duration?: number; captions?: string };
  /** Duración en segundos. */
  duration: number;
  tools: LocalizedText;
  /** Rótulo honesto: muestra, spec o trabajo no hecho para un cliente. */
  label: LocalizedText;
}
