# Narrated articles and the podcast feed

A trial, started December 2026 with the 28 December feature (`/trends/elearning-industry-growth/`).
If it continues, the audio files move to Cloudflare R2 and this page gets the upload step.

## What the reader sees

- **On the article:** a "Listen to this article" player under the hero, with the running time and
  "Read by an AI voice" (`src/components/AudioPlayer.astro`). Nothing downloads until they press play.
- **In podcast apps:** `/podcast.xml`, "The Learning Curve: Narrated". Every live article with
  `audio` in its frontmatter is an episode, using the article's standfirst and a link back to the page
  (no per-episode art: Apple wants it square, and the heroes are 3:2). Show art: `public/podcast-cover.jpg` (the curve mark,
  3000 × 3000). Future-dated articles join the feed on the rebuild that publishes them.

## Making one

1. **Script** (`docs/audio/<slug>.txt`): the article rewritten for the ear, not read verbatim.
   - Charts and stat grids become sentences with the figures rounded for speech; tables become a
     short spoken list.
   - Interactive pieces get a pointer to the page; links and citations drop out ("sources are on
     the page").
   - Open with title, byline and "read by an AI voice"; close with where to find the charts and sources.
   - Jim's first-person passages are introduced as his ("Jim Lounsbury writes: …").
   - No new claims: every number must already be in the article.
2. **Voice:** Artlist voice-over, Cartesia Sonic 2, voice "Obsession", English / American, no effect.
   Each request takes at most 5,000 characters, so split the script at paragraph breaks.
   Get a quote first: about 0.1 credits per character (a 10,000-character script is about 1,000 credits).
3. **Join and encode** the parts into one MP3 at `public/audio/<slug>.mp3` (mono, 64 kbps is plenty
   for speech; about 0.5 MB a minute), with half a second of silence between parts.
4. **Frontmatter:**

   ```yaml
   audio:
     src: /audio/<slug>.mp3
     durationSeconds: 742
     bytes: 5938112
   ```

   The build fails if the file is missing or `bytes` doesn't match it, so the feed never points at
   a broken file. `voice` defaults to "an AI voice".
5. **Listen to it on the preview before merging.** The narration goes out under Jim's name.

## Submitting the feed (once, after the first episode is live)

Jim does these with his own accounts: Apple Podcasts Connect, Spotify for Creators and YouTube
Music (RSS upload) each take the feed URL `https://thelearningcurve.net/podcast.xml`. The owner email
in the feed is `SITE.podcast.email` in `src/site.config.ts`.
