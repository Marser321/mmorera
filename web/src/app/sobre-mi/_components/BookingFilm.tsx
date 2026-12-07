"use client";

import { useRef } from "react";

const FILM = "/profile/estudio/reserva";

const COPY = {
  es: {
    title: "Un turno se ocupa. La reserva sigue.",
    description: "Así pruebo una agenda. Si dos personas eligen la misma hora, la segunda puede elegir otro turno con los datos que ya cargó.",
    transcript: "Leer el guion",
    steps: [
      "Pongo a prueba dos reservas a las 10:00. En la primera versión, las dos se confirman.",
      "Un modelo propone revisar el horario. Otro detecta que ambas solicitudes pueden leerlo como libre a la vez.",
      "Hago la comprobación al guardar. Si el turno se ocupa, la agenda ofrece el siguiente horario y conserva los datos.",
      "En el teléfono aparecen las 10:30. Confirmo con el mismo formulario. La reserva sigue.",
    ],
  },
  en: {
    title: "A slot fills up. The booking goes on.",
    description: "Here’s how I test a booking system. If two people choose the same time, the second can pick another slot with the details they already entered.",
    transcript: "Read the script",
    steps: [
      "I test two bookings for 10:00. The first version confirms both.",
      "One model suggests checking the slot. Another spots that both requests can see it as free at the same time.",
      "I check the slot when saving. If it is taken, the system offers the next time and keeps the details.",
      "The phone offers 10:30. I confirm with the same form. The booking goes on.",
    ],
  },
} as const;

export function BookingFilm({ language }: { language: keyof typeof COPY }) {
  const copy = COPY[language];
  const initialCaptionLanguage = useRef<string | null>(null);

  return (
    <section id="la-reserva-sigue" aria-labelledby="booking-film-title" className="mx-auto w-full max-w-[1280px] px-5 pb-16 pt-10 sm:px-8 sm:pb-20 lg:px-12">
      <div className="mb-6 grid items-end gap-4 md:grid-cols-[1.3fr_1fr] md:gap-10">
        <h2 id="booking-film-title" className="max-w-[19ch] text-balance text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-4xl">
          {copy.title}
        </h2>
        <p className="max-w-[47ch] text-pretty leading-relaxed text-foreground/75 md:justify-self-end">
          {copy.description}
        </p>
      </div>
      <video
        aria-labelledby="booking-film-title"
        className="block aspect-[4/5] w-full rounded-xl border border-foreground/15 bg-[#141511] object-cover [object-position:72%_center] sm:aspect-video"
        controls
        playsInline
        onPlay={(event) => {
          const captions = event.currentTarget.textTracks[0];
          if (captions && initialCaptionLanguage.current !== language) {
            captions.mode = "showing";
            initialCaptionLanguage.current = language;
          }
        }}
        preload="none"
        poster={`${FILM}/portada.webp`}
      >
        <source media="(max-width: 639px)" src={`${FILM}/movil.mp4`} type="video/mp4" />
        <source src={`${FILM}/estudio.mp4`} type="video/mp4" />
        <track kind="subtitles" src={`${FILM}/guion.${language}.vtt`} srcLang={language} label={language === "es" ? "Español" : "English"} default />
      </video>
      <details className="mt-4 max-w-[66ch] text-sm text-foreground/75">
        <summary className="w-fit cursor-pointer py-2 font-medium text-foreground underline underline-offset-4">
          {copy.transcript}
        </summary>
        <ol className="mt-2 list-decimal space-y-2 pl-5 leading-relaxed">
          {copy.steps.map((step) => <li key={step}>{step}</li>)}
        </ol>
      </details>
    </section>
  );
}
