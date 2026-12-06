import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import path from "node:path";
import { HERO_CHAPTERS, HERO_STAGE_MS, heroProject } from "./heroStage";
import { TECH_STACK } from "./techStack";

describe("escenario de cine y partículas", () => {
  it("alterna los cuatro casos en el orden del portafolio, con glifos dibujables distintos", () => {
    assert.deepEqual(HERO_CHAPTERS.map(chapter => chapter.slug), ["sobremesa", "oficio", "te-cargo", "gimnasio-premium"]);
    assert.equal(new Set(HERO_CHAPTERS.map(chapter => chapter.tech)).size, HERO_CHAPTERS.length);
    for (const chapter of HERO_CHAPTERS) assert.ok(TECH_STACK.find(tech => tech.name === chapter.tech)?.Icon);
    assert.ok(HERO_STAGE_MS.logo >= 3500 && HERO_STAGE_MS.film > HERO_STAGE_MS.logo);
  });

  it("cada glifo tiene un proyecto y un adelanto local que se puede ver entero también en móvil", () => {
    for (const chapter of HERO_CHAPTERS) {
      const { title, reel } = heroProject(chapter);
      for (const language of ["es", "en"] as const) assert.ok(title[language] && chapter.line[language]);
      for (const src of [reel.mp4, reel.poster]) assert.ok(existsSync(path.join(process.cwd(), "public", src)), src);
    }
    assert.equal(heroProject(HERO_CHAPTERS[0]).reel.mp4, "/portfolio/sobremesa/teaser.mp4");
  });
});
