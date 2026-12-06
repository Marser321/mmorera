/** Casa Bruma, film de Sobremesa: el recorrido de la web en escritorio y el reel autorizado en móvil. */
export const HERO_STAGE = {
  slug: "sobremesa",
  title: "Sobremesa",
  restaurant: "Casa Bruma",
  aspect: {
    desktop: {
      video: "/portfolio/sobremesa/teaser.mp4",
      poster: "/portfolio/sobremesa/poster.webp",
    },
    mobile: {
      video: "/portfolio/sobremesa/teaser-mobile.mp4",
      poster: "/portfolio/sobremesa/poster-mobile.webp",
    },
  },
} as const;
