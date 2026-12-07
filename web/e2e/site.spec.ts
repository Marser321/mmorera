import { expect, test, type Locator, type Page } from "@playwright/test";
import { resolve } from "node:path";

const BASE_URL = process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3100";

const OFICIO_DEMO = "https://oficio.mmorera.agency/";
const FEATURED_PROJECTS = [
  { slug: "sobremesa", demo: "https://mesa.mmorera.agency/#locales" },
  { slug: "oficio", demo: OFICIO_DEMO },
  { slug: "te-cargo", demo: "https://tecargo.smorera.tech/producto#demo" },
  { slug: "gimnasio-premium", demo: "/demos/gimnasios" },
];
const FEATURED_SLUGS = FEATURED_PROJECTS.map(project => project.slug);
const ARCHIVE_ONLY = ["fenix-medical-center", "rangel-oviedo-group", "lb-elite-wash-detail"];

// Optional visual-preview clips are not versioned. Exercise playback with a
// real, tracked local MP4; the dedicated failure test still covers missing clips.
async function installPreviewVideoFixture(page: Page) {
  await page.route("**/motion/previews/*.mp4", (route) => route.fulfill({
    path: resolve(process.cwd(), "public/profile/author-film/author-film-desktop.mp4"),
    contentType: "video/mp4",
  }));
}

async function openDesktopUtilities(page: Page) {
  const button = page.getByRole("button", { name: "Idioma y tema" });
  await expect(async () => {
    if (await button.getAttribute("aria-expanded") !== "true") {
      await button.focus();
      await button.press("Enter");
    }
    await expect(button).toHaveAttribute("aria-expanded", "true", { timeout: 1_000 });
  }).toPass({ timeout: 10_000 });
}

const PUBLIC_CALENDAR = "https://calendar.app.google/9NE74YtYvPF2eV876";

async function expectConsultation(container: Locator, language: "es" | "en" = "es") {
  const label = language === "es" ? "Agendar una consulta" : "Book a consultation";
  const links = container.getByRole("link", { name: label, exact: true });
  await expect(links.first()).toBeVisible();
  for (const link of await links.all()) await expect(link).toHaveAttribute("href", PUBLIC_CALENDAR);
}

test("navega por la cabecera y conserva un único canvas", async ({ page }) => {
  test.setTimeout(60_000);
  const pageErrors: Error[] = [];
  const keyWarnings: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error));
  page.on("console", (message) => {
    if (/unique.*key|OuterLayoutRouter/.test(message.text())) keyWarnings.push(message.text());
  });
  await page.goto("/");
  const field = page.locator('[data-particle-canvas="global"]');
  await expect(field.locator("canvas")).toHaveCount(1, { timeout: 15_000 });
  await page.locator("#hero").getByRole("button", { name: "Pausar el recorrido" }).click();
  await page.locator('[data-stage-select="oficio"]').click();
  await expect(field).toHaveAttribute("data-particle-confirmed", "PostgreSQL", { timeout: 15_000 });
  await field.locator("canvas").evaluate((canvas) => { canvas.dataset.e2ePersistent = "true"; });
  await expect(page.locator("a button")).toHaveCount(0);
  const projects = page.getByRole("navigation", { name: "Navegación principal" }).getByRole("link", { name: "Proyectos", exact: true });
  await projects.focus();
  await projects.press("Enter");
  await expect(page).toHaveURL(/\/casos-de-exito$/, { timeout: 30_000 });
  await expect(page.locator('canvas[data-e2e-persistent="true"]')).toHaveCount(1);
  expect(pageErrors).toEqual([]);
  expect(keyWarnings).toEqual([]);
});

test("la cabecera lleva al portfolio, al estudio y a una consulta en ambos idiomas", async ({ page }) => {
  test.setTimeout(90_000);
  for (const language of ["es", "en"] as const) {
    const prefix = language === "en" ? "/en" : "";
    await page.goto(prefix || "/");
    const header = page.getByRole("banner").first();
    const nav = header.getByRole("navigation");
    await expect(nav.getByRole("link", { name: language === "es" ? "Proyectos" : "Projects", exact: true })).toHaveAttribute("href", `${prefix}/casos-de-exito`);
    const solutions = nav.getByRole("button", { name: language === "es" ? "Soluciones" : "Solutions" });
    await solutions.focus();
    await solutions.press("ArrowDown");
    await expect(nav.locator(`a[href="${prefix}/estudio"]`)).toBeFocused();
    await expect(nav.locator(`a[href="${prefix}/fabricas"]`)).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(solutions).toBeFocused();
    const studio = nav.locator(`a[href="${prefix}/sobre-mi"]`);
    await expect(studio).toHaveAccessibleName(language === "es" ? "El estudio" : /studio/i);
    await expectConsultation(header, language);
    await expect(page.locator('a[href*="linkedin"], a[href*="github"]')).toHaveCount(0);
    await studio.focus();
    await studio.press("Enter");
    await expect(page).toHaveURL(new RegExp(`${prefix}/sobre-mi$`), { timeout: 30_000 });
  }
});

test("ofrece un único menú móvil con rutas, idioma, tema y CTA", async ({ browser }) => {
  const context = await browser.newContext({ baseURL: BASE_URL, viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await context.newPage();
  await page.goto("/");
  const header = page.locator("header").first();
  const toggle = header.getByRole("button", { name: "Abrir menú" });
  await expect(header.getByRole("button")).toHaveCount(1);
  await toggle.click();
  const menu = header.locator("#mobile-menu");
  const nav = menu.getByRole("navigation", { name: "Navegación móvil" });
  const projects = nav.getByRole("link", { name: "Proyectos", exact: true });
  await expect(projects).toHaveAttribute("href", "/casos-de-exito");
  await expect(nav.getByRole("link", { name: "El estudio", exact: true })).toHaveAttribute("href", "/sobre-mi");
  await nav.getByRole("button", { name: "Soluciones" }).click();
  await expect(nav.getByRole("link", { name: "Fábrica de contenido" })).toHaveAttribute("href", "/fabricas");
  await expectConsultation(menu);
  await expect(menu.getByRole("button", { name: "English" })).toBeVisible();
  await expect(menu.getByRole("button", { name: /modo claro|modo oscuro/ })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await toggle.click();
  await projects.tap();
  await expect(page).toHaveURL(/\/casos-de-exito$/);
  await expect(menu).toHaveCount(0);
  await context.close();
});

test("el enlace Ver proyectos lleva al trabajo seleccionado con teclado", async ({ page }) => {
  await page.goto("/");
  const link = page.locator("#hero").getByRole("link", { name: "Ver proyectos", exact: true });
  await link.focus();
  await link.press("Enter");
  await expect(page).toHaveURL(/#proyectos$/);
  await expect(page.locator("#proyectos h2")).toBeInViewport();
});

test("en la portada el scroll y la lista mueven un mismo escenario", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const showcase = page.locator("[data-project-showcase]");
  await expect(showcase).toBeAttached();
  const card = (slug: string) => showcase.locator(`[data-showcase-card="${slug}"]`);
  await showcase.evaluate(el => window.scrollTo({ top: el.getBoundingClientRect().top + scrollY, behavior: "instant" }));
  await expect(card("sobremesa")).toHaveAttribute("data-active", "true");
  await showcase.evaluate(el => window.scrollBy({ top: (el.getBoundingClientRect().height - innerHeight) / 3, behavior: "instant" }));
  await expect(card("oficio")).toHaveAttribute("data-active", "true");
  await showcase.locator('[data-project-rail] a[href="/casos-de-exito/te-cargo"]').hover();
  await expect(card("te-cargo")).toHaveAttribute("data-active", "true");
  await expect.poll(() => card("te-cargo").locator("video").evaluate((v: HTMLVideoElement) => !v.paused && v.currentTime > 0)).toBeTruthy();
  await expect(showcase.locator("video")).toHaveCount(1);
});

test("en una ventana baja el video de la lista sigue el puntero y responde al foco", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 600 });
  await page.goto("/");
  const rail = page.locator("[data-project-rail]");
  for (const slug of ["oficio", "te-cargo"]) {
    const link = rail.locator(`a[href="/casos-de-exito/${slug}"]`);
    await link.evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }));
    await link.focus();
    const preview = page.locator(`[data-project-preview="${slug}"]`);
    await expect(preview).toBeVisible();
    await expect.poll(() => preview.locator("video").evaluate((v: HTMLVideoElement) => !v.paused && v.currentTime > 0)).toBeTruthy();
    const box = (await link.boundingBox())!;
    const y = box.y + box.height / 2;
    const x = box.x + box.width * .27;
    await page.mouse.move(x, y);
    await expect.poll(async () => { const p = await preview.boundingBox(); return p ? Math.abs(p.x + p.width / 2 - x) : Infinity; }).toBeLessThan(40);
    await page.mouse.move(x + 180, y);
    await expect.poll(async () => { const p = await preview.boundingBox(); return p ? Math.abs(p.x + p.width / 2 - x - 180) : Infinity; }).toBeLessThan(40);
  }
  await page.mouse.move(0, 0);
  await expect(page.locator("[data-project-preview]")).toHaveCount(0);
});

