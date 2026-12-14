import { motorScore, mintSession, sha256hex, json } from '../../server/lib.js';

/** POST /api/session { intervals:number[7], jitter:number[] } → Human Session token */
export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch { return json({ error: 'E_POLICY', message: 'invalid JSON' }, 400); }
  const m = motorScore(body.intervals, body.jitter);
  if (m.score < 0.8) {
    return json({ error: 'E_NOT_HUMAN', cv: m.cv, message: m.cv < 0.03 ? 'too perfect: that looks like a script' : 'too erratic or too fast' }, 403);
  }
  const secret = crypto.getRandomValues(new Uint32Array(4)).join('-');
  const sub = (await sha256hex('web4-nullifier\0' + secret + '\0' + new URL(request.url).host)).slice(0, 10);
  return json({ session: await mintSession(env, sub), pseudonym: 'h:' + sub, cv: m.cv }, 201);
}
