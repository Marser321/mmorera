import { expect, test } from "@playwright/test";

for (const width of [390, 1440]) {
  test(`Oficio personaliza la demo del salón y conserva su origen a ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    const visitas: { evento: string; pagina: string }[] = [];
    await page.route("**/api/visita", (route) => {
      visitas.push(route.request().postDataJSON());
      return route.fulfill({ status: 204 });
    });
    // La prueba verifica el destino sin operar el salón público.
    await page.route(/^https:\/\/(oficio\.mmorera\.agency|srv1803764\.hstgr\.cloud:8443)\//, (route) =>
      route.fulfill({ contentType: "text/html", body: "<main>Ejemplo</main>" }),
    );
    await page.goto("/oficio/salon-ejemplo?de=otra-campana");
    const main = page.locator("main#contenido-principal");
    await expect(main.getByText(/Preparada para Salon Ejemplo/)).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/demos\/salones$/);
    await expect.poll(() => visitas).toContainEqual({
      pagina: "/demos/salones", evento: "vista", de: "salon-ejemplo", detalle: null,
    });
    const contactos = main.locator('a[href^="https://wa.me/"]');
    await expect(contactos).toHaveCount(3);
    await expect(page.getByRole("link", { name: "Escribir por WhatsApp", exact: true })).toHaveCount(1);
    for (const contacto of await contactos.all()) {
      const href = new URL((await contacto.getAttribute("href"))!);
      expect(href.searchParams.get("text")).toContain("soy de Salon Ejemplo");
    }
    await expect(main.locator("iframe")).toHaveCount(0);
    for (const id of ["reserva", "agenda", "ficha"]) {
      const escena = main.locator(`[data-escena="${id}"]`);
      await escena.press("Enter");
      await expect(escena).toHaveAttribute("aria-pressed", "true");
      await expect(main.locator("#demo")).toBeFocused();
      await expect(main.locator("iframe")).toHaveAttribute("src", id === "reserva" ? /\/estetica/ : /#demo-beauty/);
      await expect.poll(() => visitas).toContainEqual({
        pagina: "/demos/salones", evento: "escena", de: "salon-ejemplo", detalle: id,
      });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
    expect(visitas.filter((v) => v.evento === "vista" && v.pagina === "/demos/salones")).toHaveLength(1);
    await page.goto("/demos");
    await page.locator('a[href="/demos/salones"]').click();
    await expect(page).toHaveURL(/\/demos\/salones$/);
    await expect(page.getByText("Demostración con datos de ejemplo", { exact: true }).first()).toBeVisible();
    await expect(page.locator("[data-escena]")).toHaveCount(3);
    await expect(page.getByText(/Preparada para Salon Ejemplo/)).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}
