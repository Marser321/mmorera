import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import path from "node:path";
import { HERO_STAGE } from "./heroStage";
import { getProjectCase } from "./projectCases";

describe("portada de Sobremesa", () => {
  it("abre una ficha del portfolio", () => {
    assert.ok(getProjectCase(HERO_STAGE.slug));
  });

  it("tiene originales adaptados a escritorio y teléfono, con pósters locales", () => {
    assert.notEqual(HERO_STAGE.aspect.desktop.video, HERO_STAGE.aspect.mobile.video);
    for (const media of Object.values(HERO_STAGE.aspect)) {
      for (const file of [media.poster, media.video]) {
        assert.ok(existsSync(path.join(process.cwd(), "public", file)), file);
      }
    }
  });
});
