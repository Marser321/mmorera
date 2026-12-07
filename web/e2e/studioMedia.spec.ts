import { expect, test } from "@playwright/test";

test("Fábricas cambia el video al cambiar de etapa y reserva el montaje para el final", async ({ page }) => {
  await page.goto("/fabricas#del-brief-a-la-pieza");
  const section = page.locator("[data-brief-to-piece]");
  const cases = section.getByRole("tablist").first().getByRole("tab");
  const stages = section.getByRole("tablist").last().getByRole("tab");
  const player = section.locator("video[controls]");
  for (const [index, files] of [
    [0, ["marea-alta-1", "marea-alta-2", "marea-alta-3", "marea-alta-4", "sobremesa"]],
    [1, ["dental-recepcion", "dental-pasillo", "dental-bandeja", "dental-puerta", "dental"]],
    [2, ["gimnasio-panel", "gimnasio-agenda", "gimnasio-app", "gimnasio-sesion", "gimnasio"]],
  ] as const) {
    await cases.nth(index).click();
    for (const [stage, file] of files.entries()) {
      await stages.nth(stage).click();
      await expect(player).toHaveCount(0);
      await section.getByRole("button", { name: /Ver (esta toma|lámina animada|la secuencia|el reel)/ }).click();
      await expect(player).toHaveAttribute("src", `/portfolio/fabrica/casos/${file}.mp4`);
    }
  }
});

test("Dentro del estudio reproduce la copia web y muestra la portada del proyecto seleccionado", async ({ page }) => {
  await page.goto("/#muestras");
  const screenings = page.locator("[data-studio-screenings]");
  const video = screenings.locator("video");
  await expect(screenings.locator('a[href*="drive.google.com"]')).toHaveCount(0);
  for (const id of ["clinica-dental", "clinica-estetica", "fabrica-de-contenido", "crm-a-medida"]) {
    const choice = screenings.locator(`[data-screening="${id}"]`);
    await choice.click();
    await expect(choice).toHaveAttribute("aria-pressed", "true");
    await expect(video).toHaveAttribute("poster", `/portfolio/servicios-estudio/portadas/${id}.webp`);
    await expect(video).toHaveAttribute("src", /^\/portfolio\//);
  }
  await screenings.getByRole("button", { name: /Reproducir/ }).click();
  await expect(video).toHaveAttribute("controls", "");
});

test("Sistemas sincroniza el montaje de Flow y reproduce desde la escena seleccionada", async ({ page }) => {
  await page.goto("/sistemas#recorrido-del-sistema");
  const story = page.locator("[data-systems-map]");
  const active = story.locator("[data-system-beat]");
  const player = story.locator("video");
  await expect(player).toHaveAttribute("preload", "none");
  await expect(story.getByRole("group").getByRole("button")).toHaveCount(4);

  await story.getByRole("button", { name: "Ver recorrido" }).click();
  await expect(player).toHaveAttribute("data-visible", "true");
  await expect(active).toHaveAttribute("data-system-beat", "gap", { timeout: 12_000 });
  await story.getByRole("button", { name: "Pausar recorrido" }).click();
  await expect.poll(() => player.evaluate(video => (video as HTMLVideoElement).paused)).toBe(true);

  await story.getByRole("button", { name: "El equipo la recibe" }).click();
  await expect(active).toHaveAttribute("data-system-beat", "system");
  await expect(story.locator("ol li")).toHaveCount(5);
  await expect(player).toHaveAttribute("data-visible", "false");
  await story.getByRole("button", { name: "Ver recorrido" }).click();
  await expect(player).toHaveAttribute("data-visible", "true");
  await expect.poll(() => player.evaluate(video => (video as HTMLVideoElement).currentTime)).toBeGreaterThan(15);
});
