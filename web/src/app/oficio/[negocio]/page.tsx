import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RUBROS } from "@/data/demos";
import { DemoRubroExperience } from "@/components/demos/DemoRubroExperience";
import { negocioDeRuta } from "@/lib/negocioDeRuta";

export async function generateMetadata({ params }: { params: Promise<{ negocio: string }> }): Promise<Metadata> {
  const { negocio } = await params;
  const datos = negocioDeRuta(negocio);
  if (!datos) return {};
  const rubro = RUBROS.salones;
  const title = `Oficio para ${datos.nombre}`;
  return {
    title,
    description: rubro.bajada,
    robots: { index: false, follow: false },
    alternates: { canonical: "/demos/salones" },
    openGraph: {
      type: "website",
      url: `/oficio/${datos.slug}`,
      title: `${title} — Mario Morera`,
      description: rubro.bajada,
      images: [{ url: "/oficio/og.jpg", width: 1200, height: 630, alt: rubro.titulo }],
    },
    twitter: { card: "summary_large_image", title, description: rubro.bajada, images: ["/oficio/og.jpg"] },
  };
}

export default async function OficioNegocioPage({ params }: { params: Promise<{ negocio: string }> }) {
  const { negocio } = await params;
  const datos = negocioDeRuta(negocio);
  if (!datos) notFound();
  return <DemoRubroExperience rubro={RUBROS.salones} negocio={datos} />;
}