test("el recorrido lateral avanza físicamente con el scroll y abre la presentación", async ({ page }) => {
  await page.setViewportSize({ width: 1380, height: 1208 });
  await page.goto("/casos-de-exito");
  const reel = page.locator('[data-reel-mode="pin"]');
  await expect(reel).toBeAttached();
  const panels = reel.locator("article");
  const count = await panels.count();
  expect(count).toBeGreaterThanOrEqual(3);
  await reel.evaluate(el => window.scrollTo({top: el.getBoundingClientRect().top + scrollY, behavior: "instant"}));
  const first = await panels.first().boundingBox();
  expect(first).not.toBeNull();
  const frame = await panels.first().locator("img").boundingBox();
  expect(frame?.width).toBeCloseTo(1380, 0);
  expect(frame?.height).toBeGreaterThan(1000);
  await expect(reel.getByRole("navigation", { name: "Cambiar de proyecto" })).toBeInViewport();
  await reel.evaluate((el, count) => window.scrollBy({ top: (el.getBoundingClientRect().height - innerHeight) / (count - 1), behavior: "instant" }), count);
  await expect.poll(async () => (await panels.first().boundingBox())!.x).toBeLessThan(first!.x - 700);
  await expect(panels.nth(1)).toBeInViewport({ratio:.5});
  const story = panels.nth(1).getByRole("link", { name: "Ver el caso", exact: true });
  const href = await story.getAttribute("href");
  await story.click();
  await expect(page).toHaveURL(new RegExp(href + "$"), { timeout: 20_000 });
});

test("la muestra del estudio cambia de película y conserva el encuadre", async ({ page }) => {
  await page.goto("/#muestras");
  const program = page.locator("#muestras");
  const films = program.locator("button[data-screening]");
  await expect(films.nth(2)).toBeAttached();
  for (const i of [0, 1, 2]) {
    await films.nth(i).click();
    await program.getByRole("button", { name: /^Reproducir/ }).click();
    const player = program.locator("video");
    await expect.poll(() => player.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0);
    expect(await player.evaluate(v => getComputedStyle(v).objectFit)).toBe("contain");
  }
  await program.getByRole("link", { name: "Explorar la fábrica de contenido" }).click();
  await expect(page).toHaveURL(/\/fabricas$/);
  await expect(page.locator("#muestras button[data-screening]").first()).toBeAttached();
});

test("cada página de servicio abre con su film y se puede pausar", async ({ page }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const [path, film] of [
    ["/estudio", /\/portfolio\/puertas\/webs\.(webm|mp4)$/],
    ["/agentes", /\/portfolio\/puertas\/agentes-es\.(webm|mp4)$/],
    ["/sistemas", /\/portfolio\/puertas\/sistemas-es\.(webm|mp4)$/],
    ["/campanas", /\/portfolio\/puertas\/campanas-es\.(webm|mp4)$/],
    ["/fabricas", /\/portfolio\/trailers\/vespera\.(webm|mp4)$/],
  ] as const) {
    await page.goto(path);
    const hero = page.locator("[data-service-hero-film]");
    const video = hero.locator("video");
    await expect.poll(() => video.evaluate((element: HTMLVideoElement) => element.currentSrc), { timeout: 15_000 }).toMatch(film);
    await expect.poll(() => video.evaluate((element: HTMLVideoElement) => !element.paused), { timeout: 15_000 }).toBe(true);
    // El film queda al lado del título, no debajo.
    const [title, box] = [await page.locator("h1").boundingBox(), await hero.boundingBox()];
    expect(box!.x).toBeGreaterThan(title!.x + title!.width - 4);
    await hero.getByRole("button", { name: "Pausar el video" }).click();
    await expect.poll(() => video.evaluate((element: HTMLVideoElement) => element.paused)).toBe(true);
  }
  // En /fabricas, los films de los cinco servicios se reproducen de a uno.
  const tiles = page.locator("[data-service-film]");
  await expect(tiles).toHaveCount(5);
  await tiles.nth(2).scrollIntoViewIfNeeded();
  await tiles.nth(2).locator("button").hover();
  await expect.poll(() => tiles.nth(2).locator("video").evaluate((element: HTMLVideoElement) => !element.paused), { timeout: 15_000 }).toBe(true);
  await tiles.nth(0).locator("button").hover();
  await expect.poll(() => tiles.nth(2).locator("video").evaluate((element: HTMLVideoElement) => element.paused)).toBe(true);
});

test("el contacto publica el correo y deja claro cómo coordinar la consulta", async ({ page }) => {
  for (const language of ["es", "en"] as const) {
    await page.goto(language === "es" ? "/#contacto" : "/en#contacto");
    const contact = page.locator("#contacto");
    await expectConsultation(contact, language);
    await expect(contact.locator('a[href^="mailto:mario@mmorera.agency"]').first()).toBeVisible();
    await expect(contact.locator('a[href^="https://wa.me/59892323675"]').first()).toBeVisible();
  }
});

test("/fabricas da el trailer horizontal a la pantalla ancha y el vertical al teléfono", async ({ browser }) => {
  test.setTimeout(90_000);
  for (const { viewport, file } of [
    { viewport: { width: 1280, height: 800 }, file: /fabrica-trailer-es-16x9\.mp4$/ },
    { viewport: { width: 390, height: 844 }, file: /fabrica-trailer-es\.mp4$/ },
  ]) {
    const context = await browser.newContext({ baseURL: BASE_URL, viewport });
    const page = await context.newPage();
    await page.goto("/fabricas");
    const gallery = page.locator("[data-video-gallery]");
    await gallery.getByRole("list", { name: "Videos del proyecto" }).getByRole("button", { name: "Una toma, todas las piezas" }).click();
    await gallery.getByRole("button", { name: /Ver el video.*Una toma, todas las piezas/ }).click();
    await expect(gallery.locator("video source")).toHaveAttribute("src", file);
    await context.close();
  }
});

test("el muestrario de /fabricas enseña cada estilo en su formato", async ({ browser }) => {
  test.setTimeout(90_000);
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    const context = await browser.newContext({ baseURL: BASE_URL, viewport });
    const page = await context.newPage();
    await page.goto("/fabricas");
    const showcase = page.locator("[data-style-showcase]");
    await showcase.scrollIntoViewIfNeeded();
    const styles = showcase.getByRole("group", { name: "Elige un estilo" }).getByRole("button");
    await expect(styles).toHaveCount(7);
    for (const [name, id, ratio] of [["Persona", "persona", 4 / 5], ["Empresa", "empresa", 16 / 9], ["VSL", "vsl", 16 / 9], ["Reel", "reel", 9 / 16], ["Historia", "historia", 9 / 16], ["Cuadrado", "cuadrado", 1], ["Carrusel", "carrusel", 4 / 5]] as const) {
      await styles.filter({ hasText: name }).click();
      await expect(styles.filter({ hasText: name })).toHaveAttribute("aria-pressed", "true");
      const stage = showcase.locator(`[data-sample="${id}"]`);
      await expect(stage.locator("video")).toHaveAttribute("src", new RegExp(`/muestras/${id}-es\\.mp4$`));
      const box = await stage.boundingBox();
      expect(box).not.toBeNull();
      expect(Math.abs(box!.width / box!.height - ratio)).toBeLessThan(0.02);
      expect(box!.x + box!.width).toBeLessThanOrEqual(viewport.width);
    }
    await expect(showcase.locator("figcaption")).toContainText("no es una campaña publicada");
    await context.close();
  }
});

