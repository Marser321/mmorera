import { ArrowUpRight } from "lucide-react";
import styles from "./ClinicasEnEscena.module.css";

const clinics = [
  {
    name: "Clínica Áurea",
    file: "clinica-aurea",
    href: "https://clinica.mmorera.agency/",
    description: {
      es: "Medicina estética. De la llegada a la valoración, con el recorrido de una paciente de ejemplo.",
      en: "Aesthetic medicine. Follow a sample patient from arrival to consultation.",
    },
  },
  {
    name: "Dental Norte",
    file: "dental-norte",
    href: "https://dental.mmorera.agency/",
    description: {
      es: "Odontología. Del primer encuentro en el consultorio al plan de tratamiento.",
      en: "Dentistry. From the first visit to a treatment plan.",
    },
  },
] as const;

export function ClinicasEnEscena({ language = "es" }: { language?: "es" | "en" }) {
  const es = language === "es";
  return (
    <section id="clinicas-en-escena" className={styles.section} aria-labelledby="clinicas-en-escena-title">
      <h2 id="clinicas-en-escena-title">{es ? "Dos clínicas, dos recorridos." : "Two clinics, two journeys."}</h2>
      <div className={styles.films}>
        {clinics.map((clinic) => {
          const base = `/portfolio/oficio/cine/${clinic.file}`;
          return (
            <article key={clinic.file} className={styles.film}>
              <video
                src={`${base}.mp4`}
                poster={`${base}.webp`}
                controls
                playsInline
                preload="none"
                aria-label={es ? `Cinemática de ${clinic.name}` : `${clinic.name} film`}
              />
              <h3>{clinic.name}</h3>
              <p>{clinic.description[language]}</p>
              <a href={clinic.href} target="_blank" rel="noopener noreferrer">
                {es ? `Explorar la web de ${clinic.name}` : `Explore the ${clinic.name} website`}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}
