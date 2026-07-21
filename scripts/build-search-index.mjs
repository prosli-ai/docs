// Builds a static search index from the MDX pages so the header search works on a
// fully static site, with no external service. Runs on `prebuild` (and can be run by
// hand). Output: public/search-index.json — an array of { title, href, text }.
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const APP = join(here, "..", "app");

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else if (name === "page.mdx") out.push(p);
  }
  return out;
}

function hrefFromPath(file) {
  const rel = file.slice(APP.length).replace(/\\/g, "/").replace(/\/page\.mdx$/, "");
  return rel === "" ? "/" : rel;
}

function extract(raw) {
  let title = "";
  const m = raw.match(/export const metadata\s*=\s*\{[^}]*title:\s*["'`]([^"'`]+)["'`]/);
  if (m) title = m[1];
  const text = raw
    .replace(/export const metadata[^\n]*\n/, "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[#>*_`|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!title) {
    const h = raw.match(/^#\s+(.+)$/m);
    title = h ? h[1].trim() : "Untitled";
  }
  return { title, text: text.slice(0, 1400) };
}

const index = walk(APP).map((f) => {
  const { title, text } = extract(readFileSync(f, "utf8"));
  return { title, href: hrefFromPath(f), text };
});

writeFileSync(join(here, "..", "public", "search-index.json"), JSON.stringify(index));
console.log(`search-index.json: ${index.length} pages`);