test("mantiene portada, cabecera y brief dentro de cuatro viewports", async ({ browser }) => {
  for (const viewport of [
    { width: 390, height: 844 },
    { width: 768, height: 1024 },
    { width: 1440, height: 900 },
    { width: 1920, height: 1080 },
  ]) {
    const context = await browser.newContext({ baseURL: BASE_URL, viewport });
    const page = await context.newPage();
    await page.goto("/");
    const homeMetrics = await page.evaluate(() => {
      const hero = document.querySelector<HTMLElement>("#hero h1")!;
      const header = document.querySelector<HTMLElement>('header > div');
      return {
        viewport: window.innerWidth,
        bodyOverflow: getComputedStyle(document.body).overflowX,
        titleRight: hero.getBoundingClientRect().right,
        documentWidth: document.documentElement.scrollWidth,
        headerRight: header?.getBoundingClientRect().right ?? 0,
      };
    });
    expect(["hidden", "clip"]).toContain(homeMetrics.bodyOverflow);
    expect(homeMetrics.documentWidth).toBeLessThanOrEqual(homeMetrics.viewport + 1);
    expect(homeMetrics.titleRight).toBeLessThanOrEqual(homeMetrics.viewport + 1);
    expect(homeMetrics.headerRight).toBeLessThanOrEqual(homeMetrics.viewport + 1);

    await page.goto("/aplicar");
    const applyMetrics = await page.evaluate(() => {
      const form = document.querySelector<HTMLFormElement>('form[name="project-brief"]')?.getBoundingClientRect();
      return { viewport: window.innerWidth, documentWidth: document.documentElement.scrollWidth, left: form?.left ?? -1, right: form?.right ?? Infinity };
    });
    expect(applyMetrics.documentWidth).toBeLessThanOrEqual(applyMetrics.viewport);
    expect(applyMetrics.left).toBeGreaterThanOrEqual(0);
    expect(applyMetrics.right).toBeLessThanOrEqual(applyMetrics.viewport + 1);
    await context.close();
  }
});

test("la portada destaca cuatro proyectos y el archivo conserva los anteriores", async ({ page }) => {
  for (const prefix of ["", "/en"]) {
    await page.goto(prefix || "/");
    const projects = page.locator("#proyectos");
    await expect(projects.getByRole("heading", { level: 2 })).toBeVisible();
    const paths = await projects.locator(`a[href^="${prefix}/casos-de-exito/"]`).evaluateAll(links =>
      [...new Set(links.map(link => link.getAttribute("href")))]);
    expect(paths).toEqual(FEATURED_SLUGS.map(slug => `${prefix}/casos-de-exito/${slug}`));
    for (const slug of ARCHIVE_ONLY) {
      await expect(page.locator(`a[href*="/casos-de-exito/${slug}"]`)).toHaveCount(0);
    }
    await projects.locator(`a[href="${prefix}/casos-de-exito"],a[href="${prefix}/casos-de-exito#archivo"]`).first().click();
    await expect(page).toHaveURL(new RegExp(`${prefix}/casos-de-exito(?:#archivo)?$`));
    for (const slug of ARCHIVE_ONLY) {
      await expect(page.locator(`#archivo a[href="${prefix}/casos-de-exito/${slug}"]`).first()).toBeVisible();
    }
  }
});

test("el rótulo contextual coincide con la formación visible", async ({ page }) => {
  for (const route of ["/sistemas", "/estudio"]) {
    await page.goto(route);
    const field = page.locator('[data-particle-canvas="global"]');
    await expect(field.locator("canvas")).toHaveCount(1);
    const caption = page.getByText("Tecnología contextual", { exact: true });
    await expect.poll(async () => {
      const name = await field.getAttribute("data-particle-confirmed");
      if (!name) return await caption.count() === 0;
      return await caption.locator("..").innerText().then((text) => text.includes(name));
    }).toBe(true);
  }
});

test("sistemas narra casos de uso con films interactivos", async ({ page }) => {
  await page.goto("/sistemas");
  await expect(page.getByRole("heading", { name: "De herramientas sueltas a un sistema." })).toBeVisible();
  const map = page.locator("[data-systems-map]");
  await map.getByRole("button", { name: "Sistema", exact: true }).click();
  await expect(map.locator("[data-system-beat]")).toHaveAttribute("data-system-beat", "system");
  await expect(map.getByRole("img")).toHaveAttribute("src", /mapa-sistema\.webp$/);

  const tabs = page.getByRole("tab");
  await expect(tabs).toHaveCount(3);
  await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("link", { name: /Ver el caso New Brothers/ })).toBeVisible();

  // Un flujo de ejemplo se rotula como tal y sus etapas abren el inspector.
  // La sala es un chunk propio: se reintenta el clic hasta que hidrata.
  const leadTab = page.getByRole("tab", { name: /El lead de las 23:45/ });
  await expect(async () => {
    await leadTab.click();
    await expect(leadTab).toHaveAttribute("aria-selected", "true", { timeout: 1_000 });
  }).toPass({ timeout: 15_000 });
  await expect(page.getByText("Flujo de ejemplo con datos de muestra")).toBeVisible();
  await page.getByRole("button", { name: "Ver el recorrido", exact: true }).click();
  // AD Media ya no se usa como prueba (C10, PR #31): el ejemplo no enlaza a ese caso.
  await expect(page.locator('a[href*="/casos-de-exito/ad-media-solution"]')).toHaveCount(0);
  await page.getByRole("button", { name: /01 · Edge Worker Ingesta/ }).click();
  const inspector = page.getByRole("dialog", { name: /Etapa 1/ });
  await expect(inspector).toBeVisible();
  await expect(inspector).toContainText("Next.js 16 Edge Route");
  await inspector.getByRole("button", { name: "Cerrar inspector" }).click();
  await expect(inspector).toHaveCount(0);

  // Los capítulos son texto real (subtítulos) y se pueden recorrer.
  await page.getByRole("button", { name: /Resultado/ }).click();
  await expect(page.getByText("En la muestra, el lead recibe respuesta en menos de un segundo", { exact: false })).toBeVisible();
});

