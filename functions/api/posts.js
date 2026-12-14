import { sieve, sha256hex, verifySession, json } from '../../server/lib.js';

/**
 * Posts written on Web4 by verified humans. Stored in Cloudflare KV (binding: POSTS).
 * GET  /api/posts?q=…   → newest admitted posts (optionally filtered)
 * POST /api/posts {title, body, events} → server-side Sieve → admit / quarantine / reject
 */
export async function onRequestGet({ request, env }) {
  if (!env.POSTS) return json({ error: 'E_STORAGE', message: 'storage not configured' }, 503);
  const q = (new URL(request.url).searchParams.get('q') || '').toLowerCase().split(/\s+/).filter((w) => w.length > 2);
  const list = (await env.POSTS.get('index', 'json')) || [];
  const hits = q.length ? list.filter((p) => q.some((w) => (p.title + ' ' + p.body).toLowerCase().includes(w))) : list;
  return json({ results: hits.slice(0, 30) });
}

export async function onRequestPost({ request, env }) {
  if (!env.POSTS) return json({ error: 'E_STORAGE', message: 'storage not configured' }, 503);
  const who = await verifySession(env, request);
  let b;
  try { b = await request.json(); } catch { return json({ error: 'E_POLICY', message: 'invalid JSON' }, 400); }
  const title = String(b.title || '').trim().slice(0, 90);
  const body = String(b.body || '').trim().slice(0, 8000);
  if (body.length < 60) return json({ decision: 'reject', reasons: ['write a little more first'] }, 422);
  const v = sieve(body, b.events);
  if (v.decision !== 'admit') return json(v, v.decision === 'reject' ? 422 : 202);
  const id = (await sha256hex(body)).slice(0, 12);
  const post = { id, title: title || body.split(/[.\n]/)[0].slice(0, 70), body, author: who.sub, score: v.score, date: new Date().toISOString() };
  const list = (await env.POSTS.get('index', 'json')) || [];
  if (!list.some((p) => p.id === id)) list.unshift(post);
  await env.POSTS.put('index', JSON.stringify(list.slice(0, 500)));
  return json({ ...v, post }, 201);
}
