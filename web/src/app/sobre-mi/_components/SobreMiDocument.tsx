import { LogoOvertureSection } from "@/components/films/LogoOvertureSection";
import { AuthorManifestoScene } from "@/components/premium/AuthorManifestoScene";
import { CvDocument } from "@/app/cv/_components/CvDocument";
import { ABOUT_MANIFESTO } from "@/data/branchPages";

const TITLE = {
  es: "El estudio de Mario Morera",
  en: "The studio, led by Mario Morera",
};

/**
 * /sobre-mi: la entrada del monograma, la película de autor (Crear, construir,
 * escalar) y el CV abajo (#cv). Recupera la cinemática que salió del home
 * (T21) en su propia página, como pidió Mario el 1/11.
 */
export function SobreMiDocument({ language }: { language: "es" | "en" }) {
  return <main id="contenido-principal" lang={language} tabIndex={-1} className="bg-background pt-16 focus:outline-none sm:pt-20">
    <div className="mx-auto max-w-[1280px] px-5 pb-4 pt-14 sm:px-8 lg:px-12">
      <h1 className="max-w-[18ch] text-balance text-[clamp(2.6rem,6vw,5.5rem)] font-medium leading-[1.03] tracking-[-0.04em]">{TITLE[language]}</h1>
      <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-foreground/75">
        {language === "es" ? "En la primera charla me contás cómo trabaja tu equipo. Con eso diseño una primera versión que podés probar con un caso de tu negocio." : "Our first conversation starts with how your team works. I use that to design a first version you can try with an example from your business."}
      </p>
    </div>
    <AuthorManifestoScene language={language} copy={ABOUT_MANIFESTO[language]} />
    <LogoOvertureSection />
    <CvDocument language={language} embedded />
  </main>;
}