test("sin movimiento, el film de apertura no fija el scroll", async ({ browser }) => {
  const context = await browser.newContext({ baseURL: BASE_URL, viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/sistemas");
  const opening = page.locator('section[aria-labelledby="opening-film-title"]');
  await expect(opening).toHaveCount(1);
  await expect(opening).not.toHaveClass(/h-\[520vh\]/);
  await context.close();
});

test("cambia idioma y conserva los parámetros y el ancla", async ({ page }) => {
  await page.goto("/?origen=qa#hero");
  await openDesktopUtilities(page);
  await page.getByRole("button", { name: "en", exact: true }).click();
  await expect(page).toHaveURL(/\/en\?origen=qa#hero$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Custom software");
  await expect(page.locator("#hero").getByRole("link", { name: /projects/i }).first()).toHaveAttribute("href", "#proyectos");
});

test("Cómo trabajo mantiene los tres pasos y el texto en ambos idiomas", async ({ page }) => {
  for (const language of ["es", "en"] as const) {
    await page.goto(language === "es" ? "/#perfil" : "/en#perfil");
    const profile = page.locator("#perfil");
    await expect(profile.getByRole("heading", { level: 2 })).toHaveText(language === "es" ? "Soy Mario Morera." : "I’m Mario Morera.");
    await expect(profile.locator("ol h3")).toHaveText(language === "es" ? ["Diagnóstico", "Construcción", "Puesta en marcha"] : ["Diagnosis", "Build", "Launch"]);
    await expect(profile.locator(`a[href="${language === "es" ? "" : "/en"}/sobre-mi"]`).first()).toBeVisible();
    expect(await profile.evaluate(e => e.getBoundingClientRect().height)).toBeLessThanOrEqual(1800);
  }
});

test("las fichas destacadas ofrecen demo y una consulta sobre el proyecto en ambos idiomas", async ({ page }) => {
  test.setTimeout(150_000);
  for (const language of ["es", "en"] as const) {
    const prefix = language === "en" ? "/en" : "";
    for (const { slug, demo } of FEATURED_PROJECTS) {
      await page.goto(`${prefix}/casos-de-exito/${slug}`);
      await expect(page.locator("main h1")).toBeVisible();
      const action = page.getByRole("main").getByRole("link", {
        name: language === "es" ? "Explorar la demo" : "Explore the demo", exact: true,
      }).first();
      await expect(action).toBeVisible();
      await expect(action).toHaveAttribute("href", demo);
      const film = page.locator("#film video").first();
      await expect(film).toBeVisible();
      await expect(film).toHaveAttribute("controls", "");
      await expect(film).toHaveAttribute("poster", /\.(webp|jpg)$/);
      const scenes = page.locator("#escenas");
      const options = scenes.locator('button[aria-controls="escena-activa"]');
      await expect(options).toHaveCount(3);
      const first = await scenes.locator("figure img").getAttribute("src");
      await options.nth(1).click();
      await expect(options.nth(1)).toHaveAttribute("aria-pressed", "true");
      await expect(scenes.locator("figure img")).not.toHaveAttribute("src", first!);
      await expect(scenes.locator("figure a")).toHaveAttribute("href", /^https?:/);
      const conversation = page.getByRole("main").getByRole("link", { name: "WhatsApp", exact: true });
      const title = await page.locator("main h1").innerText();
      const message = new URL((await conversation.getAttribute("href"))!);
      expect(message.origin + message.pathname).toBe("https://wa.me/59892323675");
      expect(message.searchParams.get("text")).toContain(title);
      await expectConsultation(page.getByRole("main"), language);
      if (slug === "oficio") await expect(page.locator("#contenido-estudio")).toBeAttached();
    }
  }
});

test("Te Cargo reproduce el film y los subtítulos del formato elegido", async ({ page }) => {
  test.setTimeout(60_000);
  for (const { width, height, language, file, captions } of [
    { width: 390, height: 844, language: "es", file: "film-mobile.mp4", captions: "mobile-es.vtt" },
    { width: 1440, height: 900, language: "en", file: "film.mp4", captions: "en.vtt" },
  ] as const) {
    await page.setViewportSize({ width, height });
    await page.goto(`${language === "es" ? "" : "/en"}/casos-de-exito/te-cargo`);
    const film = page.locator("#film video");
    await expect(film.locator(`track[srclang="${language}"][default]`)).toHaveAttribute("src", `/portfolio/te-cargo/${captions}`);
    await film.evaluate(async (video: HTMLVideoElement) => { video.muted = true; await video.play(); });
    await expect.poll(() => film.evaluate((video: HTMLVideoElement) => video.currentSrc)).toContain(`/portfolio/te-cargo/${file}`);
    await expect.poll(() => film.evaluate((video: HTMLVideoElement) => video.currentTime)).toBeGreaterThan(0);
    const ratio = await film.evaluate((video: HTMLVideoElement) => video.videoWidth / video.videoHeight);
    if (width < 640) expect(ratio).toBeLessThan(1);
    else expect(ratio).toBeGreaterThan(1);
    const response = await page.request.get(`/portfolio/te-cargo/${captions}`);
    expect(response.ok()).toBeTruthy();
    expect(await response.text()).toMatch(/^WEBVTT/);
    await expectConsultation(page.getByRole("main"), language);
  }
});

test("la sala de Sobremesa conserva el encuadre de las dos películas en móvil y escritorio", async ({ page }) => {
  for (const size of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
    await page.setViewportSize(size);
    await page.goto("/casos-de-exito/sobremesa#film");
    const room = page.locator("#film");
    for (const [name, ratio] of [["Cada local, su película", 9/16], ["Casa Bruma", 16/9]] as const) {
      await room.getByRole("button", { name, exact: true }).click();
      const player = room.locator("video");
      await player.evaluate(async (v: HTMLVideoElement) => { v.muted = true; await v.play(); });
      await expect.poll(() => player.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0);
      const media = await player.evaluate((v: HTMLVideoElement) => ({
        fit: getComputedStyle(v).objectFit, native: v.videoWidth/v.videoHeight, box: v.clientWidth/v.clientHeight,
      }));
      expect(media.fit).toBe("contain");
      expect(media.native).toBeCloseTo(ratio, 1);
      expect(media.box).toBeCloseTo(media.native, 1);
    }
  }
});

test("Oficio abre la demo por elección, la cierra y permite recorrer el carrusel", async ({ page }) => {
  await page.goto("/casos-de-exito/oficio");
  const article = page.locator("article");
  await expect(article.locator("iframe")).toHaveCount(0);
  const demo = article.getByRole("link", { name: "Explorar la demo", exact: true });
  await demo.click();
  const dialog = page.getByRole("dialog", { name: "Demo de Oficio" });
  await expect(dialog.locator("iframe")).toHaveAttribute("src", OFICIO_DEMO);
  await expect(dialog.getByRole("link", { name: /otra pestaña/ })).toHaveAttribute("href", OFICIO_DEMO);
  await dialog.getByRole("button", { name: "Cerrar la demo" }).click();
  await expect(dialog).toBeHidden();
  await expect(article.locator("iframe")).toHaveCount(0);
  const social = article.locator("#contenido-estudio");
  const next = social.getByRole("button", { name: "Tarjeta siguiente" });
  const previous = social.getByRole("button", { name: "Tarjeta anterior" });
  await expect(previous).toBeDisabled();
  for (let slide = 2; slide <= 5; slide++) {
    await next.click();
    await expect(social.locator("[aria-live]")).toHaveText(`Carrusel · ${slide} / 5`);
  }
  await expect(next).toBeDisabled();
  await previous.click();
  await expect(social.locator("[aria-live]")).toHaveText("Carrusel · 4 / 5");
});

test("el brief se revela con teclado y conserva el borrador al plegar", async ({ page }) => {
  await page.goto("/#contacto");
  const button = page.locator('button[aria-controls="brief"]');
  const panel = page.locator("#brief");
  await expect(panel).toBeHidden();
  expect(await panel.evaluate(e => e.getBoundingClientRect().height)).toBe(0);
  await expect(async () => {
    if (await button.getAttribute("aria-expanded") !== "true") { await button.focus(); await button.press("Enter"); }
    await expect(button).toHaveAttribute("aria-expanded", "true", { timeout: 1000 });
  }).toPass({ timeout: 10000 });
  await expect(page.locator("#brief-name")).toBeFocused();
  await page.locator("#brief-name").fill("Borrador sin enviar");
  await button.focus(); await button.press("Space"); await expect(panel).toBeHidden();
  await button.press("Space"); await expect(page.locator("#brief-name")).toBeFocused();
  await expect(page.locator("#brief-name")).toHaveValue("Borrador sin enviar");
});

test("un enlace directo a brief abre el formulario y enfoca el nombre", async ({ page }) => {
  for (const path of ["/#brief", "/en#brief"]) {
    await page.goto(path);
    await expect(page.locator('button[aria-controls="brief"]')).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("#brief-name")).toBeFocused();
  }
});

test("mantiene el estudio y los proyectos dentro de tablet y pantalla ancha", async ({ browser }) => {
  for (const viewport of [{ width: 768, height: 1024 }, { width: 1920, height: 1080 }]) {
    const context = await browser.newContext({ baseURL: BASE_URL, viewport });
    const page = await context.newPage(); await page.goto("/#perfil");
    for (const selector of ["#perfil", "#proyectos"]) {
      const metrics = await page.locator(selector).evaluate(e => {
        const r=e.getBoundingClientRect(); return {left:r.left,right:r.right,width:innerWidth,document:document.documentElement.scrollWidth};
      });
      expect(metrics.left).toBeGreaterThanOrEqual(0); expect(metrics.right).toBeLessThanOrEqual(metrics.width);
      expect(metrics.document).toBeLessThanOrEqual(metrics.width);
    }
    await context.close();
  }
});


test("la galería de un caso muestra cada página en sus tres pantallas", async ({ page }) => {
  await page.goto("/casos-de-exito/ad-media-solution");
  const gallery = page.locator('section[aria-labelledby="case-gallery"]');
  await gallery.scrollIntoViewIfNeeded();
  await expect(gallery.getByRole("group", { name: "Páginas del sitio" }).getByRole("button")).toHaveCount(5);
  await expect(gallery.locator("figure")).toHaveCount(3);
  const servicios = gallery.getByRole("button", { name: "Servicios" });
  await servicios.click();
  await expect(servicios).toHaveAttribute("aria-pressed", "true");
  await expect(gallery.locator('img.opacity-100[src$="servicios-desktop.webp"]')).toBeVisible();
  await expect(gallery.locator('img.opacity-100[src$="servicios-mobile.webp"]')).toBeVisible();
  // Una vez elegida, la galería no cambia sola.
  await page.waitForTimeout(7000);
  await expect(servicios).toHaveAttribute("aria-pressed", "true");
  await expect(gallery.getByRole("link", { name: /Abrir esta página: Servicios/ })).toHaveAttribute("href", /\/servicios$/);
});

test("/campanas reparte el trabajo entre la máquina y una persona, en ambos idiomas", async ({ page }) => {
  await page.goto("/campanas");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Toda tu cuenta de anuncios, con una persona que decide.");
  await expect(page.locator('[data-service-section="deliverables"] li')).toHaveCount(3);
  await expect(page.locator('section[aria-labelledby="campanas-trabajos"] > ul > li')).toHaveCount(6);
  await expect(page.locator('section[aria-labelledby="campanas-limites"] li')).toHaveCount(3);
  await expect(page.locator('section[aria-labelledby="campanas-radar"] a[href^="https://"]').first()).toBeVisible();
  await page.goto("/en/campanas");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Your whole ad account, with a person making the calls.");
  await expect(page.getByRole("heading", { level: 3, name: "Why it still takes a person" })).toBeVisible();
});

test("la cinemática de /campanas rotula sus datos y se recorre por capítulos", async ({ page }) => {
  test.setTimeout(60_000);
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/campanas");
  const stage = page.locator('[data-film-stage="campanas"]');
  await stage.scrollIntoViewIfNeeded();
  await expect(stage.getByText("Datos de ejemplo").first()).toBeVisible();
  await expect(async () => {
    await page.getByRole("button", { name: /La persona/ }).click();
    await expect(page.locator('p[aria-live="polite"]')).toContainText("Cada propuesta pasa por una persona", { timeout: 1000 });
  }).toPass({ timeout: 30_000 });
  expect(errors).toEqual([]);
});

test("el tour 360 y las referencias solo cargan algo externo cuando se abren", async ({ page }) => {
  const externos: string[] = [];
  page.on("request", (request) => {
    if (/kuula|superspl\.at|youtube/.test(request.url())) externos.push(request.url());
  });
  await page.goto("/casos-de-uso/recorridos-inmobiliarios");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("se recorre antes de la visita");
  await expect(page.locator("main iframe")).toHaveCount(0);
  await expect(page.getByText("no es trabajo mío").first()).toBeVisible();
  expect(externos).toEqual([]);

  await page.getByRole("button", { name: /Entrar al recorrido/ }).click();
  const visor = page.locator("main iframe");
  await expect(visor).toHaveAttribute("src", /kuula\.co\/share\/collection/);
  await expect(visor).toBeFocused();
  await expect(page.getByRole("button", { name: /Entrar al recorrido/ })).toHaveCount(0);
});

test("las puertas llevan a los recorridos en ambos idiomas", async ({ page }) => {
  await page.goto("/casos-de-uso");
  await page.getByRole("link", { name: /Recorridos 360 para inmobiliarias/ }).click();
  await expect(page).toHaveURL(/\/casos-de-uso\/recorridos-inmobiliarios$/);
  await page.goto("/en/fabricas");
  await expect(page.getByRole("link", { name: /360 tours for real estate/ })).toHaveAttribute("href", "/en/casos-de-uso/recorridos-inmobiliarios");
});

test("abre un caso profundo sin modal ni iframe", async ({ page }) => {
  await page.goto("/casos-de-exito");
  // La tarjeta del archivo (el índice de la cabecera lleva al mismo caso; lo cubre otro test).
  const caseLink = page.locator('#archivo a[href="/casos-de-exito/autohub-360"]').first();
  await expect(caseLink).toHaveAttribute("href", "/casos-de-exito/autohub-360");
  await caseLink.focus();
  await caseLink.press("Enter");
  await expect(page).toHaveURL(/\/casos-de-exito\/autohub-360$/);
  await expect(page.getByRole("heading", { level: 1, name: "AutoHub 360" })).toBeVisible();
  await expect(page.locator("iframe")).toHaveCount(0);

  // AutoHub ahora tiene film insignia con capítulos propios.
  await expect(page.locator('[data-film-stage="flagship"]')).toHaveCount(1);
  await expect(page.getByRole("button", { name: /Concesionaria/i })).toBeVisible();
  await expect(page.getByRole("button", { name: /Tour Interior/i })).toBeVisible();

  // El relato completo sigue disponible como texto.
  await page.getByText("Leer el caso en texto").click();
  await expect(page.getByText("El desafío")).toBeVisible();
});

// Cada film insignia: su primer capítulo y uno con medios o la escena
// protagonista. Saltar a ese capítulo ejercita la carga de medios: si el
// navegador no decodifica un clip, queda el póster en lugar de un error.
const FLAGSHIP_CASES = [
  { slug: "fenix-medical-center", name: "Fenix Medical Center", first: /Renacer/, jump: /Posicionamiento/ },
  { slug: "lb-elite-wash-detail", name: "L&B Elite Wash & Detail", first: /Flota/, jump: /Cotizador/ },
  { slug: "ad-media-solution", name: "AD Media Solution", first: /La alianza/, jump: /Speed-to-Lead/ },
  { slug: "america-tramites", name: "América Trámites", first: /Identidad/, jump: /Recorrido/ },
  { slug: "mr-studio-tattoo", name: "Mr. Studio Tattoo", first: /El estudio/, jump: /Zona del cuerpo/ },
  { slug: "truckers-choice", name: "Truckers Choice", first: /La ruta/, jump: /Dos idiomas/ },
  { slug: "new-brothers-barberia", name: "New Brothers Barbería", first: /El problema/, jump: /El panel/ },
  { slug: "rangel-oviedo-group", name: "Rangel Oviedo Group", first: /Identidad/, jump: /El Método/ },
  { slug: "evowrap", name: "EvoWrap", first: /Identidad/, jump: /Configurador/ },
  { slug: "autohub-360", name: "AutoHub 360", first: /Concesionaria/i, jump: /Tour Interior/i },
  { slug: "doge-sm", name: "DOGE.S.M LLC", first: /Estándar/i, jump: /Niveles/i },
  { slug: "punta-360", name: "Punta 360", first: /Estándar/i, jump: /Tour Inmersivo/i },
  { slug: "lnb-saas", name: "La Nueva Brasil", first: /Tradición/i, jump: /The Cake Studio/i },
  { slug: "hub-profesional-ai", name: "Hub Profesional", first: /Estándar/i, jump: /Selector/i },
];

for (const flagship of FLAGSHIP_CASES) {
  test(`el caso insignia de ${flagship.name} reproduce su film sin errores`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(String(error)));
    page.on("console", (message) => {
      if (message.type() === "error" && /remotion|MediaPlayback|player/i.test(message.text())) errors.push(message.text());
    });
    await page.goto(`/casos-de-exito/${flagship.slug}`);
    await expect(page.getByRole("heading", { level: 1, name: flagship.name })).toBeVisible();

    // El film insignia (no el genérico) con sus capítulos reales.
    const stage = page.locator('[data-film-stage="flagship"]');
    await expect(stage).toHaveCount(1);
    await stage.scrollIntoViewIfNeeded();
    const film = page.locator("#film");
    await expect(film.getByRole("button", { name: flagship.first })).toBeVisible();

    await film.getByRole("button", { name: flagship.jump }).click();
    await page.waitForTimeout(3_000);
    expect(errors).toEqual([]);
  });
}

