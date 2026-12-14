import { readWikipedia, readHN, readSE, json } from '../../server/lib.js';

/** GET /api/read?src=wikipedia&lang=en&rev=…|title=…  ·  src=hackernews&id=…  ·  src=stackexchange&site=…&id=… */
export async function onRequestGet({ request, env, waitUntil }) {
  const p = new URL(request.url).searchParams;
  const src = p.get('src');
  const cache = caches.default;
  const key = new Request('https://cache.web4/v2/read?' + p.toString());
  const hit = await cache.match(key);
  if (hit) return hit;
  let doc = null;
  try {
    if (src === 'wikipedia') doc = await readWikipedia(p.get('lang') || 'en', { rev: p.get('rev'), title: p.get('title') });
    else if (src === 'hackernews') doc = await readHN(p.get('id'));
    else if (src === 'stackexchange') doc = await readSE(p.get('site'), p.get('id'), env.SE_KEY);
  } catch (e) {
    return json({ error: 'E_UPSTREAM', message: String(e.message || e) }, 502);
  }
  if (!doc) return json({ error: 'E_NOT_FOUND', message: 'No version of this page exists from before 2022-11-30.' }, 404);
  const res = json(doc, 200, { 'cache-control': 'public, max-age=86400' });
  waitUntil(cache.put(key, res.clone()));
  return res;
}
