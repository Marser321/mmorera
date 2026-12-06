import type { LocalizedText } from "@/types/site";
import type { ServicePageContent } from "@/types/servicePage";
import { SERVICE_SOLUTIONS } from "./solutionsData";

const t = (es: string, en: string): LocalizedText => ({ es, en });

/**
 * Textos de las páginas de servicio (brief docs/triada/briefs/T27-servicios.md).
 * Secuencia común: qué resuelve → para quién → cómo funciona → prueba →
 * cómo se contrata → hablemos. Lo interactivo (films) entra como slot.
 */

/** Los mismos 3 pasos del tramo «Cómo trabajo» del home (brief T20 §4). */
const HIRING: ServicePageContent["hiring"] = {
  title: t("Cómo trabajamos", "How we work"),
  steps: [
    {
      title: t("Diagnóstico", "Diagnosis"),
      body: t(
        "Me mostrás cómo trabaja tu equipo. Elegimos el primer problema que vale la pena resolver y acordamos cómo vas a probar la solución.",
        "You show me how your team works. We agree on the first problem worth solving and how you will test the solution."
      ),
    },
    {
      title: t("Construcción", "Build"),
      body: t(
        "Probás el sistema con situaciones de tu negocio. Ajustamos juntos lo que tu equipo necesita para usarlo todos los días.",
        "You try the system on situations from your business. Together we refine what your team needs to use it every day."
      ),
    },
    {
      title: t("Traspaso y mantenimiento", "Handover and maintenance"),
      body: t(
        "Tu equipo recibe el sistema, las cuentas a tu nombre y una guía de uso. También podés contar conmigo para el mantenimiento.",
        "Your team receives the working system, accounts in your name and a user guide. I can also look after maintenance."
      ),
    },
  ],
  price: t("El alcance y el precio se definen después del diagnóstico.", "Scope and price are set after the diagnosis."),
};

const AUDIENCE_TITLE = t("Para quién es", "Who it's for");

/** Los entregables viven en solutionsData (una sola fuente); el home ya no los muestra en Webs y CRM (T39). */
const deliverablesOf = (id: string): ServicePageContent["deliverables"] => ({
  title: t("Qué incluye", "What's included"),
  items: SERVICE_SOLUTIONS.find((service) => service.id === id)?.deliverables ?? [],
});

