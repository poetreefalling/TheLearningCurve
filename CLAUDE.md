# The Learning Curve

thelearningcurve.net is an independent media and intelligence platform exploring the technologies,
ideas, research and innovations transforming how the world learns, by Jim Lounsbury. We connect the
people shaping learning with the insights, evidence and tools to make better decisions. Media, decks
and pages describe it in those words. It has three streams, in order of weight:

1. **Library:** one evergreen page per learning principle (retrieval practice, worked examples,
   cognitive load…), grounded in primary research.
2. **Guides:** practical course-building and instructional design.
3. **Reviews and Trends:** course platforms judged on how well they support learning
   (Thinkific, LearnWorlds, Teachable, Kajabi), and dated news on where online education is going.

Its job is traffic, trust and a reputation for rigour in the eLearning market. Affiliate
commissions pay its way; they never decide what gets written or how a platform scores.

- Astro static site. `npm run dev` to preview, `npm run build` to validate.
- One article = one MDX file in `src/content/articles/<section>/<slug>.mdx`. The schema in
  `src/content.config.ts` is the source of truth; a build fails if an article is incomplete.
  The samples in that folder (`sample-*.mdx`, all `draft: true`) show every field and component.
- Components available in an article body, with no import needed: `<ResearchCard n={0} />`,
  `<Chart id="<chart-id>" />`, `<Callout>…</Callout>`, `<Figure src alt caption credit />`,
  `<PlatformLink id="thinkific" />`, and in reviews `<PriceTable />` and `<ComparisonTable />`.
  Data stories also have interactive charts from `src/data/stories/<id>.json`: `<DataChart id="…" />`,
  `<Scrolly chart="…"><Step view="…">…</Step></Scrolly>` (the chart sticks and changes as each
  step scrolls past) and `<StatGrid><Stat value="54" suffix="%" label="…" source="…" href="…" /></StatGrid>`.
  `src/content/articles/trends/sample-data-story.mdx` shows them all.
  Features can also use interactive widgets from `src/components/feature/`: `<DayBudget />` (share out
  a working day with sliders), `<ConditionsCheck title="…" items={[…]} />` (a reflection checklist),
  `<EvidenceMap id="…" />` (sources by cluster, from `src/data/evidence/<id>.json`; link to an entry
  with `#ev-<source>`) and `<ReaderPoll />` (places the reader check inside the body; needs
  `readerCheck.placement: inline`).
  `<Milestones title="…" items={[…]} />` (a dated timeline that draws in; mark the point of the story
  with `highlight: true`), `<DotField value={…} label="…" title="…" source="…" />` (one dot per item,
  filling in, with an optional `compare` panel) and `<ListeningLoop title="…" steps={[…]} />` (a cycle of
  steps that turns on its own; labelled as our method, not a finding). Any article can end with a
  Listening Post, where readers leave notes Jim approves at /admin: add `listeningPost.prompt` to the
  frontmatter (`docs/listening-post.md`).
  `<VideoTimeline id="…" />` plans one video segment by segment from `src/data/timelines/<id>.json`:
  lanes for what's on screen (camera, slides, drawing, task), drawn onto a timeline as each segment's
  card scrolls past, with the research behind it. Timings are a design; research claims need opened sources.
  Every research card and chart listed in the frontmatter must be placed in the body. MDX
  treats `{`, `}` and `<` as code, so don't use them in prose.
- Editor flags (`[JIM: …]`, `[TO VERIFY: …]`) show highlighted on preview builds. Production
  builds and the PR check (`npm run build:production`) fail while any non-draft article still
  has one, so Jim resolves them before merging. Drafts and future-dated articles appear only on
  preview builds (Cloudflare branch previews, `npm run dev`, or `SHOW_UNPUBLISHED=1`).
- Set `published` with the Sydney offset, e.g. `2026-12-10T10:37:00+11:00` (AEDT, October to
  April) or `+10:00` (AEST, April to October).
- Images: `public/images/articles/`, made by `scripts/images.py` (needs Pillow). Originals in
  `brand/originals/` as WebP. Charts: `src/data/charts/<id>.json`, drawn at build time.
- Deploys: Cloudflare Pages builds `main`; pull requests get a preview URL. A GitHub Action
  checks every 10 minutes around the 10:00–11:00 Sydney window and rebuilds when an article's time
  arrives, and also rebuilds at 00:00 and 12:00 (ad campaigns, older slots), so future-dated
  articles go live on time.
- Ads: `src/data/ads.json`, managed by Jim in the Ads tab at /admin (`docs/ads.md`). Never add, edit
  or remove a campaign or the AdSense settings unless Jim asks; never put ads on reviews or comparisons.
- `docs/design.md` is the design system: logo, colour, type, imagery, and how charts, data stories
  and interactive graphics should look and behave. Follow it for any visual or page change.
- `docs/editorial.md` is the style guide: voice, article shapes, citation rules, review method
  and image prompts. Read it in full before every draft.
