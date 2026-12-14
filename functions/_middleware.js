import { inspect, verifySession, json } from '../server/lib.js';

const HTML_403 = (reason) => `<!doctype html><meta charset="utf-8"><title>403 · Web4</title><body style="background:#000;color:#fff;font:16px ui-monospace,monospace;display:grid;place-items:center;min-height:100vh;margin:0;text-align:center"><div><h1 style="font-size:96px;margin:0">403</h1><p>E_AGENT_BLOCKED</p><p style="color:#8c8c8c">${reason}.<br>Web4 is for people.</p></div>`;

/**
 * Agent Shield at the edge. Every request to this site passes here:
 *  1. declared AI crawlers / agents / automation  → 403
 *  2. /api/* (except /api/session) without a valid Human Session → 401
 *  3. every response is marked noai
 */
export async function onRequest({ request, next, env }) {
  const url = new URL(request.url);
  if (url.pathname !== '/robots.txt') {
    const s = inspect(request.headers);
    if (!s.allowed) {
      return url.pathname.startsWith('/api/')
        ? json({ error: 'E_AGENT_BLOCKED', message: s.reason }, 403)
        : new Response(HTML_403(s.reason), { status: 403, headers: { 'content-type': 'text/html; charset=utf-8', 'x-robots-tag': 'noai, noimageai, noindex' } });
    }
  }
  if (url.pathname.startsWith('/api/') && url.pathname !== '/api/session') {
    const claims = await verifySession(env, request);
    if (!claims) return json({ error: 'E_NOT_HUMAN', message: 'Human Session required — pass the gate first' }, 401);
  }
  const res = await next();
  const out = new Response(res.body, res);
  out.headers.set('x-robots-tag', 'noai, noimageai, noindex');
  out.headers.set('x-web4-protocol', 'web4/0.4');
  return out;
}
