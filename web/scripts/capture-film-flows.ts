#!/usr/bin/env node
/**
 * Capturas de los films insignia que no salen de un recorrido simple.
 *
 * Cada caso suma su objetivo en scripts/capture-targets/<slug>.ts (ver
 * scripts/lib/capture.ts); se cargan solos. Las capturas propias de L&B,
 * AD Media, Mr. Studio y Truckers Choice salieron con esos casos (12/12,
 * central #122).
 *
 * Uso:
 *   npx tsx scripts/capture-film-flows.ts               (todas)
 *   npx tsx scripts/capture-film-flows.ts doge-sm       (una)
 */
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium, type Browser } from "playwright";
import type { CaptureTarget } from "./lib/capture";

/** Objetivos de cada caso en su propio archivo (scripts/capture-targets/*.ts). */
async function kitTargets() {
  const dir = path.join(process.cwd(), "scripts/capture-targets");
  const targets: Record<string, (browser: Browser) => Promise<string[]>> = {};
  if (!existsSync(dir)) return targets;
  for (const file of readdirSync(dir).filter((name) => name.endsWith(".ts"))) {
    const loaded = (await import(pathToFileURL(path.join(dir, file)).href)) as { target?: CaptureTarget };
    if (loaded.target) targets[loaded.target.name] = loaded.target.capture;
  }
  return targets;
}

async function main() {
  const only = process.argv[2];
  const all = await kitTargets();
  if (only && !all[only]) throw new Error(`Captura desconocida: ${only} (${Object.keys(all).join(", ")})`);
  const browser = await chromium.launch();
  try {
    for (const [name, capture] of Object.entries(all)) {
      if (only && name !== only) continue;
      const files = await capture(browser);
      for (const file of files) console.log(`${name}: ${path.relative(process.cwd(), file)}`);
    }
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
