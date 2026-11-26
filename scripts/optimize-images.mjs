// Dev script (not part of the build): makes responsive WebP copies of every JPEG the
// site references, at client/public/images/opt/<name>-<width>.webp, and writes the
// list to client/src/data/optimized-images.json (read by OptimizedImage).
// Works in the sparse checkout: the original JPEGs are read from git, not from disk.
// Needs ImageMagick (`magick`). Run: node scripts/optimize-images.mjs
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const WIDTHS = [480, 768, 1280];
const outDir = path.join(root, "client/public/images/opt");
fs.mkdirSync(outDir, { recursive: true });

const srcFiles = execFileSync("git", ["ls-files", "client/src"], { cwd: root, encoding: "utf-8" })
  .split("\n")
  .filter((f) => /\.(tsx?|json)$/.test(f) && !f.endsWith("optimized-images.json"));
const refs = new Set();
for (const f of srcFiles) {
  const text = fs.readFileSync(path.join(root, f), "utf-8");
  for (const m of text.matchAll(/\/images\/[A-Za-z0-9_.-]+\.(?:jpe?g|JPE?G)/g)) refs.add(m[0]);
}

const manifest = {};
for (const ref of [...refs].sort()) {
  let blob;
  try {
    blob = execFileSync("git", ["show", `HEAD:client/public${ref}`], { cwd: root, maxBuffer: 64 << 20 });
  } catch {
    console.warn("not in git:", ref);
    continue;
  }
  const base = path.basename(ref).replace(/\.[^.]+$/, "");
  const widths = [];
  for (const w of WIDTHS) {
    const out = path.join(outDir, `${base}-${w}.webp`);
    if (!fs.existsSync(out)) {
      execFileSync("magick", ["-", "-auto-orient", "-strip", "-resize", `${w}x>`, "-quality", "62", `webp:${out}`], {
        input: blob,
      });
    }
    const real = Number(execFileSync("magick", ["identify", "-format", "%w", out], { encoding: "utf-8" }));
    if (!widths.includes(real)) widths.push(real);
    if (real < w) {
      // Source narrower than this step: keep the file under its real width only.
      if (real !== w) fs.renameSync(out, path.join(outDir, `${base}-${real}.webp`));
      break;
    }
  }
  manifest[ref] = { base: `/images/opt/${base}`, widths };
}
fs.writeFileSync(path.join(root, "client/src/data/optimized-images.json"), JSON.stringify(manifest, null, 1) + "\n");
console.log(`${Object.keys(manifest).length} images optimized`);
