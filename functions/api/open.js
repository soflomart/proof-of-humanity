import { openOriginal, json } from '../../server/lib.js';

/** GET /api/open?src=wikipedia&title=…&rev=… | src=hackernews&id=… | src=stackexchange&site=…&id=…
 *  → how to show this result as the original page, never newer than the cut-off. */
export async function onRequestGet({ request, waitUntil }) {
  const sp = new URL(request.url).searchParams;
  const p = Object.fromEntries(sp);
  const cache = caches.default;
  const key = new Request('https://cache.web4/v3/open?' + sp.toString());
  const hit = await cache.match(key);
  if (hit) return hit;
  try {
    const r = await openOriginal(p.src, p);
    if (!r) return json({ mode: 'reader' });
    const res = json(r, 200, { 'cache-control': 'public, max-age=86400' });
    waitUntil(cache.put(key, res.clone()));
    return res;
  } catch (e) {
    return json({ mode: 'reader', error: String(e.message || e) });
  }
}