- `docs/backlog.md` is the ranked queue of articles to write.
- `docs/affiliates.md` holds the affiliate program terms and rules.
- `docs/directory.md` is the field guide to the technology directory (vendors, products,
  evaluations in `src/data/directory/`): provenance on every fact, profiled versus evaluated,
  versioned methods and the vendor firewall. Articles can be tagged with directory `categories`,
  `products` and `vendors`.
- Jim reviews drafts at thelearningcurve.net/admin (the review desk, `docs/admin.md`). It finds
  flags with the same `[JIM: …]` / `[TO VERIFY: …]` pattern and publishes by merging the PR, so
  keep flags in that exact form and keep every article PR on an `article/` branch.

## Daily article (scheduled routine)

Articles publish **once a day, at a random time between 10:00 and 11:00 Sydney time**, 7 a week
(from Thursday 10 December 2026; earlier articles used 12:00 and 00:00). This routine runs once a
day (about 08:45 Sydney) and drafts **exactly one** article for the next free day, so Jim has at
least a day to review it, then opens a pull request. Jim's merge is the approval. If the draft isn't good enough, open no PR: an
empty slot is better than a weak article.

1. **Pick the slot.** List the `published` datetimes of every article on `main` and in open pull
   requests from `article/` branches. A Sydney day is taken if any article publishes on it (older
   00:00 and 12:00 articles, pinned flagships and features included). Take the earliest free day
   whose 10:00 is at least 12 hours from now, and give it a random minute between 10:00 and 10:59
   (`python3 -c "import random; print(random.randint(0, 59))"`), e.g. `2026-12-10T10:37:00+11:00`.
   If tomorrow and the two days after it are all taken, stop and report (Jim is behind on reviews;
   don't pile up more).
2. **Pick the article.** Read `docs/backlog.md`.
   - If a flagship is pinned to the week the slot falls in and isn't `done` or `in PR`, take it.
   - Otherwise take the row marked `next`.
   - Reviews and comparisons need Jim's hands-on notes in `docs/testing/<platform>.md`. If
     they're missing, leave the row as it is, take the next non-review row, and say so in the PR.
3. **Research.**
   - Check the target keyword and related terms with the Ubersuggest connector (US, then
     Australia), and read the top five ranking pages. Write down what they miss.
   - Library and guide pieces: find the primary studies. Open each one (publisher page, DOI
     record or open-access PDF). Only cite what you actually opened and read enough of to
     support the exact claim. Prefer meta-analyses and reviews, then well-cited experiments.
   - Trends pieces: work from dated primary sources (the company announcement, the report, the
     regulator's page), published in the last 60 days.
   - Reviews: work from Jim's testing notes plus the platform's own current pricing and help
     pages. Record the date you checked prices.
4. **Write** to `docs/editorial.md`: the voice, the shape for this kind of article, and every
   schema field. **Lead with the hook** (editorial.md §3): interest bait, not clickbait. Keyword first,
   then the revealing fact, overturned assumption, defensible provocative take or pain point,
   in the headline, standfirst and opening, provided a cited source states it. Australian/British spelling. Library, guide and trends articles end with a
   `readerCheck`: a quiz or a poll, chosen and written by the rules in `docs/editorial.md`
   section 11 (trends always a poll; library and guides alternate with the previous one).
   **Trends pieces get visual data whenever possible:** an animated infographic, data
   visualisation or interactive element (`<StatGrid>`, `<DataChart>`, `<Scrolly>`, or a feature
   widget), built from the numbers in the dated primary sources, per the Trends shape in
   `docs/editorial.md`. Skip it only when the sources have nothing worth charting, and say so in
   the PR.
5. **Hard rules.**
   - Never invent a statistic, study, quote, client, result or feature. If you can't link it,
     cut it.
   - Research cards: the excerpt is copied verbatim from the source, at most two sentences;
     the highlight is copied from inside the excerpt.
   - Charts: numbers only from the cited study's own tables or figures, with the figure or
     table number in `source.figureOrTable`.
   - A platform feature claim not backed by Jim's testing notes or the platform's own current
     documentation gets `[TO VERIFY: …]` inline.
   - Where Jim's own experience would make a passage stronger (a course he built, a design
     decision, something learners did), write `[JIM: what's needed]` and leave it for him. Never
     write first-person experience on his behalf.
   - Platforms come from `src/data/platforms.json` by id. Never set or change `affiliateUrl`;
     Jim adds those once a program approves him.
   - CredentialCraft is Jim's own business. Mention it only where it genuinely helps the
     reader, and never inside a ranked list or a scored comparison. No disclaimer or ownership
     note is needed, in text or images.
6. **Illustrate.** Choose the hero style in `docs/editorial.md` (documentary by default; risograph
   for abstract ideas; a screenshot from Jim's notes for reviews where he has supplied one). If
   `risograph-reference.webp` doesn't exist yet, use documentary and say so in the PR. Then get the
   hero from the first of these four sources that works, and say in the PR which one you used:
   1. **An assigned supplied image.** If the Assigned table in `brand/supplied/README.md` lists an
      image for this backlog row (or `brand/supplied/` has one named after the slug), use it. Check
      it against the image rules below unless its Notes say Jim approved it as is.
   2. **Artlist.** Check the balance and the cost first (`get_balance`, `get_generation_cost`). If
      the credits cover it (never more than 300 per run), generate with Nano Banana 2,
      image-to-image, 2K, 3:2, and the style's reference image from `brand/`, using the prompt
      template in `docs/editorial.md` §10. Regenerate once if the result fails the rules.
   3. **A pool image that fits.** If Artlist can't produce a passing image (too few credits,
      unavailable, or two failures), look at the Pool table in `brand/supplied/README.md`. Use one
      only if its scene genuinely fits the article and it doesn't repeat the scene type of the last
      two heroes; read its Notes for limits. A weak fit is worse than step 4.
   4. **Ask Jim for a photo.** Draw a unique placeholder with Pillow (a plain abstract pattern on
      off-white, seeded with the slug so no two match; no words or logos). Set `hero.alt` to say
      it's a placeholder, and `hero.caption` to `[JIM: upload the hero image (<style>, <one-line
      scene suggestion>). This one is a placeholder.]`. That flag fails the production check, so a
      placeholder can never go live. Make it the first item of the PR checklist, with a
      ready-to-paste Artlist prompt (the §10 template, brackets filled in for this article) and how
      to swap it: drop the image in `brand/supplied/<slug>.webp` on the branch, or replace the
      original and rerun `images.py`, then update `hero.alt` and delete the caption flag.

   **Image rules** (for generated, supplied and pool images): reject an image with a logo,
   logomark or brand name, large or prominent words (small screen text and handwriting are fine),
   extra or malformed fingers, anyone looking straight at the camera, a posed or glossy
   stock-photo look, or the wrong subject. Faces in focus are fine when the moment is candid and
   editorial: people absorbed in what they're doing, not posing. Jim can approve an image as is in
   its README Notes; then skip those checks. Look at every image before using it.

   **Every source ends the same way.** `git mv` a supplied or pool image (so it can't be used
   twice) or save a generated or placeholder image as `brand/originals/<slug>.webp` (quality 92),
   delete its README line, and run
   `python3 scripts/images.py brand/originals/<slug>.webp <slug> --style <style>`. If its Notes give
   a credit, set `hero.credit` to exactly that. Every article gets its own image: never reuse
   another article's hero or a sample's, and never take one from `brand/references/` (the pool
   holds the ones Jim released). The build fails if two published articles share a hero (it
   compares image fingerprints, so re-encoded copies are caught).
7. **Update `docs/backlog.md`.** Mark the row `in PR` with the slot, and mark the next `todo`
   row `next`.
8. **Build.** Run `npm ci && npm run build`. Fix anything that fails. (Flags don't fail this
   build; they fail the PR check, which is expected until Jim resolves them.)
9. **Open the pull request.**
   - Branch `article/<slug>`; commit; push.
   - Title: `<slot, e.g. Thu 10 Dec 10:37> · <title>`.
   - Description:
     - target keyword with volume and SD
     - the angle in 2–3 lines, the hook the headline leads with, and what the ranking pages miss
     - every `[JIM:]` and `[TO VERIFY]` item as a checklist
     - each research card and chart with its source link, for Jim to check against the paper
     - for trends: each interactive graphic or stat with its source and figure/table/page, or
       why the piece has none
     - the image and its style
     - the reader check: quiz or poll, and why that kind (the previous article's kind)
   - Never push to `main`, and never merge.
10. **If anything blocks you** (build won't pass, a connector is down, no `next` row, nothing
    citable for a research claim), open no PR and
    report what happened and which day is now empty.
11. **After Jim edits the PR.** When Jim pushes to the article PR (review-desk edits, resolved
    flags), give his changes a flow pass in the same PR without being asked: merge what now
    repeats, smooth transitions, move a passage where it reads better, fix typos and spelling, and
    put his `[JIM:]` passages in first-person singular so "we" stays the publication's voice. Keep
    his meaning and his facts. Don't add new claims; where a number he removed or a fact he wrote
    looks wrong, keep his version and ask in one PR comment. Run `npm run build:production` before
    pushing, and list the changes in that comment.

## Library re-checks (first run of each month)

Before drafting, list library entries whose `library.lastReviewed` is more than 12 months old.
If there are any, take the oldest instead of a new article. Search for newer meta-analyses or
replications, update the text and sources if the evidence has moved, set `lastReviewed` and
`updated`, and open the PR as `Re-check: <title>`.

## Keyword refresh (first run of each month)

After the article, append at least 60 new `todo` rows to `docs/backlog.md` from Ubersuggest:
keyword ideas around the existing clusters with SD ≤ 30, not already covered by an article or
a row. Keep the mix rules in the backlog. Put these in the same PR as a separate commit.