export const SERVICE_PAGES = {
  /** /sistemas → «Automatización y CRM». El film de apertura trae su propio título. */
  sistemas: {
    hero: {
      eyebrow: t("Automatización y CRM", "Automation & CRM"),
      title: t("Que ninguna consulta quede sin seguimiento.", "So no enquiry goes without follow-up."),
      body: t(
        "Conecto tus formularios, tu agenda, WhatsApp y tu CRM para que cada consulta entre ordenada, le llegue a quien corresponde y el seguimiento salga solo.",
        "I connect your forms, calendar, WhatsApp and CRM so every enquiry comes in organized, reaches the right person and the follow-up goes out on its own."
      ),
      cta: { label: t("Hablemos de tu proceso", "Let's talk about your process") },
    },
    audience: {
      title: AUDIENCE_TITLE,
      for: t(
        "Negocios que reciben consultas por varios canales y hoy las ordenan a mano.",
        "Businesses that get enquiries across several channels and sort them by hand today."
      ),
      notFor: t(
        "Si recibes pocas consultas por semana y las respondes sin problema, todavía no lo necesitas.",
        "If you get a few enquiries a week and answer them easily, you don't need this yet."
      ),
    },
    deliverables: deliverablesOf("crm-automation"),
    // Las herramientas y la arquitectura bajan a «Cómo lo construyo» (#como-lo-construyo, C3/C4).
    proof: {
      title: t("Sistemas en funcionamiento", "Systems in use"),
      slugs: ["oficio", "te-cargo", "gimnasio-premium", "lb-elite-wash-detail", "new-brothers-barberia", "fenix-medical-center"],
    },
    hiring: HIRING,
    closing: {
      title: t(
        "El sistema correcto se nota porque el trabajo deja de romperse entre herramientas.",
        "The right system shows when work stops breaking between tools."
      ),
      cta: { label: t("Hablemos de tu caso", "Let's talk about your case") },
    },
  },
  /** /estudio → «Webs y landings». El slot muestra films de casos de web. */
  estudio: {
    hero: {
      eyebrow: t("Webs y landings", "Websites & landing pages"),
      title: t("Una web que explica lo que haces y hace que te escriban.", "A website that explains what you do and gets people to reach out."),
      body: t(
        "Diseño y programo sitios y landings a medida: claros, rápidos en el teléfono, en dos idiomas si hace falta y fáciles de actualizar. Lo diseño y lo programo yo.",
        "I design and build custom websites and landing pages: clear, fast on the phone, bilingual when needed and easy to update. I design it and I build it."
      ),
      cta: { label: t("Hablemos de tu web", "Let's talk about your website") },
    },
    audience: {
      title: AUDIENCE_TITLE,
      for: t(
        "Negocios que reciben consultas y pierden ventas porque su web no explica lo que hacen.",
        "Businesses that get enquiries but lose sales because their site doesn't explain what they do."
      ),
      notFor: t(
        "Si tu web ya te trae consultas y solo quieres cambiar algunos textos, no hace falta rehacerla.",
        "If your site already brings you enquiries and you only want to change some copy, there's no need to rebuild it."
      ),
    },
    deliverables: deliverablesOf("web-ecommerce"),
    tools: t(
      "Con Next.js, TypeScript y Tailwind, y un CMS cuando necesitas actualizar el contenido.",
      "With Next.js, TypeScript and Tailwind, plus a CMS when you need to update content."
    ),
    howItWorks: {
      title: t("Cada caso, contado como un film", "Each case, told as a film"),
      body: t(
        "El sitio real de cada cliente y cómo se resolvió, en poco más de un minuto.",
        "Each client's live site and how it was solved, in just over a minute."
      ),
    },
    proof: {
      title: t("Webs que ya construí", "Websites I've already built"),
      slugs: ["sobremesa", "oficio", "lb-elite-wash-detail", "mr-studio-tattoo", "truckers-choice", "fenix-medical-center", "rangel-oviedo-group", "vespera"],
    },
    hiring: HIRING,
    closing: {
      title: t("¿Tu web explica bien lo que haces?", "Does your website explain what you do?"),
      cta: { label: t("Hablemos de tu web", "Let's talk about your website") },
    },
  },
  /** /fabricas → «Contenido con IA» (T08, D11). El slot muestra «Del brief a la pieza» (T33) y la galería (T09). */
  fabricas: {
    hero: {
      eyebrow: t("Contenido con IA", "AI content"),
      title: t("Contenido constante para tu marca, con tu criterio en cada pieza.", "Steady content for your brand, with your judgment in every piece."),
      body: t(
        "Armo sistemas que convierten un brief en posts, carruseles y videos: modelos de lenguaje, imagen generada y edición por código, con una persona que revisa cada pieza antes de publicarla. Es el mismo sistema con el que hago mi propio contenido.",
        "I build systems that turn a brief into posts, carousels and videos: language models, generated images and code-based editing, with a person reviewing every piece before it's published. It's the same system I use for my own content."
      ),
      cta: { label: t("Hablemos de tu contenido", "Let's talk about your content") },
    },
    audience: {
      title: AUDIENCE_TITLE,
      for: t(
        "Marcas y equipos de marketing que necesitan publicar con constancia sin bajar la calidad.",
        "Brands and marketing teams that need to publish consistently without lowering the quality."
      ),
      notFor: t(
        "Si buscas cientos de videos baratos por semana, esto no es para ti: aquí cada pieza pasa por una revisión.",
        "If you're after hundreds of cheap videos a week, this isn't for you: here every piece gets reviewed."
      ),
    },
    deliverables: deliverablesOf("ai-software"),
    tools: t(
      "Con Claude para el texto, imagen generada sin texto para las placas y Remotion para componer y animar por código.",
      "With Claude for the copy, text-free generated images for the backgrounds and Remotion to compose and animate in code."
    ),
    howItWorks: {
      title: t("Del brief a la pieza", "From brief to piece"),
      body: t(
        "Así se hizo una pieza real de mi propio contenido, etapa por etapa: qué hizo la IA y qué decidió una persona.",
        "How a real piece of my own content was made, stage by stage: what the AI did and what a person decided."
      ),
    },
    hiring: HIRING,
    closing: {
      title: t("¿Quieres publicar con constancia sin perder tu voz?", "Want to publish consistently without losing your voice?"),
      cta: { label: t("Hablemos de tu contenido", "Let's talk about your content") },
    },
  },
  /** /campanas → «Campañas con IA» (T54). El slot muestra la cinemática, el reparto del trabajo y lo nuevo. */
  campanas: {
    hero: {
      eyebrow: t("Campañas con IA", "AI campaigns"),
      title: t("Toda tu cuenta de anuncios, con una persona que decide.", "Your whole ad account, with a person making the calls."),
      body: t(
        "Llevo tus campañas de Meta, Google y otras plataformas con IA que lee la cuenta y arma los reportes en segundos. Lo que cambia es el tiempo: las decisiones importantes las sigue tomando una persona que conoce tu negocio.",
        "I run your campaigns on Meta, Google and other platforms with AI that reads the account and builds the reports in seconds. What changes is the time: the important decisions are still made by a person who knows your business."
      ),
      cta: { label: t("Hablemos de tu cuenta", "Let's talk about your account") },
    },
    audience: {
      title: AUDIENCE_TITLE,
      for: t(
        "Negocios y marcas que invierten en anuncios, o quieren empezar, y necesitan saber qué funciona sin esperar al reporte de fin de mes.",
        "Businesses and brands that advertise, or want to start, and need to know what's working without waiting for the end-of-month report."
      ),
      notFor: t(
        "Si buscas una herramienta que gaste sola sin que nadie mire, esto no es para ti. Y si la inversión es muy baja, la máquina tendrá pocos datos para aprender: te lo voy a decir antes de empezar.",
        "If you're after a tool that spends on its own with nobody watching, this isn't for you. And if the budget is very low, the machine will have little data to learn from: I'll tell you before we start."
      ),
    },
    deliverables: {
      title: t("Qué incluye", "What's included"),
      items: [
        t("Revisión de la cuenta y de la medición antes de invertir más", "A review of the account and the tracking before spending more"),
        t("Campañas en Meta, Google y otras plataformas, según tu caso", "Campaigns on Meta, Google and other platforms, depending on your case"),
        t("Reportes y alertas automáticos, explicados en palabras simples", "Automatic reports and alerts, explained in plain words"),
      ],
    },
    tools: t(
      "Con Meta Ads, Google Ads y Analytics, modelos como Claude conectados por sus conectores oficiales, n8n para los flujos y tu CRM.",
      "With Meta Ads, Google Ads and Analytics, models like Claude connected through their official connectors, n8n for the workflows and your CRM."
    ),
    howItWorks: {
      title: t("Una mañana de trabajo, en una pregunta", "A morning of work, in one question"),
      body: t(
        "Una cinemática hecha en código, con datos de ejemplo: qué hace la máquina y en qué momento entra una persona.",
        "A film made in code, with sample data: what the machine does and the moment a person steps in."
      ),
    },
    proof: {
      title: t("Lo que pasa después del anuncio", "What happens after the ad"),
      slugs: ["fenix-medical-center"],
    },
    hiring: {
      title: t("Cómo trabajamos", "How we work"),
      steps: [
        { title: t("Diagnóstico", "Diagnosis"), body: t("Reviso la cuenta, la medición y qué pasa con los leads. Acordamos qué conviene cambiar primero, y qué no.", "I review the account, the tracking and what happens to the leads. We agree on what to change first, and what not to.") },
        { title: t("Puesta en marcha", "Setup"), body: t("Ordeno las campañas, conecto reportes y alertas, y dejamos definido qué hace la máquina sola y qué pasa por una persona.", "I organize the campaigns, connect reports and alerts, and we define what the machine does alone and what goes through a person.") },
        { title: t("Gestión", "Management"), body: t("Reviso la cuenta, decido contigo lo importante y te explico qué cambió. Las cuentas quedan a tu nombre.", "I review the account, decide the important things with you and explain what changed. The accounts stay in your name.") },
      ],
      price: t("El alcance y el precio se definen después del diagnóstico.", "Scope and price are set after the diagnosis."),
    },
    closing: {
      title: t("¿Qué número de tu cuenta te gustaría entender esta semana?", "Which number in your account would you like to understand this week?"),
      cta: { label: t("Hablemos de tu cuenta", "Let's talk about your account") },
    },
  },
  /** /agentes → «Agentes de IA» (T07, D6). El slot muestra la demo guiada (T32). */
  agentes: {
    hero: {
      eyebrow: t("Agentes de IA", "AI agents"),
      title: t("Un agente que atiende, responde y agenda por ti, con una persona cuando hace falta.", "An agent that answers, replies and books for you, with a person when it matters."),
      body: t(
        "Instalo y configuro agentes conectados a WhatsApp, a tu web o a tu agenda, que responden con los datos de tu negocio. Las cuentas quedan a tu nombre y, cuando el agente no puede resolver, la conversación pasa a una persona de tu equipo.",
        "I install and configure agents connected to WhatsApp, your website or your calendar, answering with your business data. Accounts stay in your name and, when the agent can't resolve something, the conversation goes to a person on your team."
      ),
      cta: { label: t("Hablemos de tu agente", "Let's talk about your agent") },
    },
    audience: {
      title: AUDIENCE_TITLE,
      for: t(
        "Negocios de servicios y equipos sin personal técnico que quieren delegar la atención repetitiva.",
        "Service businesses and teams without technical staff who want to delegate repetitive support."
      ),
      notFor: t(
        "Si casi todas tus consultas necesitan el criterio de una persona experta, un agente no te va a ahorrar trabajo.",
        "If almost every enquiry needs an expert's judgment, an agent won't save you work."
      ),
    },
    deliverables: deliverablesOf("booking-payments"),
    tools: t(
      "Con Claude, GPT, OpenClaw o Hermes Agent según tu caso, conectados a tus canales por n8n o por API.",
      "With Claude, GPT, OpenClaw or Hermes Agent depending on your case, connected to your channels through n8n or an API."
    ),
    howItWorks: {
      title: t("Pruébalo: una conversación de ejemplo", "Try it: a sample conversation"),
      body: t(
        "Una demo guiada con respuestas escritas de antemano: muestra cómo responde el agente, qué hace cuando no sabe y cómo pasa la conversación a una persona.",
        "A guided demo with pre-written answers: it shows how the agent replies, what it does when it doesn't know, and how it hands the conversation to a person."
      ),
    },
    proof: {
      title: t("Un asistente con IA, dentro de un CRM", "An AI assistant, inside a CRM"),
      slugs: ["new-brothers-barberia", "oficio"],
    },
    hiring: {
      title: t("Cómo trabajamos", "How we work"),
      steps: [
        { title: t("Diagnóstico", "Diagnosis"), body: t("Vemos qué consultas se repiten y cuáles conviene que responda el agente, y cuáles no.", "We look at which enquiries repeat and which the agent should answer, and which it shouldn't.") },
        { title: t("Instalación", "Installation"), body: t("Conecto el agente a tus canales, cargo tus datos y definimos juntos cuándo pasa a una persona.", "I connect the agent to your channels, load your data and we agree on when it hands over to a person.") },
        { title: t("Mantenimiento", "Maintenance"), body: t("Ajusto las respuestas y revisamos juntos lo que el agente no supo resolver.", "I tune the answers and we review together what the agent couldn't resolve.") },
      ],
      price: t("El alcance y el precio se definen después del diagnóstico.", "Scope and price are set after the diagnosis."),
    },
    closing: {
      title: t("¿Qué consulta te gustaría dejar de responder a mano?", "Which enquiry would you rather stop answering by hand?"),
      cta: { label: t("Hablemos de tu agente", "Let's talk about your agent") },
    },
  },
} satisfies Record<"sistemas" | "estudio" | "fabricas" | "agentes" | "campanas", ServicePageContent>;
