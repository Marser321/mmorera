import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { visibleMetric } from "@/components/premium/CaseProofCard";
import { caseJsonLd, caseMetadata } from "@/lib/caseSeo";
import { CAPABILITY_CASES } from "./capabilityCases";
import { PROJECT_CASES } from "./projectCases";
import { SERVICE_PAGES } from "./servicePages";
import { SERVICE_SOLUTIONS } from "./solutionsData";
import { USE_CASE_FILMS } from "./films/systemsFilms";

// Los proyectos hechos para AD Media Solution y América Trámites salieron del sitio (Mario, 12/12; central #122).
const REMOVED_SLUGS = ["ad-media-solution", "america-tramites", "fenix-medical-center", "lb-elite-wash-detail", "mr-studio-tattoo", "rangel-oviedo-group", "truckers-choice"];
const WITH_PROOF = ["new-brothers-barberia", "clinica-aurea", "dental-norte", "tienda-3d-plus"];
const AD_MEDIA = /AD\s*Media|Am[eé]rica\s*Tr[aá]mites/i;

describe("ficha de prueba de los casos", () => {
  it("los casos destacados del plan tienen ficha con problema, presente y número", () => {
    for (const slug of WITH_PROOF) {
      const project = PROJECT_CASES.find((item) => item.slug === slug);
      assert.ok(project?.proof, `${slug} no tiene ficha`);
      for (const language of ["es", "en"] as const) {
        assert.ok(project.proof.problem[language].trim(), `${slug}: falta el problema en ${language}`);
        assert.ok(project.proof.now[language].trim(), `${slug}: falta lo que hace hoy en ${language}`);
        assert.ok(project.proof.metric.label[language].trim(), `${slug}: falta la etiqueta del número en ${language}`);
      }
    }
  });

  it("un número sin verificar no se publica", () => {
    const proof = PROJECT_CASES.find((item) => item.proof)!.proof!;
    assert.equal(visibleMetric({ ...proof, metric: { ...proof.metric, verified: false } }), null);
    assert.deepEqual(visibleMetric({ ...proof, metric: { ...proof.metric, verified: true } }), { ...proof.metric, verified: true });
  });

  it("la ficha no promete resultados de negocio en porcentajes ni montos", () => {
    for (const project of PROJECT_CASES) {
      if (!project.proof) continue;
      const text = JSON.stringify(project.proof);
      assert.doesNotMatch(text, /%|\$|USD|€/, `${project.slug}: la ficha tiene un porcentaje o un monto`);
    }
  });
});

describe("sin los proyectos retirados", () => {
  it("ninguno queda como caso", () => {
    const slugs = PROJECT_CASES.map((item) => item.slug);
    for (const slug of REMOVED_SLUGS) assert.ok(!slugs.includes(slug), `${slug} sigue como caso`);
  });

  it("AD Media y América Trámites no figuran en ningún caso ni en sus metadatos", () => {
    for (const project of PROJECT_CASES) {
      assert.doesNotMatch(JSON.stringify(project), AD_MEDIA, `${project.slug}: datos del caso`);
      for (const language of ["es", "en"] as const) {
        assert.doesNotMatch(JSON.stringify(caseMetadata(project, language)), AD_MEDIA, `${project.slug}: metadatos`);
        assert.doesNotMatch(JSON.stringify(caseJsonLd(project, language)), AD_MEDIA, `${project.slug}: JSON-LD`);
      }
    }
  });

  it("ninguno se usa como prueba", () => {
    const capabilitySlugs = Object.values(CAPABILITY_CASES).flat().map((entry) => entry.slug);
    for (const slug of REMOVED_SLUGS) {
      assert.ok(!capabilitySlugs.includes(slug), `${slug} sigue en las capacidades`);
      for (const page of Object.values(SERVICE_PAGES)) assert.ok(!JSON.stringify(page).includes(slug), `${slug} sigue en una página de servicio`);
      assert.ok(!SERVICE_SOLUTIONS.some((solution) => solution.proofSlug === slug), `${slug} sigue como prueba de una solución`);
      for (const film of USE_CASE_FILMS) assert.ok(!film.seenIn?.some((item) => item.slug === slug), `${film.id}: ${slug} sigue en «visto en»`);
    }
  });
});
