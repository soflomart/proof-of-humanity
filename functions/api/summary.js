import { summaryWikipedia, json } from '../../server/lib.js';

/** GET /api/summary?rev=… → lead paragraph + image of a pre-cut-off Wikipedia revision (for the knowledge panel). */
export async function onRequestGet({ request, waitUntil }) {
  const rev = new URL(request.url).searchParams.get('rev') || '';
  if (!/^\d+$/.test(rev)) return json({ error: 'E_POLICY', message: 'rev required' }, 400);
  const cache = caches.default;
  const key = new Request('https://cache.web4/v3/summary?rev=' + rev);
  const hit = await cache.match(key);
  if (hit) return hit;
  try {
    const s = await summaryWikipedia(rev);
    if (!s) return json({ error: 'E_NOT_FOUND' }, 404);
    const res = json(s, 200, { 'cache-control': 'public, max-age=86400' });
    waitUntil(cache.put(key, res.clone()));
    return res;
  } catch (e) {
    return json({ error: 'E_UPSTREAM', message: String(e.message || e) }, 502);
  }
}