test("un enlace con #film-<capítulo> abre el film en ese capítulo y se puede compartir", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/casos-de-exito/mr-studio-tattoo#film-booking");
  const booking = page.getByRole("button", { name: /La reserva/ });
  await expect(booking).toHaveAttribute("aria-current", "step", { timeout: 30_000 });

  // Elegir un capítulo deja la URL lista para compartir, sin sumar historial.
  await page.getByRole("button", { name: /Consentimiento/ }).click();
  await expect(page).toHaveURL(/#film-consent$/);
  await page.getByRole("button", { name: /Compartir este capítulo/ }).click();
  await expect(page.getByText("Enlace copiado")).toBeVisible();
  expect(await page.evaluate("navigator.clipboard.readText()")).toMatch(/\/casos-de-exito\/mr-studio-tattoo#film-consent$/);
});



test.describe("con movimiento reducido", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  test("las páginas hidratan sin diferencias entre servidor y cliente", async ({ page }) => {
    // Cinco rutas en una sola prueba: en `next dev` la primera visita compila cada una.
    test.setTimeout(150_000);
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error" && /hydrat|did not match|server rendered|not hydrated/i.test(message.text())) errors.push(message.text().slice(0, 200));
    });
    page.on("pageerror", (error) => {
      if (/hydrat|not hydrated/i.test(String(error))) errors.push(String(error).slice(0, 200));
    });
    for (const route of ["/", "/casos-de-exito", "/casos-de-exito/fenix-medical-center", "/sistemas", "/en/casos-de-exito"]) {
      await page.goto(route, { waitUntil: "load" });
      await page.waitForTimeout(1500);
    }
    expect(errors).toEqual([]);
  });
});

