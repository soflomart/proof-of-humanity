import { wayback, json } from '../../server/lib.js';

/** GET /api/wayback?url=… → the last Internet Archive capture of that page made before 2022-11-30. */
export async function onRequestGet({ request }) {
  const u = new URL(request.url).searchParams.get('url') || '';
  try {
    const snap = await wayback(u);
    if (!snap) return json({ error: 'E_NOT_FOUND', message: 'The Internet Archive has no capture of this page from before 2022-11-30.' }, 404);
    return json(snap, 200, { 'cache-control': 'public, max-age=86400' });
  } catch (e) {
    return json({ error: 'E_UPSTREAM', message: String(e.message || e) }, 502);
  }
}
