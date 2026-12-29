// Build para Cloudflare Pages: copia frontend/ a dist/ sin tests ni
// archivos locales, y redirige la raiz a /home/ (donde vive index.html).
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const frontend = join(root, "frontend");
const dist = join(root, "dist");

const isPublishable = (src) =>
  !src.endsWith(".test.cjs") && !src.endsWith(".DS_Store");

if (!existsSync(join(frontend, "home", "index.html"))) {
  throw new Error("No se encuentra frontend/home/index.html");
}

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

cpSync(join(frontend, "home"), join(dist, "home"), {
  recursive: true,
  filter: isPublishable,
});
cpSync(join(frontend, "shared"), join(dist, "shared"), {
  recursive: true,
  filter: isPublishable,
});

writeFileSync(join(dist, "_redirects"), "/ /home/ 301\n", "utf8");
console.log("Build listo en dist/ (raiz -> /home/)");