test("desde el archivo se llega al film de un caso anterior", async ({ page }) => {
  await page.goto("/casos-de-exito#archivo");
  const archive = page.locator("#archivo");
  await archive.locator('a[href="/casos-de-exito/ad-media-solution"]').first().click();
  await expect(page).toHaveURL(/\/casos-de-exito\/ad-media-solution$/, { timeout: 30_000 });
  await expect(page.locator('[data-film-stage="flagship"]')).toHaveCount(1);
});


test("cada caso termina con casos parecidos que abren su film", async ({ page }) => {
  await page.goto("/casos-de-exito/new-brothers-barberia");
  const related = page.getByRole("region", { name: "Otros casos que resuelven algo parecido." });
  await related.scrollIntoViewIfNeeded();
  const links = related.getByRole("link");
  await expect(links).toHaveCount(3);
  for (const link of await links.all()) await expect(link).toHaveAttribute("href", /\/casos-de-exito\/[a-z0-9-]+#film$/);
});

test.describe("estudio con movimiento reducido", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  test("el selector de casos cambia el film con teclado y conserva la selección", async ({ page }) => {
    for (const language of ["es", "en"] as const) {
      await page.goto(language === "es" ? "/estudio" : "/en/estudio");
      const tabs = page.locator('[role="tablist"] [role="tab"]');
      await expect(tabs).toHaveText(["Mr. Studio Tattoo", "Truckers Choice", "L&B Elite Wash & Detail"]);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(language === "es" ? "Una web que explica lo que haces y hace que te escriban." : "A website that explains what you do and gets people to reach out.");
      await expect(page.locator('[data-service-section="deliverables"] li')).toHaveCount(3);
      await expect(async () => {
        await tabs.first().focus(); await page.keyboard.press("ArrowRight");
        await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true", { timeout: 1000 });
      }).toPass({ timeout: 10000 });
      await expect(tabs.nth(1)).toBeFocused();
      await expect(page).toHaveURL(/film=truckers-choice/);
      await expect(page.locator('#web-film-panel [data-film-stage="flagship"]')).toHaveCount(1);
      await page.reload();
      await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
      await tabs.nth(1).focus(); await page.keyboard.press("End");
      await expect(tabs.last()).toBeFocused(); await expect(tabs.last()).toHaveAttribute("aria-selected", "true");
      await page.keyboard.press("Home"); await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
      await expectStudioClosing(page, language);
    }
  });
});

