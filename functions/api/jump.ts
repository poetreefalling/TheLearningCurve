// Cloudflare Pages Function: anonymous counts for the "Which jump?" self-check at /jump/.
//   GET   → { total, counts: [pathway1, pathway2, pathway3] }
//   POST  → { pathway: 1 | 2 | 3 } records one reader's result, then returns the counts
//
// Same storage and rules as the reader checks (docs/reader-checks.md): the CHECKS_DB D1 binding,
// one count per browser (a salted SHA-256 of IP + browser, never the IP itself), same-site posts
// only. Without the binding both routes answer 503 and the page still shows the reader's result.
// A reader who retakes the check and lands on a different pathway updates their count rather than
// adding a second one.

interface D1Stmt { bind(...v: unknown[]): D1Stmt; all<T>(): Promise<{ results: T[] }>; first<T>(): Promise<T | null>; run(): Promise<unknown> }
interface D1 { prepare(sql: string): D1Stmt; batch(s: D1Stmt[]): Promise<unknown[]> }
interface Env { CHECKS_DB?: D1; CHECK_SALT?: string }
type Ctx = { request: Request; env: Env };

let ready = false;

export const onRequest = async ({ request, env }: Ctx): Promise<Response> => {
  if (request.method !== 'GET' && request.method !== 'POST') return json(405, { error: 'Method not allowed' });
  const db = env.CHECKS_DB;
  if (!db) return json(503, { error: 'Counts are not switched on yet' });
  if (!ready) {
    await db.prepare('CREATE TABLE IF NOT EXISTS jump_results (voter TEXT PRIMARY KEY, pathway INTEGER NOT NULL, at INTEGER NOT NULL)').run();
    ready = true;
  }

  let counted = false;
  if (request.method === 'POST') {
    const origin = request.headers.get('origin');
    if (origin && new URL(origin).host !== new URL(request.url).host) return json(403, { error: 'Not allowed' });
    let pathway: unknown;
    try {
      pathway = ((await request.json()) as { pathway?: unknown }).pathway;
    } catch {
      return json(400, { error: 'Bad request' });
    }
    if (pathway !== 1 && pathway !== 2 && pathway !== 3) return json(400, { error: 'Unknown pathway' });
    const ip = request.headers.get('cf-connecting-ip') ?? '';
    const ua = request.headers.get('user-agent') ?? '';
    const voter = await sha256(`${env.CHECK_SALT ?? 'tlc'}|${ip}|${ua}|jump`);
    await db
      .prepare('INSERT INTO jump_results (voter, pathway, at) VALUES (?, ?, ?) ON CONFLICT (voter) DO UPDATE SET pathway = excluded.pathway, at = excluded.at')
      .bind(voter, pathway, Date.now())
      .run();
    counted = true;
  }

  const rows = await db.prepare('SELECT pathway, COUNT(*) AS n FROM jump_results GROUP BY pathway').all<{ pathway: number; n: number }>();
  const counts = [0, 0, 0];
  for (const r of rows.results) if (r.pathway >= 1 && r.pathway <= 3) counts[r.pathway - 1] = r.n;
  return json(200, { total: counts.reduce((s, v) => s + v, 0), counts, counted });
};

async function sha256(text: string) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function json(status: number, body: unknown) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
}
