import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { SITE } from '../site.config';
import { existsSync, statSync } from 'node:fs';

export type Article = CollectionEntry<'articles'>;

const branch = process.env.CF_PAGES_BRANCH;
/** Cloudflare preview builds (any branch but main), local dev, or an explicit flag. */
export const SHOW_UNPUBLISHED =
  import.meta.env.DEV || (!!branch && branch !== 'main') || process.env.SHOW_UNPUBLISHED === '1';
/** Production builds refuse to publish an article that still has editor flags in it. */
export const PUBLISH_CHECKS = process.env.PUBLISH_CHECKS === '1' || branch === 'main';

const NOW = new Date();

export const slugOf = (a: Article) => a.id.split('/').pop()!;
export const urlOf = (a: Article) => `/${a.data.section}/${slugOf(a)}/`;
export const isLive = (a: Article) => !a.data.draft && a.data.published <= NOW;
export const isVisible = (a: Article) => SHOW_UNPUBLISHED || isLive(a);

export const heroSrc = (a: Article, variant: '' | '-1200' | '-card' | '-og' = '') => {
  if (a.data.hero.src) return a.data.hero.src;
  const ext = variant === '-og' ? 'jpg' : 'webp';
  return `/images/articles/${slugOf(a)}${variant}.${ext}`;
};

export const heroCredit = (a: Article) =>
  a.data.hero.credit ??
  ({
    documentary: '',
    risograph: 'Illustration: The Learning Curve',
    screenshot: 'Screenshot: The Learning Curve',
  })[a.data.hero.style];

// Library, guide and trends articles published from this slot on must end with a quiz or poll.
const READER_CHECKS_FROM = new Date('2026-11-06T00:00:00+11:00');

const FLAG = /\[(JIM|TO VERIFY)\b[^\]]*\]/;

let checked = false;
function check(all: Article[]) {
  if (checked) return;
  checked = true;
  const problems: string[] = [];
  for (const a of all) {
    const body = a.body ?? '';
    const where = `src/content/articles/${a.id}`;
    a.data.researchCards.forEach((_, i) => {
      if (!new RegExp(`<ResearchCard\\s+n=\\{${i}\\}`).test(body)) {
        problems.push(`${where}: researchCards[${i}] is never placed (add <ResearchCard n={${i}} /> in the body)`);
      }
    });
    a.data.charts.forEach((c) => {
      if (!body.includes(`<Chart id="${c.id}"`)) {
        problems.push(`${where}: chart "${c.id}" is never placed (add <Chart id="${c.id}" /> in the body)`);
      }
    });
    if (
      PUBLISH_CHECKS && !a.data.draft && !a.data.readerCheck &&
      ['library', 'guide', 'trends'].includes(a.data.kind) && a.data.published >= READER_CHECKS_FROM
    ) {
      problems.push(`${where}: needs a readerCheck (a quiz or a poll; see docs/editorial.md section 11)`);
    }
    if (a.data.audio) {
      const file = `public${a.data.audio.src}`;
      if (!existsSync(file)) problems.push(`${where}: audio.src ${a.data.audio.src} is not in public/`);
      else if (statSync(file).size !== a.data.audio.bytes) {
        problems.push(`${where}: audio.bytes is ${a.data.audio.bytes} but ${file} is ${statSync(file).size} bytes`);
      }
    }
    const inlinePoll = body.includes('<ReaderPoll');
    if (a.data.readerCheck?.placement === 'inline' && !inlinePoll) {
      problems.push(`${where}: readerCheck.placement is "inline" but the body has no <ReaderPoll />`);
    }
    if (inlinePoll && a.data.readerCheck?.placement !== 'inline') {
      problems.push(`${where}: the body places <ReaderPoll /> but readerCheck.placement isn't "inline"`);
    }
    if (
      PUBLISH_CHECKS && !a.data.draft && a.data.library && a.data.published >= READER_CHECKS_FROM &&
      (!a.data.library.verdict || !a.data.library.category)
    ) {
      problems.push(`${where}: library needs a verdict and a category for the evidence map (docs/editorial.md section 5)`);
    }
    if (PUBLISH_CHECKS && !a.data.draft) {
      const flagged = [body, JSON.stringify(a.data)].join('\n').match(FLAG);
      if (flagged) problems.push(`${where}: still contains ${flagged[0].slice(0, 60)}… Resolve it or set draft: true.`);
    }
  }
  if (problems.length) throw new Error('Article checks failed:\n  ' + problems.join('\n  '));
}

