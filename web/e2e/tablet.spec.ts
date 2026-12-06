import { expect, test, type Locator, type Page } from "@playwright/test";

/** Un toque real en el centro del elemento, como un dedo en la pantalla. */
async function tap(page: Page, target: Locator) {
  await target.scrollIntoViewIfNeeded();
  const box = await target.boundingBox();
  expect(box).not.toBeNull();
  await page.touchscreen.tap(box!.x + box!.width / 2, box!.y + box!.height / 2);
}

test.describe("Safari en iPad", () => {
  test.beforeEach(({ browserName }) => {
    test.skip(browserName !== "webkit", "estas fallas son propias de Safari con pantalla táctil");
  });

  for (const [title, path] of [["Proyectos", "/casos-de-exito"], ["El estudio", "/sobre-mi"]]) {
    test(`la cabecera lleva a ${title} con un toque`, async ({ page }) => {
      await page.goto("/");
      const nav = page.getByRole("navigation", { name: "Navegación principal" });
      await tap(page, nav.getByRole("link", { name: title, exact: true }));
      await expect(page).toHaveURL(new RegExp(`${path}$`));
    });
  }

  for (const slug of ["sobremesa", "oficio", "gimnasio-premium", "te-cargo"]) {
    test(`la tarjeta de ${slug} abre su ficha con un toque`, async ({ page }) => {
      await page.goto("/");
      const path = `/casos-de-exito/${slug}`;
      const project = page.locator(`[data-project-rail] a[href="${path}"]`);
      await tap(page, project);
      await expect(page).toHaveURL(new RegExp(`${path}$`));
      await expect(page.getByRole("main").getByRole("link", { name: "Explorar la demo", exact: true }).first()).toBeVisible();
    });
  }
});
