/**
 * Casos con film insignia. Lista liviana (sin guiones ni copia) para que la
 * navegación pueda marcarlos sin cargar los datos de cada film; el test de
 * flagships exige que coincida con FLAGSHIP_FILMS.
 */
export const FLAGSHIP_SLUGS = [
  "america-tramites",
  "autohub-360",
  "doge-sm",
  "evowrap",
  "hub-profesional-ai",
  "lnb-saas",
  "new-brothers-barberia",
  "punta-360",
] as const;

export function hasFlagshipFilm(slug: string) {
  return (FLAGSHIP_SLUGS as readonly string[]).includes(slug);
}

export type FlagshipSlug = (typeof FLAGSHIP_SLUGS)[number];
export type StillKind = "og" | "hero";

/**
 * Cuadros fijos de cada film, congelados por `scripts/build-film-stills.ts`:
 * `og`, la apertura con la marca y su frase, para compartir el caso; `hero`,
 * la escena protagonista, para el índice de proyectos del home.
 */
export const FLAGSHIP_STILLS: Record<FlagshipSlug, Record<StillKind, number>> = {
  "america-tramites": { og: 215, hero: 750 },
  "autohub-360": { og: 250, hero: 650 },
  "doge-sm": { og: 215, hero: 750 },
  evowrap: { og: 215, hero: 900 },
  "hub-profesional-ai": { og: 192, hero: 750 },
  "lnb-saas": { og: 192, hero: 825 },
  "new-brothers-barberia": { og: 215, hero: 1300 },
  "punta-360": { og: 192, hero: 825 },
};

/** Duración de cada film en segundos, para las tarjetas (el test la ata a FLAGSHIP_FILMS). */
export const FLAGSHIP_SECONDS: Record<FlagshipSlug, number> = {
  "america-tramites": 72.5,
  "autohub-360": 74.5,
  "doge-sm": 71.5,
  evowrap: 75.5,
  "hub-profesional-ai": 71.5,
  "lnb-saas": 71.5,
  "new-brothers-barberia": 77,
  "punta-360": 71.5,
};

/** Duración del film como en un reproductor (79,5 s → "1:20"); undefined si el caso no tiene film. */
export function flagshipRuntime(slug: string) {
  if (!hasFlagshipFilm(slug)) return undefined;
  const total = Math.round(FLAGSHIP_SECONDS[slug as FlagshipSlug]);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

export const STILL_SIZE: Record<StillKind, { w: number; h: number }> = { og: { w: 1200, h: 630 }, hero: { w: 1600, h: 900 } };

export function flagshipStill(slug: string, kind: StillKind, language: "es" | "en") {
  return hasFlagshipFilm(slug) ? `/portfolio/films/${slug}/${kind}-${language}.jpg` : undefined;
}