// No two published articles may share a hero image. Compares a 16×16 difference hash of each
// article's card image, so re-encoded or re-graded copies of the same picture are caught too.
let heroesChecked = false;
async function checkHeroes(all: Article[]) {
  if (heroesChecked) return;
  heroesChecked = true;
  const { default: sharp } = await import('sharp');
  const { existsSync } = await import('node:fs');
  // Published articles are compared with each other and with drafts (including the samples),
  // so a sample's placeholder can't be reused. Drafts aren't compared with each other.
  const hashes: { slug: string; draft: boolean; bits: boolean[] }[] = [];
  for (const a of all) {
    const src = a.data.hero.src ?? `/images/articles/${slugOf(a)}-card.webp`;
    const file = `public${src}`;
    if (!existsSync(file)) continue;
    const px = await sharp(file).greyscale().resize(17, 16, { fit: 'fill' }).raw().toBuffer();
    const bits: boolean[] = [];
    for (let r = 0; r < 16; r++) for (let c = 0; c < 16; c++) bits.push(px[r * 17 + c] > px[r * 17 + c + 1]);
    hashes.push({ slug: slugOf(a), draft: !!a.data.draft, bits });
  }
  const problems: string[] = [];
  for (let i = 0; i < hashes.length; i++)
    for (let j = i + 1; j < hashes.length; j++) {
      if (hashes[i].draft && hashes[j].draft) continue;
      const d = hashes[i].bits.reduce((n, b, k) => n + (b !== hashes[j].bits[k] ? 1 : 0), 0);
      if (d <= 24) problems.push(`"${hashes[i].slug}" and "${hashes[j].slug}" use the same hero image (difference ${d}/256). Give one a new image.`);
    }
  if (problems.length) throw new Error('Hero image checks failed:\n  ' + problems.join('\n  '));
}

/** Every article readers can see in this build, newest first. */
export async function getArticles(section?: string) {
  const all = await getCollection('articles');
  check(all);
  await checkHeroes(all);
  return all
    .filter(isVisible)
    .filter((a) => !section || a.data.section === section)
    .sort((a, b) => b.data.published.valueOf() - a.data.published.valueOf());
}

export async function getPlatform(id: string) {
  return getEntry('platforms', id);
}

/** True when any platform the article covers has an affiliate link set. */
export async function hasAffiliateLinks(a: Article) {
  const ids = new Set(a.data.platforms.map((p) => p.id));
  if (a.data.review) ids.add(a.data.review.platform.id);
  for (const id of ids) {
    const p = await getEntry('platforms', id);
    if (p?.data.affiliateUrl) return true;
  }
  return false;
}

export function readingTime(a: Article) {
  const words = (a.body ?? '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

const fmt = (opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-AU', { timeZone: SITE.timezone, ...opts });
export const formatDate = (d: Date) => fmt({ day: 'numeric', month: 'long', year: 'numeric' }).format(d);
export const formatShortDate = (d: Date) => fmt({ day: 'numeric', month: 'short' }).format(d);
export const formatSlot = (d: Date) =>
  fmt({ weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).format(d);

/** srcset for the hero, when it uses the generated image set */
export const heroSrcset = (a: Article) =>
  a.data.hero.src ? undefined : `${heroSrc(a, '-card')} 800w, ${heroSrc(a, '-1200')} 1200w, ${heroSrc(a)} 2000w`;
