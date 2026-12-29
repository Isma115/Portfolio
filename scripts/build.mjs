// Build para Cloudflare Pages: genera dist/ con la home en la raiz
// (index.html en /, assets/ y shared/), sin tests ni archivos locales.
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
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

cpSync(join(frontend, "home"), dist, {
  recursive: true,
  filter: isPublishable,
});
cpSync(join(frontend, "shared"), join(dist, "shared"), {
  recursive: true,
  filter: isPublishable,
});

// La home pasa de frontend/home/ a la raiz de dist/: ../shared/ -> ./shared/
const indexPath = join(dist, "index.html");
writeFileSync(
  indexPath,
  readFileSync(indexPath, "utf8").replaceAll("../shared/", "./shared/"),
  "utf8",
);

// cyberpunk.css referenciaba ../home/assets/; en dist assets/ cuelga de la raiz.
const cyberpunkPath = join(dist, "shared", "cyberpunk.css");
writeFileSync(
  cyberpunkPath,
  readFileSync(cyberpunkPath, "utf8").replaceAll("../home/assets/", "../assets/"),
  "utf8",
);

console.log("Build listo en dist/ (index.html en la raiz)");