test("Cómo trabajo muestra una foto quieta y con alt en ambos idiomas", async ({ page }) => {
  for (const width of [390, 1440]) for (const language of ["es", "en"] as const) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(language === "es" ? "/#perfil" : "/en#perfil");
    const photo = page.locator("#perfil img");
    await expect(photo).toHaveAttribute("alt", language === "es" ? "Mario Morera frente a una interfaz de diseño en su pantalla" : "Mario Morera in front of a design interface on his screen");
    await photo.scrollIntoViewIfNeeded();
    await expect.poll(() => photo.evaluate(e => (e as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    const style = await photo.evaluate(e => ({ animation: getComputedStyle(e).animationName, transform: getComputedStyle(e).transform }));
    expect(style).toEqual({ animation: "none", transform: "none" });
    await expect(page.locator("#perfil ol > li")).toHaveCount(3);
  }
});

async function completeBrief(page: Page) {
  await page.getByLabel("Nombre").fill("QA Mario");
  await page.getByLabel("Email", { exact: true }).fill("qa@example.com");
  await page.getByRole("button", { name: "Continuar" }).click();
  await page.getByLabel("Proyecto o empresa (opcional)").fill("QA Studio");
  await page.getByText("Ya existe y necesita una nueva versión.", { exact: true }).click();
  await page.getByText("Hay un equipo pequeño involucrado.", { exact: true }).click();
  await page.getByRole("button", { name: "Continuar" }).click();
  await page.locator("#brief-project").fill("Necesitamos conectar producto, CRM y seguimiento comercial.");
  await page.getByText("Estoy explorando.", { exact: true }).click();
}

test("muestra el estado exitoso del brief con una respuesta simulada", async ({ page }) => {
  // Respuesta Flight de la acción: interceptada antes de llegar al servidor.
  await page.route("**/aplicar", route => route.request().method() === "POST"
    ? route.fulfill({ contentType: "text/x-component", body: '0:{"a":"$@1","f":[],"b":"qa"}\n1:{"success":true}\n' })
    : route.continue());
  await page.goto("/aplicar");
  await completeBrief(page);
  await page.getByRole("button", { name: "Enviar contexto" }).click();
  await expect(page.getByRole("heading", { name: "Contexto recibido" })).toBeVisible();
});

test("valida el brief por pasos y enfoca el primer error", async ({ page }) => {
  await page.goto("/aplicar");
  await page.getByRole("button", { name: "Continuar" }).click();
  await expect(page.locator("#brief-name-error")).toContainText(/nombre/i);
  await expect(page.locator("#brief-name")).toBeFocused();
  await page.getByLabel("Nombre").fill("QA Mario");
  await page.getByLabel("Email", { exact: true }).fill("qa@example.com");
  await page.getByRole("button", { name: "Continuar" }).click();
  await expect(page.getByLabel("Proyecto o empresa (opcional)")).toBeVisible();
  await page.getByRole("button", { name: "Continuar" }).click();
  await expect(page.locator("#brief-project-stage-idea-error")).toBeVisible();
  await expect(page.locator("#brief-project-stage-idea")).toBeFocused();
  await page.getByText("Es una idea que todavía no existe.", { exact: true }).click();
  await page.getByText("Lo lidero personalmente.", { exact: true }).click();
  await page.locator("#brief-team-context-solo").press("Enter");
  await expect(page.locator("#brief-project")).toBeVisible();
});

test("muestra un error recuperable si falla el envío", async ({ page }) => {
  await page.route("**/aplicar", async (route) => {
    if (route.request().method() === "POST") await route.abort("failed");
    else await route.continue();
  });
  await page.goto("/aplicar");
  await completeBrief(page);
  await page.getByRole("button", { name: "Enviar contexto" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "No pude enviar el contexto" })).toBeVisible();
});

test("ofrece fallback estático con touch y reduced motion", async ({ browser }) => {
  const context = await browser.newContext({
    baseURL: BASE_URL,
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  const pageErrors: Error[] = [];
  page.on("pageerror", (error) => pageErrors.push(error));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator("canvas")).toHaveCount(0);
  await expect(page.locator("#hero video")).toHaveCount(0);
  await expect(page.locator("#hero").getByRole("link", { name: "Ver proyectos" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Abrir menú" })).toBeVisible();
  const profile = page.locator("#perfil");
  await profile.scrollIntoViewIfNeeded();
  await expect(profile.locator("ol > li")).toHaveCount(3);
  const photo = profile.locator("img");
  await expect(photo).toHaveAttribute("alt", "Mario Morera frente a una interfaz de diseño en su pantalla");
  await expect.poll(() => photo.evaluate(e => (e as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  expect(await photo.evaluate(e => getComputedStyle(e).animationName)).toBe("none");
  await expect(page.locator("canvas")).toHaveCount(0);
  expect(pageErrors).toEqual([]);
  await context.close();
});

test("presenta el perfil y los proyectos con movimiento reducido en escritorio", async ({ browser }) => {
  const context = await browser.newContext({ baseURL: BASE_URL, viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const page = await context.newPage(); await page.goto("/#perfil");
  await expect(page.locator("#perfil ol > li")).toHaveCount(3);
  for (const slug of FEATURED_SLUGS) {
    await expect(page.locator(`[data-project-rail] a[href="/casos-de-exito/${slug}"]`)).toBeVisible();
  }
  await expect(page.locator("#proyectos video")).toHaveCount(0);
  await expect(page.locator("#brief")).toBeHidden();
  await expect(page.locator("canvas")).toHaveCount(0);
  await context.close();
});

test("alterna al modo claro, lo persiste y mantiene la home legible", async ({ page }) => {
  const pageErrors: Error[] = [];
  page.on("pageerror", (error) => pageErrors.push(error));
  await page.goto("/");

  // Default de marca: dark, sin preferencia guardada.
  await expect(page.locator("html")).toHaveClass(/dark/);
  await openDesktopUtilities(page);
  const toggle = page.getByRole("button", { name: /Cambiar a modo claro/ });
  await toggle.click();

  await expect(page.locator("html")).toHaveClass(/light/);
  await expect
    .poll(() => page.evaluate(() => window.localStorage.getItem("mm-theme")))
    .toBe("light");
  // El fondo pasa al marfil de marca y el titular sigue legible (tinta sobre papel).
  await expect
    .poll(() => page.evaluate(() => getComputedStyle(document.body).backgroundColor))
    .toBe("rgb(243, 240, 232)");
  const heading = page.getByRole("heading", { level: 1 });
  await expect(heading).toContainText("Software a medida");
  const headingColor = await heading.evaluate((node) => getComputedStyle(node).color);
  expect(headingColor).not.toBe("rgb(243, 240, 232)");

  // Anti-FOUC: tras recargar, la clase light ya está aplicada.
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/light/);
  await expect(page.locator("canvas")).toHaveCount(1);

  // Vuelta a oscuro desde el mismo control.
  await openDesktopUtilities(page);
  await page.getByRole("button", { name: /Cambiar a modo oscuro/ }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await expect
    .poll(() => page.evaluate(() => window.localStorage.getItem("mm-theme")))
    .toBe("dark");
  expect(pageErrors).toEqual([]);
});

async function expectStudioClosing(page: Page, language: "es" | "en" = "es") {
  const closing = page.locator('[data-service-section="closing"]');
  await expect(closing).toHaveClass(/banda-marfil/);
  await expect(closing.getByRole("heading", { level: 2 })).toHaveText(language === "es" ? "¿Tu web explica bien lo que haces?" : "Does your website explain what you do?");
  await expect(closing.getByRole("link", { name: language === "es" ? "Hablemos de tu web" : "Let's talk about your website" })).toHaveAttribute("href", language === "es" ? "/aplicar" : "/en/aplicar");
}

test("monta los MP4 de preview solo en las rutas que los usan", async ({ page }) => {
  await installPreviewVideoFixture(page);
  const integrations = [
    { path: "/", assets: [] },
    { path: "/estudio", assets: [] },
    { path: "/aplicar", assets: [{ id: "apertura-protegida", source: "minimalist-desktop.mp4" }] },
  ] as const;

  for (const integration of integrations) {
    await page.goto(integration.path);
    if (!integration.assets.length) await expect(page.locator('[data-motion-preview="enabled"]')).toHaveCount(0);
    if (integration.path === "/estudio") await expectStudioClosing(page);
    for (const asset of integration.assets) {
      const backdrop = page.locator(`[data-motion-asset="${asset.id}"]`);
      await expect(backdrop).toHaveCount(1);
      await expect(backdrop).toHaveAttribute("data-motion-preview", "enabled");
      await backdrop.scrollIntoViewIfNeeded();
      await expect(backdrop).toHaveAttribute("data-motion-video-status", "ready");
      await expect(backdrop.locator("video source[type='video/mp4']")).toHaveAttribute("src", new RegExp(`${asset.source}$`));
    }
  }
});

test("cruza el fondo abstracto con el tema y mantiene Cómo trabajo legible", async ({ page }) => {
  await installPreviewVideoFixture(page);
  await page.goto("/aplicar");
  const nucleus = page.locator('[data-motion-asset="apertura-protegida"]');
  await nucleus.scrollIntoViewIfNeeded();
  await expect(nucleus).toHaveAttribute("data-motion-video-status", "ready");
  const previewVideo = nucleus.locator("video[data-motion-video-preview='true']");
  await expect(previewVideo).toHaveClass(/opacity-100/);
  const layers = nucleus.locator("picture").locator("..");
  await expect(layers.nth(0)).toHaveClass(/opacity-100/);
  await expect(layers.nth(1)).toHaveClass(/opacity-0/);

  await openDesktopUtilities(page);
  await page.getByRole("button", { name: /Cambiar a modo claro/ }).click();
  await expect(previewVideo).toHaveClass(/opacity-0/);
  await expect.poll(() => previewVideo.evaluate((video) => (video as HTMLVideoElement).paused)).toBe(true);
  await expect(layers.nth(0)).toHaveClass(/opacity-0/);
  await expect(layers.nth(1)).toHaveClass(/opacity-100/);

  await page.goto("/#perfil");
  await expect(page.locator("html")).toHaveClass(/light/);
  await expect(page.locator("#perfil h2")).toHaveText("Soy Mario Morera.");
  // «Cómo trabajo» es la película de autor: queda en pared con texto blanco roto en los dos temas.
  const colors = await page.locator("#perfil").evaluate(e => ({ background: getComputedStyle(e).backgroundColor, heading: getComputedStyle(e.querySelector("h2")!).color }));
  expect(colors).toEqual({ background: "rgb(11, 11, 10)", heading: "rgb(236, 231, 221)" });
});

test("mantiene posters estaticos sin montar videos con movimiento reducido", async ({ browser }) => {
  const context = await browser.newContext({
    baseURL: BASE_URL,
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();

  await page.goto("/");
  const stage = page.locator("[data-hero-stage]");
  await expect(stage.locator("[data-stage-screen] img")).toBeVisible();
  await expect(stage.locator("video")).toHaveCount(0);

  await page.goto("/aplicar");
  const backdrop = page.locator('[data-motion-asset="apertura-protegida"]');
  await expect(backdrop).toHaveAttribute("data-motion-video-status", "reduced");
  await expect(backdrop.locator("img").first()).toBeAttached();
  await expect(page.locator("[data-motion-video]")).toHaveCount(0);

  await page.goto("/estudio");
  await expectStudioClosing(page);
  await expect(page.locator("[data-motion-video]")).toHaveCount(0);
  await context.close();
});

test("pausa la apertura al salir del viewport", async ({ page }) => {
  await page.goto("/");
  const video = page.locator("[data-hero-stage] video");
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => !el.paused)).toBe(true);
  await page.locator("#contacto").scrollIntoViewIfNeeded();
  await expect.poll(() => video.evaluateAll(nodes => nodes.every(el => (el as HTMLVideoElement).paused))).toBe(true);
});

test("usa Camera solo para Apertura móvil", async ({ browser }) => {
  const context = await browser.newContext({
    baseURL: BASE_URL,
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();
  await installPreviewVideoFixture(page);

  await page.goto("/aplicar");
  const opening = page.locator('[data-motion-asset="apertura-protegida"]');
  await opening.scrollIntoViewIfNeeded();
  await expect(opening).toHaveAttribute("data-motion-video-status", "ready");
  await expect(opening.locator("video source[type='video/mp4']")).toHaveAttribute("src", /camera-mobile\.mp4$/);

  await page.goto("/estudio");
  await expectStudioClosing(page);
  await expect(page.locator('video[data-motion-video-preview="true"]')).toHaveCount(0);
  await context.close();
});

test("recupera el poster si falla un MP4 local", async ({ page }) => {
  await page.route("**/motion/previews/minimalist-desktop.mp4", (route) => route.abort("failed"));
  await page.goto("/aplicar");
  const nucleus = page.locator('[data-motion-asset="apertura-protegida"]');
  await nucleus.scrollIntoViewIfNeeded();
  await expect(nucleus).toHaveAttribute("data-motion-video-status", "fallback");
  await expect(nucleus.locator("[data-motion-video]")).toHaveCount(0);
  await expect(nucleus.locator("picture img").first()).toBeAttached();
});

test("publica las cabeceras de seguridad en el build de producción", async ({ request }) => {
  test.skip(!process.env.PLAYWRIGHT_BASE_URL, "next dev no las aplica: necesita eval y sockets para la recarga en caliente");
  const response = await request.get("/");
  const headers = response.headers();
  const csp = headers["content-security-policy"];
  for (const directive of ["default-src 'self'", "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'self'"]) expect(csp).toContain(directive);
  expect(csp).not.toContain("unsafe-eval");
  expect(headers["x-frame-options"]).toBe("SAMEORIGIN");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["permissions-policy"]).toContain("camera=()");
});

test("publica canonical, hreflang, OG, JSON-LD y sitemap canónicos", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://mmorera.agency");
  await expect(page.locator('link[rel="alternate"][hreflang="es"]')).toHaveAttribute("href", "https://mmorera.agency");
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute("href", "https://mmorera.agency/en");
  await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute("content", "MMORERA");
  await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute("href", "https://mmorera.agency");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", "https://mmorera.agency/og/inicio-es.jpg");
  const [jsonLd, sitio] = await page.locator('script[type="application/ld+json"]').evaluateAll((scripts) => scripts.map((s) => JSON.parse(s.textContent ?? "{}")));
  expect(jsonLd["@type"]).toBe("Person");
  expect(jsonLd.url).toBe("https://mmorera.agency");
  expect(jsonLd.homeLocation).toBeUndefined();
  expect(jsonLd.sameAs).toBeUndefined();
  expect(sitio["@type"]).toBe("WebSite");
  expect(sitio.publisher).toMatchObject({ "@type": "Organization", name: "MMORERA", founder: { "@id": jsonLd["@id"] } });
  expect(await page.content()).not.toMatch(/Uruguay|es-UY|es_UY/);
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBeTruthy();
  const xml = await sitemap.text();
  for (const prefix of ["", "/en"]) for (const slug of [...FEATURED_SLUGS, "autohub-360"]) {
    expect(xml).toContain(`https://mmorera.agency${prefix}/casos-de-exito/${slug}<`);
  }
  for (const route of ["/sobre-mi", "/agentes", "/capacidades/ia-aplicada", "/casos-de-uso/lead-de-las-23-45", "/lab/bandeja"]) expect(xml).toContain(`https://mmorera.agency${route}<`);
  expect(xml).not.toContain("https://mmorera.agency/cv<");
});

test("abre las ramas: capacidades, casos de uso y Lab", async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto("/capacidades");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Nueve capacidades que se conectan entre sí.");
  const families = page.locator('section[aria-labelledby="capacidades-todas"] a');
  await expect(families).toHaveCount(9);
  await families.filter({ hasText: "CRM & operación" }).click();
  await expect(page).toHaveURL(/\/capacidades\/crm-y-operacion$/, { timeout: 30_000 });
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("CRM & operación");
  await expect(page.locator('section[aria-labelledby="familia-servicio"] a')).toHaveAttribute("href", "/sistemas");
  await page.goto("/en/capacidades/ia-aplicada");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Applied AI");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://mmorera.agency/en/capacidades/ia-aplicada");

  await page.goto("/casos-de-uso");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Problemas reales, contados de punta a punta.");
  await expect(page.locator('main li a[href^="/casos-de-uso/"]')).toHaveCount(3);
  // Cada tarjeta abre con un cuadro de su film: el gráfico del problema.
  const previews = page.locator("[data-use-case-preview] img");
  await expect(previews).toHaveCount(3);
  expect(await previews.evaluateAll((images) => images.every((image) => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0))).toBe(true);
  await page.goto("/casos-de-uso/lead-de-las-23-45");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("El lead de las 23:45");
  await expect(page.getByRole("tab")).toHaveCount(0);
  await expect(page.locator('section[aria-labelledby="caso-texto"] li')).toHaveCount(4);
  // AD Media ya no se usa como prueba (C10, PR #31): el ejemplo no enlaza a ese caso.
  await expect(page.locator('a[href*="/casos-de-exito/ad-media-solution"]')).toHaveCount(0);
  await expect(page.locator('section[aria-labelledby="caso-servicio"] a')).toHaveAttribute("href", "/agentes");

  await page.goto("/lab");
  await expect(page.locator('main a[href^="/lab/"]')).toHaveCount(2);
  await expect(page.locator("[data-lab-preview] img")).toHaveCount(2);
  // Debajo, las demos completas: cada una con su reel y un botón de demo que se abre fuera del sitio.
  const fullDemos = page.locator("[data-lab-full] li:has(h3)");
  await expect(fullDemos).toHaveCount(3);
  await expect(fullDemos.locator("h3")).toHaveText(["New Brothers Barbería", "Oficio", "Vespera"]);
  for (const demo of await fullDemos.all()) await expect(demo.locator('a[target="_blank"]').first()).toBeVisible();
  const reel = fullDemos.nth(2).getByRole("button", { name: /Reproducir el reel de Vespera/ });
  await reel.scrollIntoViewIfNeeded();
  await reel.hover();
  await expect.poll(() => fullDemos.nth(2).locator("video").evaluate((video: HTMLVideoElement) => !video.paused), { timeout: 15_000 }).toBe(true);
  await page.goto("/lab/bandeja");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Bandeja con agente");
  await expect(page.getByText("Datos de ejemplo", { exact: true })).toBeVisible();
  await page.goto("/en/lab/identidad-visual");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Visual identity studio");
});

test("las ramas largas se recorren por capítulos desde la barra flotante", async ({ page }) => {
  for (const { path, chapters, jump } of [
    // /sistemas suma «Cómo lo construyo» desde el PR #33: ahí vive lo técnico.
    { path: "/sistemas", chapters: ["Para quién", "Cómo funciona", "Casos", "Contratar", "Hablemos", "Cómo lo construyo"], jump: { name: "Contratar", id: "contratar" } },
    { path: "/", chapters: ["Inicio", "Servicios", "Proyectos", "El estudio", "Contacto"], jump: { name: "Proyectos", id: "proyectos" } },
  ]) {
    await page.goto(path);
    const dock = page.getByRole("navigation", { name: "Barra de navegación flotante" });
    await expect(dock.getByRole("button")).toHaveText([...chapters, ""]);
    // WhatsApp va dentro de la barra: no queda el botón suelto.
    await expect(page.getByRole("link", { name: "Escribir por WhatsApp" })).toHaveCount(0);
    // La barra se pinta antes de hidratar: con la máquina cargada, el primer
    // clic puede llegar antes y perderse. Se reintenta hasta que responde.
    const jumpButton = dock.getByRole("button", { name: jump.name });
    await expect(async () => {
      await jumpButton.click();
      await expect(page.locator(`#${jump.id}`)).toBeInViewport({ timeout: 4_000 });
    }).toPass({ timeout: 25_000 });
  }
  // En las páginas sin barra sigue el acceso directo a WhatsApp.
  await page.goto("/capacidades");
  await expect(page.getByRole("link", { name: "Escribir por WhatsApp" })).toHaveCount(1);
});

test("la demo guiada del agente responde, reconoce su límite y pasa a una persona", async ({ page }) => {
  await page.goto("/agentes");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Un agente que atiende, responde y agenda por ti, con una persona cuando hace falta.");
  await expect(page.getByText("Demo guiada · respuestas escritas de antemano · datos de muestra")).toBeVisible();
  const log = page.getByRole("log", { name: "Conversación de ejemplo" });
  await expect(log).toContainText("Hola, soy el asistente de la barbería.");
  await page.getByRole("button", { name: "¿Abren el sábado?" }).click();
  await expect(log).toContainText("el sábado abrimos de 9:00 a 14:00");
  await page.getByRole("button", { name: "Prefiero hablar con alguien." }).click();
  await expect(log).toContainText("La conversación pasó a una persona del equipo, con todo el contexto.");
  await expect(page.getByRole("button", { name: "¿Cuánto sale un corte con barba?" })).toHaveCount(0);
  await page.getByRole("button", { name: "Volver a empezar" }).click();
  await expect(page.getByRole("button", { name: "¿Abren el sábado?" })).toBeVisible();
  await expect(log).not.toContainText("La conversación pasó a una persona");
});

test("el CV vive en «Sobre mí», con la película de autor arriba", async ({ page }) => {
  await page.goto("/cv");
  await expect(page).toHaveURL(/\/sobre-mi#cv$/);
  await expect(page.locator("#cv")).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await page.goto("/en/cv");
  await expect(page).toHaveURL(/\/en\/sobre-mi#cv$/);
});

test("la cinemática de apertura se reproduce, se pausa y se puede retomar", async ({ page }) => {
  await page.goto("/");
  const stage = page.locator("[data-hero-stage]");
  const video = stage.locator("video");
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => !el.paused && el.currentTime > 0)).toBe(true);
  await stage.getByRole("button", { name: /pausar/i }).click();
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.paused)).toBe(true);
  await stage.getByRole("button", { name: /reproducir|reanudar/i }).click();
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => !el.paused)).toBe(true);
});

test("el póster de la apertura conserva el espacio de la película en móvil", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const stage = page.locator("[data-stage-screen]");
  await expect(stage).toBeVisible();
  const dimensions = () => stage.evaluate(el => {
    const { height, width } = el.getBoundingClientRect();
    return [Math.round(width), Math.round(height)];
  });
  const before = await dimensions();
  expect(before[1]).toBeGreaterThan(0);
  await expect.poll(() => stage.locator("video").evaluate((el: HTMLVideoElement) => el.readyState)).toBeGreaterThanOrEqual(2);
  expect(await dimensions()).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
