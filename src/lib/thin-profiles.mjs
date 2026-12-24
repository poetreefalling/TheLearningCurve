// Which directory profiles are thin, and so kept out of search until their write-up exists.
// One source of truth for both the profile page (noindex) and the sitemap filter in
// astro.config.mjs, so a thin profile is never both noindexed and listed. Reads the files
// directly because astro.config runs before content collections load.
import fs from 'node:fs';
import path from 'node:path';

// A profile is indexable once its write-up body has at least this many words.
export const MIN_WRITEUP_WORDS = 400;

// The project root: builds and dev both run from it (import.meta.url moves when the page is bundled).
const ROOT = process.cwd();

export function writeupWords(markdown) {
  const body = markdown.replace(/^---[\s\S]*?\n---/, '');
  const text = body.replace(/\]\([^)]*\)/g, ']').replace(/[#*_`>\[\]-]/g, ' ');
  return (text.match(/[A-Za-z\u00C0-\u024F'’]+/g) ?? []).length;
}

let cache;
/**
 * Profiles kept in search while their write-up is pending: ones already ranking, listed with the
 * evidence in src/data/directory/index-allowlist.json. Remove an id once its write-up lands.
 */
export function allowListed() {
  const f = path.join(ROOT, 'src/data/directory/index-allowlist.json');
  if (!fs.existsSync(f)) return new Set();
  const ids = JSON.parse(fs.readFileSync(f, 'utf8')).profiles.map((x) => x.id);
  const known = allProducts();
  const unknown = ids.filter((id) => !known.has(id));
  if (unknown.length) throw new Error(`index-allowlist.json names unknown products: ${unknown.join(', ')}`);
  return new Set(ids);
}

/** Product ids whose write-up meets MIN_WRITEUP_WORDS, plus the allow-list. */
export function indexableProducts() {
  if (cache) return cache;
  const dir = path.join(ROOT, 'src/content/writeups/products');
  const ids = new Set();
  if (fs.existsSync(dir)) {
    for (const f of fs.readdirSync(dir)) {
      if (!f.endsWith('.md')) continue;
      if (writeupWords(fs.readFileSync(path.join(dir, f), 'utf8')) >= MIN_WRITEUP_WORDS) ids.add(f.slice(0, -3));
    }
  }
  for (const id of allowListed()) ids.add(id);
  cache = ids;
  return ids;
}

/** All product ids in the directory (file name is the id). */
export function allProducts() {
  const dir = path.join(ROOT, 'src/data/directory/products');
  return new Set(fs.readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5)));
}

/** True for a /discover/<product>/ URL whose profile is still thin. */
export function isThinProfileUrl(url) {
  const m = /\/discover\/([a-z0-9-]+)\/?$/.exec(new URL(url, 'https://x').pathname);
  if (!m) return false;
  return allProducts().has(m[1]) && !indexableProducts().has(m[1]);
}
