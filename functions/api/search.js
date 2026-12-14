import { searchWeb, searchWikipedia, searchHN, searchSE, json } from '../../server/lib.js';

/**
 * GET /api/search?q=…&src=all|web|wikipedia|hackernews|stackexchange|nose
 * Fans out to real archives of human writing, keeps only items created before
 * 2022-11-30, and interleaves them. Ranking is the same for every human.
 */
export async function onRequestGet({ request, env, waitUntil }) {
  const url = new URL(request.url);
  const q = (url.searchParams.get('q') || '').trim().slice(0, 200);
  const lang = url.searchParams.get('lang') || 'en';
  const src = url.searchParams.get('src') || 'all';
  if (!q) return json({ query: q, results: [] });

  const cache = caches.default;
  const key = new Request(`https://cache.web4/v3/search?q=${encodeURIComponent(q.toLowerCase())}&lang=${lang}&src=${src}`);
  const hit = await cache.match(key);
  if (hit) return hit;

  const t0 = Date.now();
  const want = (s) => src === 'all' || src === s || (src === 'nose' && s !== 'stackexchange');
  const tasks = [
    want('web') ? searchWeb(q) : [],
    want('wikipedia') ? searchWikipedia(q, lang) : [],
    want('hackernews') ? searchHN(q) : [],
    want('stackexchange') ? searchSE(q, 4, env.SE_KEY) : [],
  ];
  const settled = await Promise.allSettled(tasks);
  const lists = settled.map((s) => (s.status === 'fulfilled' ? s.value : []));
  const errors = settled.flatMap((s, i) => (s.status === 'rejected' ? [['web', 'wikipedia', 'hackernews', 'stackexchange'][i]] : []));

  // interleave: 1 wiki, 1 hn, (1 se) … so no single source dominates.
  // The web client asks for src=nose and fetches Stack Exchange itself: its API throttles shared cloud IPs.
  const results = [];
  for (let i = 0; results.length < 40 && lists.some((l) => l[i]); i++) for (const l of lists) if (l[i]) results.push(l[i]);
  const [web, wikipedia, hackernews, stackexchange] = lists;

  const res = json({ query: q, ms: Date.now() - t0, epoch: '2022-11-30', unavailable: errors, results, groups: { web, wikipedia, hackernews, stackexchange } }, 200, { 'cache-control': 'public, max-age=600' });
  waitUntil(cache.put(key, res.clone()));
  return res;
}
