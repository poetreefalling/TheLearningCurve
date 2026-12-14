// /podcast.xml: the narrated articles as a podcast feed (Apple Podcasts, Spotify, YouTube Music,
// any podcast app). Every live article with `audio` in its frontmatter is an episode. docs/audio.md.
import type { APIContext } from 'astro';
import { SITE } from '../site.config';
import { getArticles, urlOf, isLive } from '../lib/articles';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const hms = (sec: number) =>
  [Math.floor(sec / 3600), Math.floor((sec % 3600) / 60), sec % 60].map((n) => String(n).padStart(2, '0')).join(':');

export async function GET(context: APIContext) {
  const site = context.site!.toString().replace(/\/$/, '');
  const episodes = (await getArticles()).filter((a) => isLive(a) && a.data.audio);
  const items = episodes
    .map((a) => {
      const d = a.data;
      const au = d.audio!;
      const link = `${site}${urlOf(a)}`;
      const notes = `${d.standfirst} Read by ${au.voice}. Charts, sources and links: ${link}`;
      return `
    <item>
      <title>${esc(d.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="false">${esc(`${link}#audio`)}</guid>
      <pubDate>${d.published.toUTCString()}</pubDate>
      <description>${esc(notes)}</description>
      <enclosure url="${site}${au.src}" length="${au.bytes}" type="audio/mpeg" />
      <itunes:duration>${hms(au.durationSeconds)}</itunes:duration>
      <itunes:episodeType>full</itunes:episodeType>
      <itunes:explicit>false</itunes:explicit>
    </item>`;
    })
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(SITE.name)}: Narrated</title>
    <link>${site}/</link>
    <atom:link href="${site}/podcast.xml" rel="self" type="application/rss+xml" />
    <language>en-au</language>
    <description>${esc(`Selected articles from ${SITE.name}, read aloud. ${SITE.tagline}. Narrated with an AI voice; every episode links to the article, with its charts and sources.`)}</description>
    <copyright>${esc(`© ${new Date().getFullYear()} ${SITE.name}`)}</copyright>
    <itunes:author>${esc(SITE.author.name)}</itunes:author>
    <itunes:owner><itunes:name>${esc(SITE.author.name)}</itunes:name><itunes:email>${esc(SITE.podcast.email)}</itunes:email></itunes:owner>
    <itunes:image href="${site}/podcast-cover.jpg" />
    <itunes:category text="Education" />
    <itunes:explicit>false</itunes:explicit>
    <itunes:type>episodic</itunes:type>${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
