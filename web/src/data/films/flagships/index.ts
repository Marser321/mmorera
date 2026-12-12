import { AT_CHAPTERS, AT_DURATION, AT_SCENES } from "./americaTramites";
import { AUTOHUB_CHAPTERS, AUTOHUB_DURATION, AUTOHUB_SCENES } from "./autohub360";
import { DOGE_CHAPTERS, DOGE_DURATION, DOGE_SCENES } from "./dogeSm";
import { EVO_CHAPTERS, EVO_DURATION, EVO_SCENES } from "./evowrap";
import { HUB_PROFESIONAL_CHAPTERS, HUB_PROFESIONAL_DURATION, HUB_PROFESIONAL_SCENES } from "./hubProfesional";
import { LNB_CHAPTERS, LNB_DURATION, LNB_SCENES } from "./lnbSaas";
import { NB_CHAPTERS, NB_DURATION, NB_SCENES } from "./newBrothers";
import { PUNTA_CHAPTERS, PUNTA_DURATION, PUNTA_SCENES } from "./punta360";
import type { FlagshipFilm } from "./types";

/**
 * Films insignia: guiones propios por cliente (no la plantilla genérica).
 * Solo datos puros: la composición Remotion vive en components/films y se
 * carga recién cuando el film se monta (cada página baja solo el suyo).
 */
export const FLAGSHIP_FILMS: Record<string, FlagshipFilm> = {
  "america-tramites": { slug: "america-tramites", scenes: [...AT_SCENES], durationInFrames: AT_DURATION, chapters: AT_CHAPTERS },
  "autohub-360": { slug: "autohub-360", scenes: [...AUTOHUB_SCENES], durationInFrames: AUTOHUB_DURATION, chapters: [...AUTOHUB_CHAPTERS] },
  "doge-sm": { slug: "doge-sm", scenes: [...DOGE_SCENES], durationInFrames: DOGE_DURATION, chapters: [...DOGE_CHAPTERS] },
  evowrap: { slug: "evowrap", scenes: [...EVO_SCENES], durationInFrames: EVO_DURATION, chapters: EVO_CHAPTERS },
  "hub-profesional-ai": { slug: "hub-profesional-ai", scenes: [...HUB_PROFESIONAL_SCENES], durationInFrames: HUB_PROFESIONAL_DURATION, chapters: [...HUB_PROFESIONAL_CHAPTERS] },
  "lnb-saas": { slug: "lnb-saas", scenes: [...LNB_SCENES], durationInFrames: LNB_DURATION, chapters: [...LNB_CHAPTERS] },
  "new-brothers-barberia": { slug: "new-brothers-barberia", scenes: [...NB_SCENES], durationInFrames: NB_DURATION, chapters: NB_CHAPTERS },
  "punta-360": { slug: "punta-360", scenes: [...PUNTA_SCENES], durationInFrames: PUNTA_DURATION, chapters: [...PUNTA_CHAPTERS] },
};

export function getFlagshipFilm(slug: string): FlagshipFilm | undefined {
  return FLAGSHIP_FILMS[slug];
}
