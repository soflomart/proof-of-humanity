import { wayback, json } from '../../server/lib.js';

/** GET /api/wayback?url=…&year=2005 → the last Internet Archive capture of that page before the end of that year (default and maximum: 2022-11-30). */
export async function onRequestGet({ request }) {
  const sp = new URL(request.url).searchParams;
  const u = sp.get('url') || '';
  try {
    const snap = await wayback(u, sp.get('year'));
    if (!snap) return json({ error: 'E_NOT_FOUND', message: 'The Internet Archive has no capture of this page from before 2022-11-30.' }, 404);
    return json(snap, 200, { 'cache-control': 'public, max-age=86400' });
  } catch (e) {
    return json({ error: 'E_UPSTREAM', message: String(e.message || e) }, 502);
  }
}
