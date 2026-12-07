import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CampanasDocument } from "./_components/CampanasDocument";

export const metadata: Metadata = { ...pageMetadata("campanas", "es"), robots: { index: false, follow: true } };
export default function CampanasPage() { return <CampanasDocument language="es" />; }
