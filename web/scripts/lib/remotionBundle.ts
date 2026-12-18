import { execSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { bundle } from "@remotion/bundler";

/**
 * Lo que comparten los renders fuera de Next (films y piezas de redes):
 *
 * - Remotion no publica su compositor para Windows ARM64: en esa máquina se usa
 *   el binario x64 (corre emulado) desde .remotion-bin/, que se baja de npm la
 *   primera vez (`npm pack @remotion/compositor-win32-x64-msvc`).
 * - En el sitio las imágenes viven en /portfolio/…; el bundle sirve public/ en
 *   otra ruta, así que se copia public/portfolio a su raíz y las rutas resuelven
 *   igual que en el sitio.
 * - Cada bundle es una copia de public/ entera más public/portfolio (~785 MB) en
 *   la carpeta temporal del sistema. Se borra sola cuando el proceso termina,
 *   bien o mal; si el proceso murió sin poder borrarla (SIGKILL, corte de luz),
 *   el próximo bundle la encuentra por su marca y la borra.
 */

const ROOT = process.cwd();
const REMOTION_VERSION = "4.0.490";
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PREFIJO = "remotion-webpack-bundle-";
const MARCA = ".mmorera-bundle.json";

/** Compositor x64 para Windows ARM64 (emulado); en las demás plataformas, el de npm. */
export function binariesDirectory() {
  if (!(process.platform === "win32" && os.arch() === "arm64")) return null;
  const dir = path.join(ROOT, ".remotion-bin");
  const pkg = path.join(dir, "package");
  if (!existsSync(path.join(pkg, "remotion.exe")) && !existsSync(path.join(pkg, "ffmpeg.exe"))) {
    mkdirSync(dir, { recursive: true });
    execSync(`npm pack @remotion/compositor-win32-x64-msvc@${REMOTION_VERSION}`, { cwd: dir, stdio: "inherit" });
    execSync(`tar -xzf remotion-compositor-win32-x64-msvc-${REMOTION_VERSION}.tgz`, { cwd: dir, stdio: "inherit" });
  }
  return pkg;
}

export const browserExecutable = () => (process.platform === "win32" && existsSync(CHROME) ? CHROME : null);

const abiertos = new Set<string>();

/** Borra un bundle ya usado. No hace falta llamarla: igual se borra al terminar el proceso. */
export function borrarBundle(serveUrl: string) {
  rmSync(serveUrl, { recursive: true, force: true });
  abiertos.delete(serveUrl);
}

function borrarAbiertos() {
  for (const dir of [...abiertos]) {
    try {
      borrarBundle(dir);
    } catch {
      // Si no se puede borrar ahora, el próximo bundle lo encuentra por su marca.
    }
  }
}

/** Al cortar por señal, Remotion no llega a cerrar su Chrome ni su ffmpeg: se cierran acá para que no queden sueltos. */
function cerrarHijos() {
  if (process.platform === "win32") return;
  try {
    execSync(`pkill -TERM -P ${process.pid}`, { stdio: "ignore" });
  } catch {
    // Sin hijos: pkill sale con 1.
  }
}

let enganchado = false;
function borrarAlSalir() {
  if (enganchado) return;
  enganchado = true;
  // "exit" llega al terminar bien, con process.exit y con un error sin atrapar.
  process.on("exit", borrarAbiertos);
  // Las señales cortan sin pasar por "exit": se cierra lo abierto y se sale con el código de siempre.
  for (const [senal, numero] of [["SIGINT", 2], ["SIGTERM", 15], ["SIGHUP", 1]] as const) {
    process.once(senal, () => {
      cerrarHijos();
      borrarAbiertos();
      process.exit(128 + numero);
    });
  }
}

function sigueVivo(pid: number) {
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return (error as NodeJS.ErrnoException).code === "EPERM";
  }
}

/** Borra los bundles de estos scripts cuyo proceso ya no existe. Los que no tienen la marca (otros proyectos) no se tocan. */
function barrerHuerfanos() {
  const tmp = os.tmpdir();
  let nombres: string[];
  try {
    nombres = readdirSync(tmp).filter((nombre) => nombre.startsWith(PREFIJO));
  } catch {
    return;
  }
  for (const nombre of nombres) {
    const dir = path.join(tmp, nombre);
    let pid: unknown;
    try {
      pid = JSON.parse(readFileSync(path.join(dir, MARCA), "utf8")).pid;
    } catch {
      continue;
    }
    if (typeof pid !== "number" || pid === process.pid || sigueVivo(pid)) continue;
    rmSync(dir, { recursive: true, force: true });
    console.log(`Borré un bundle que dejó un render cortado (proceso ${pid}): ${dir}`);
  }
}

/** Empaqueta una raíz de Remotion con el alias `@` y la carpeta portfolio en la raíz del bundle. */
export async function bundleRoot(entry: string) {
  barrerHuerfanos();
  borrarAlSalir();
  const serveUrl = await bundle({
    entryPoint: path.join(ROOT, entry),
    publicDir: path.join(ROOT, "public"),
    webpackOverride: (config) => ({ ...config, resolve: { ...config.resolve, alias: { ...(config.resolve?.alias ?? {}), "@": path.join(ROOT, "src") } } }),
    // Se anota apenas existe la carpeta, para borrarla aunque el empaquetado falle a mitad.
    onDirectoryCreated: (dir) => {
      abiertos.add(dir);
      writeFileSync(path.join(dir, MARCA), JSON.stringify({ pid: process.pid, entry, creado: new Date().toISOString() }));
    },
  });
  cpSync(path.join(ROOT, "public/portfolio"), path.join(serveUrl, "portfolio"), { recursive: true });
  return serveUrl;
}
