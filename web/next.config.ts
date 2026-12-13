import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

// Herramientas internas (Radar/Backstage de contenido, portfolio-preview) viven
// en archivos `*.dev.tsx`: solo existen con `next dev`, nunca en el build público.
const PAGE_EXTENSIONS = ["tsx", "ts", "jsx", "js"];

// Política de contenido. Las páginas son estáticas y Next escribe scripts en línea,
// así que no se pueden usar nonces y `script-src` necesita 'unsafe-inline'. Lo que
// sí frena: código y recursos de otros dominios, el secuestro del <base>, los
// formularios hacia afuera y que otra web meta el sitio en un marco. Los iframes
// son las demos de los casos, que viven en dominios de cada proyecto.
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "media-src 'self' blob:",
  "connect-src 'self'",
  "frame-src 'self' https:",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

// Las propuestas (/p/<slug>) pueden traer la imagen de la demo o una captura
// del hallazgo desde otro dominio: ahí, y solo ahí, se aceptan imágenes https.
const CONTENT_SECURITY_POLICY_PROPUESTAS = CONTENT_SECURITY_POLICY.replace("img-src 'self' data: blob:", "img-src 'self' data: blob: https:");

const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CONTENT_SECURITY_POLICY },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
];

const createConfig = (phase: string): NextConfig => ({
  pageExtensions: phase === PHASE_DEVELOPMENT_SERVER ? ["dev.tsx", ...PAGE_EXTENSIONS] : PAGE_EXTENSIONS,
  serverExternalPackages: ['@insforge/sdk', '@insforge/shared-schemas'],
  allowedDevOrigins: ['127.0.0.1'],
  images: {
    contentDispositionType: 'inline',
    // AppleDouble sidecars on external macOS volumes can poison Next's disk
    // image cache. Native browser loading keeps local media reliable and lazy.
    unoptimized: true,
  },
  // Solo en producción: `next dev` necesita eval y sockets para la recarga en caliente.
  async headers() {
    if (phase === PHASE_DEVELOPMENT_SERVER) return [];
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      // Va después: para la misma clave, Next se queda con la última que coincide.
      { source: "/p/:slug", headers: [{ key: "Content-Security-Policy", value: CONTENT_SECURITY_POLICY_PROPUESTAS }] },
    ];
  },
  async redirects() {
    return [
      // El CV vive dentro de «Sobre mí», debajo de la película de autor (1/11).
      { source: "/cv", destination: "/sobre-mi#cv", permanent: false },
      // Enlaces cortos de las demos: /demo/<negocio>, /clinica/<negocio> y /oficio/<negocio> son los personales.
      { source: "/demo", destination: "/demos/gimnasios", permanent: false },
      { source: "/oficio", destination: "/casos-de-exito/oficio", permanent: false },
      { source: "/clinica", destination: "/demos/consulta", permanent: false },
      { source: "/en/cv", destination: "/en/sobre-mi#cv", permanent: false },
      // Los casos hechos para AD Media Solution, América Trámites (12/12, central #122) y Cana Vacations (13/12) salieron del sitio: sus enlaces van al índice.
      ...["ad-media-solution", "america-tramites", "cana-vacations", "fenix-medical-center", "lb-elite-wash-detail", "mr-studio-tattoo", "rangel-oviedo-group", "truckers-choice"].flatMap((slug) => [
        { source: `/casos-de-exito/${slug}`, destination: "/casos-de-exito", permanent: false },
        { source: `/en/casos-de-exito/${slug}`, destination: "/en/casos-de-exito", permanent: false },
      ]),
      {
        source: "/casos-de-exito/booking-barberia",
        destination: "/casos-de-exito/new-brothers-barberia",
        permanent: true,
      },
      {
        source: "/en/casos-de-exito/booking-barberia",
        destination: "/en/casos-de-exito/new-brothers-barberia",
        permanent: true,
      },
    ];
  },
});

export default createConfig;
