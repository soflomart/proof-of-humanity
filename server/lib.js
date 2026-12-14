/**
 * Web4 edge runtime — shared by the Cloudflare Pages Functions in /functions.
 * Pure Web-platform JavaScript (fetch, WebCrypto): runs on Workers and on Node 22.
 *
 * The rule of this network: nothing written after the synthetic-era epoch
 * (2022-11-30T00:00:00Z) is served from the open web. Only content that a
 * human proved they wrote *here* is newer than that.
 */
export const EPOCH = Date.UTC(2022, 10, 30) / 1000; // unix seconds
export const EPOCH_ISO = '2022-11-29T23:59:59Z';
export const EPOCH_WAYBACK = '20221129235959';
export const UA = 'Web4-ProofOfHumanity/0.4 (+https://github.com/soflomart/proof-of-humanity; human-only archive gateway)';

/* ───────────── agent shield ───────────── */
export const AI_AGENTS = ['gptbot', 'chatgpt-user', 'oai-searchbot', 'claudebot', 'claude-web', 'claude-user', 'anthropic-ai',
  'ccbot', 'google-extended', 'googleother', 'perplexitybot', 'perplexity-user', 'bytespider', 'amazonbot', 'applebot-extended',
  'meta-externalagent', 'facebookbot', 'diffbot', 'cohere-ai', 'youbot', 'mistralai-user', 'ai2bot', 'omgili', 'imagesiftbot',
  'timpibot', 'petalbot', 'scrapy'];
const AUTOMATION = ['headlesschrome', 'phantomjs', 'puppeteer', 'playwright', 'selenium', 'python-requests', 'python-urllib',
  'aiohttp', 'httpx', 'go-http-client', 'curl/', 'wget/', 'node-fetch', 'axios/', 'okhttp', 'libwww-perl', 'java/'];

export function inspect(headers) {
  const ua = (headers.get('user-agent') || '').toLowerCase();
  if (!ua) return { allowed: false, reason: 'missing user-agent' };
  const ai = AI_AGENTS.find((a) => ua.includes(a));
  if (ai) return { allowed: false, reason: `AI agent "${ai}" is not permitted on Web4` };
  const auto = AUTOMATION.find((a) => ua.includes(a));
  if (auto) return { allowed: false, reason: `automation client "${auto.replace('/', '')}" is not permitted on Web4` };
  if (headers.has('x-web4-agent')) return { allowed: false, reason: 'self-declared agent' };
  return { allowed: true };
}

export const json = (body, status = 200, extra = {}) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra } });

/* ───────────── liveness + human sessions ───────────── */
function cv(xs) {
  if (xs.length < 2) return 0;
  const m = xs.reduce((a, b) => a + b, 0) / xs.length;
  return m ? Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / xs.length) / m : 0;
}
/** Same rules as packages/passport/src/liveness.ts, tuned for an 8-tap rhythm. */
export function motorScore(intervals, jitter) {
  if (!Array.isArray(intervals) || intervals.length !== 7 || intervals.some((x) => typeof x !== 'number' || !isFinite(x))) return { score: 0, cv: 0 };
  const mean = intervals.reduce((a, b) => a + b, 0) / intervals.length;
  const c = cv(intervals);
  let s = 0;
  if (mean >= 60 && mean <= 1600) s += 0.4;
  if (c >= 0.03 && c <= 1.2) s += 0.4;
  if (Array.isArray(jitter) && jitter.length > 3) { if (cv(jitter) > 0.1) s += 0.2; } else s += 0.2;
  return { score: Math.round(s * 100) / 100, cv: c };
}

const enc = new TextEncoder();
const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export async function sha256hex(s) {
  return [...new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(s)))].map((b) => b.toString(16).padStart(2, '0')).join('');
}
async function hmac(secret, data) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64u(await crypto.subtle.sign('HMAC', key, enc.encode(data)));
}
/**
 * Session signing secret: SESSION_SECRET if configured; otherwise a random
 * 256-bit key generated once and kept in the private KV namespace.
 */
let cachedSecret = null;
async function secretOf(env) {
  if (env.SESSION_SECRET) return env.SESSION_SECRET;
  if (cachedSecret) return cachedSecret;
  if (env.POSTS) {
    let k = await env.POSTS.get('meta:session-secret');
    if (!k) {
      k = [...crypto.getRandomValues(new Uint8Array(32))].map((b) => b.toString(16).padStart(2, '0')).join('');
      await env.POSTS.put('meta:session-secret', k);
    }
    return (cachedSecret = k);
  }
  return 'web4-preview-secret-no-storage-bound';
}

export async function mintSession(env, sub) {
  const body = b64u(enc.encode(JSON.stringify({ sub, exp: Date.now() + 12 * 3600e3 })));
  return body + '.' + (await hmac(await secretOf(env), body));
}
export async function verifySession(env, request) {
  const tok = (request.headers.get('authorization') || '').replace(/^Human\s+/i, '');
  const [body, mac] = tok.split('.');
  if (!body || !mac || (await hmac(await secretOf(env), body)) !== mac) return null;
  try {
    const c = JSON.parse(atob(body.replace(/-/g, '+').replace(/_/g, '/')));
    return c.exp > Date.now() ? c : null;
  } catch { return null; }
}

/* ───────────── sanitising third-party HTML ───────────── */
export function sanitize(html) {
  return String(html || '')
    .replace(/<(script|style|iframe|object|embed|form|noscript)[\s\S]*?<\/\1>/gi, '')
    .replace(/<(script|iframe|object|embed|link|meta)[^>]*>/gi, '')
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(href|src)\s*=\s*("|')\s*javascript:[^"']*\2/gi, '$1="#"');
}
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const strip = (s) => String(s || '').replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&#x27;|&#0?39;/g, "'").replace(/&nbsp;/g, ' ').replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/&amp;/g, '&').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/\s+/g, ' ').trim();

async function getJSON(url, init = {}) {
  const r = await fetch(url, { ...init, headers: { 'user-agent': UA, accept: 'application/json', ...(init.headers || {}) } });
  if (!r.ok) throw new Error(`${new URL(url).host} ${r.status}`);
  return r.json();
}

/* ───────────── sources ───────────── */
/**
 * The whole web: the Internet Archive's own index of archived websites.
 * Each result is a real site with the years it was captured; Web4 opens it
 * through its last capture before the cut-off (or before its own last year).
 */
export async function searchWeb(q, limit = 30) {
  const d = await getJSON(`https://web.archive.org/__wb/search/anchor?q=${encodeURIComponent(q)}`);
  const list = (Array.isArray(d) ? d : []).filter((x) => x && x.link && x.first_captured && x.first_captured <= 2022 && (x.capture || 0) >= 2);
  // keep the archive's relevance order, but let well-archived (= widely visited) sites rise a little
  const ranked = list.map((x, i) => ({ x, r: i - Math.min(8, Math.log10((x.capture || 1)) * 2) })).sort((a, b) => a.r - b.r).map((o) => o.x);
  return ranked.slice(0, limit).map((x) => {
    const last = Math.min(2022, x.last_captured || 2022);
    return {
      src: 'web', id: x.link, url: x.link, host: x.display_name || x.name,
      title: (x.display_name || x.name || '').replace(/^www\./, ''),
      snippet: strip(x.text || x.snippet || ''),
      first: x.first_captured, last, captures: x.capture || 0,
      date: `${x.first_captured}-01-01T00:00:00Z`,
    };
  });
}

// English only.
const wikiApi = () => 'https://en.wikipedia.org/w/api.php';

async function lastRevBefore(lang, title) {
  const u = `${wikiApi(lang)}?action=query&prop=revisions&titles=${encodeURIComponent(title)}&rvlimit=1&rvstart=${EPOCH_ISO}&rvdir=older&rvprop=ids|timestamp|user&format=json&formatversion=2&redirects=1`;
  const d = await getJSON(u);
  const page = d.query?.pages?.[0];
  const rev = page?.revisions?.[0];
  return rev ? { title: page.title, ...rev } : null;
}

export async function searchWikipedia(q, lang = 'en', limit = 6) {
  const d = await getJSON(`${wikiApi(lang)}?action=query&list=search&srsearch=${encodeURIComponent(q)}&srlimit=${limit}&srprop=snippet|timestamp&format=json&formatversion=2`);
  const hits = d.query?.search || [];
  const revs = await Promise.all(hits.map((h) => lastRevBefore(lang, h.title).catch(() => null)));
  return hits.map((h, i) => ({ h, rev: revs[i] })).filter((x) => x.rev).map(({ h, rev }) => ({
    src: 'wikipedia', lang: 'en', id: String(rev.revid), title: h.title,
    snippet: strip(h.snippet), date: rev.timestamp, by: rev.user,
    origin: `https://en.wikipedia.org/w/index.php?oldid=${rev.revid}`,
  }));
}

export async function searchHN(q, limit = 8) {
  const d = await getJSON(`https://hn.algolia.com/api/v1/search?query=${encodeURIComponent(q)}&tags=(story,comment)&numericFilters=created_at_i%3C${EPOCH}&hitsPerPage=${limit}`);
  return (d.hits || []).filter((h) => h.created_at_i < EPOCH).map((h) => {
    const isComment = !!h.comment_text;
    return {
      src: 'hackernews', id: String(isComment ? h.story_id : h.objectID), focus: isComment ? String(h.objectID) : null,
      title: isComment ? `Re: ${h.story_title || 'discussion'}` : h.title,
      snippet: isComment ? strip(h.comment_text).slice(0, 260) : (h.url ? new URL(h.url).host : strip(h.story_text).slice(0, 260)),
      date: h.created_at, by: h.author,
      origin: `https://news.ycombinator.com/item?id=${h.objectID}`,
    };
  });
}

const SE_SITES = ['stackoverflow', 'superuser', 'diy', 'cooking', 'bicycles'];
export async function searchSE(q, limit = 4, key) {
  const k = key ? `&key=${key}` : '';
  const per = await Promise.all(SE_SITES.map((site) =>
    getJSON(`https://api.stackexchange.com/2.3/search/advanced?order=desc&sort=relevance&q=${encodeURIComponent(q)}&todate=${EPOCH}&site=${site}&pagesize=${limit}&filter=default${k}`)
      .then((d) => (d.items || []).map((it) => ({ ...it, site })))
      .catch(() => [])));
  return per.flat().filter((it) => it.creation_date < EPOCH && it.score >= 0).sort((a, b) => b.score - a.score).slice(0, 8).map((it) => ({
    src: 'stackexchange', site: it.site, id: String(it.question_id), title: strip(it.title),
    snippet: `${it.answer_count} answers · score ${it.score} · ${it.site}`,
    date: new Date(it.creation_date * 1000).toISOString(), by: it.owner?.display_name,
    origin: it.link,
  }));
}

export async function wayback(url, year, prefix = false) {
  const clean = String(url).trim().replace(/^https?:\/\//i, '');
  if (!clean || clean.length > 300) return null;
  const y = Number(year);
  const to = y >= 1996 && y < 2022 ? `${y}1231235959` : EPOCH_WAYBACK;
  const d = await getJSON(`https://web.archive.org/cdx/search/cdx?url=${encodeURIComponent(clean)}&to=${to}&limit=-60&collapse=digest&output=json&fl=timestamp,original,length&filter=statuscode:200&filter=mimetype:text/html${prefix ? '&matchType=prefix' : ''}`);
  const rows = Array.isArray(d) ? d.slice(1) : [];
  // Prefer the most recent *substantial* capture: parked pages, "come back later" stubs and redirects are tiny.
  const real = rows.filter((r) => Number(r[2]) >= 2500);
  const row = real.length ? real[real.length - 1] : rows[rows.length - 1] || null;
  if (!row) return null;
  const [ts, original] = row;
  return { ts, original, date: `${ts.slice(0, 4)}-${ts.slice(4, 6)}-${ts.slice(6, 8)}`, archive: `https://web.archive.org/web/${ts}/${original}`, frame: `https://web.archive.org/web/${ts}if_/${original}` };
}

/** Lead section of a pre-cut-off Wikipedia revision: first paragraph + first image. Small and fast. */
export async function summaryWikipedia(revid) {
  const d = await getJSON(`${wikiApi()}?action=parse&oldid=${encodeURIComponent(revid)}&section=0&prop=text&format=json&formatversion=2&disableeditsection=1&disablelimitreport=1`);
  if (!d.parse) return null;
  const r = await getJSON(`${wikiApi()}?action=query&prop=revisions&revids=${encodeURIComponent(revid)}&rvprop=ids|timestamp|user&format=json&formatversion=2`);
  const p = r.query?.pages?.[0]; const rev = p?.revisions?.[0];
  if (!rev || Date.parse(rev.timestamp) / 1000 >= EPOCH) return null;
  const html = d.parse.text;
  const paras = [...html.matchAll(/<p>([\s\S]*?)<\/p>/g)].map((m) => strip(m[1].replace(/<sup[\s\S]*?<\/sup>/g, '').replace(/<span[^>]*class="[^"]*(IPA|nowrap|rt-commentedText)[^"]*"[\s\S]*?<\/span>/g, '')).replace(/Template:\S+/g, '').replace(/\(\s*[;,]?\s*\)/g, '').replace(/\s+([,;.])/g, '$1')).filter((t) => t.length > 60);
  const img = html.match(/<img[^>]+src="([^"]+)"[^>]*width="(\d+)"/);
  return {
    title: p.title, extract: (paras[0] || '').slice(0, 600), image: img && +img[2] >= 80 ? (img[1].startsWith('//') ? 'https:' + img[1] : img[1]) : null,
    revid: rev.revid, saved: rev.timestamp, origin: `https://en.wikipedia.org/w/index.php?oldid=${rev.revid}`,
  };
}

/**
 * Where to show a result *as the original page*, never newer than the cut-off.
 * 1. the last Internet Archive capture before the cut-off (the page exactly as people saw it then);
 * 2. Wikipedia only: the live permanent link to the pre-cut-off revision (framable);
 * 3. otherwise: null → the client falls back to its reader view.
 */
export async function openOriginal(src, p) {
  if (src === 'wikipedia') {
    const title = String(p.title || '').replace(/ /g, '_');
    const snap = title ? await wayback(`en.wikipedia.org/wiki/${title}`).catch(() => null) : null;
    if (snap) return { mode: 'archive', ...snap };
    let rev = p.rev;
    if (!rev && title) rev = (await lastRevBefore('en', title))?.revid;
    if (!rev) return null;
    const url = `https://en.wikipedia.org/w/index.php?oldid=${encodeURIComponent(rev)}`;
    return { mode: 'revision', original: url, frame: url, archive: url, date: null };
  }
  if (src === 'web') {
    const snap = await wayback(String(p.url || ''), p.year).catch(() => null);
    return snap ? { mode: 'archive', ...snap } : null;
  }
  if (src === 'hackernews') {
    const snap = await wayback(`news.ycombinator.com/item?id=${encodeURIComponent(p.id)}`).catch(() => null);
    return snap ? { mode: 'archive', ...snap } : null;
  }
  if (src === 'stackexchange') {
    const host = p.site === 'stackoverflow' ? 'stackoverflow.com' : p.site === 'superuser' ? 'superuser.com' : `${p.site}.stackexchange.com`;
    const snap = await wayback(`${host}/questions/${encodeURIComponent(p.id)}/`, undefined, true).catch(() => null);
    return snap ? { mode: 'archive', ...snap } : null;
  }
  return null;
}

/* ───────────── readers ───────────── */
export async function readWikipedia(lang, { rev, title }) {
  let revid = rev;
  let meta = null;
  if (!revid && title) {
    meta = await lastRevBefore(lang, title);
    if (!meta) return null;
    revid = meta.revid;
  }
  const d = await getJSON(`${wikiApi(lang)}?action=parse&oldid=${encodeURIComponent(revid)}&prop=text|displaytitle&format=json&formatversion=2&disableeditsection=1&disablelimitreport=1`);
  if (!d.parse) return null;
  if (!meta) {
    const r = await getJSON(`${wikiApi(lang)}?action=query&prop=revisions&revids=${encodeURIComponent(revid)}&rvprop=ids|timestamp|user&format=json&formatversion=2`);
    const p = r.query?.pages?.[0];
    meta = { title: p?.title, ...(p?.revisions?.[0] || {}) };
  }
  if (!meta.timestamp || Date.parse(meta.timestamp) / 1000 >= EPOCH) return null; // never serve post-epoch revisions
  const html = sanitize(d.parse.text)
    .replace(/<div[^>]*class="[^"]*(navbox|metadata|mw-empty-elt|reflist-lower-alpha|sistersitebox)[^"]*"[\s\S]*?<\/div>/gi, '')
    .replace(/src="\/\//g, 'src="https://').replace(/srcset="[^"]*"/g, '');
  return {
    src: 'wikipedia', lang: 'en', title: meta.title || d.parse.title, html,
    proof: [['source', 'en.wikipedia.org'], ['revision', String(revid)], ['saved', meta.timestamp], ['last editor', meta.user || '—'], ['epoch check', 'saved before 2022-11-30 ✓']],
    origin: `https://en.wikipedia.org/w/index.php?oldid=${revid}`,
  };
}

export async function readHN(id) {
  const item = await getJSON(`https://hn.algolia.com/api/v1/items/${encodeURIComponent(id)}`);
  if (!item || item.created_at_i >= EPOCH) return null;
  let count = 0;
  const render = (c, depth) => {
    if (!c || c.created_at_i >= EPOCH || !c.text || count > 160) return '';
    count++;
    const kids = depth < 5 ? (c.children || []).map((k) => render(k, depth + 1)).join('') : '';
    return `<div class="cm" id="c${c.id}"><div class="cmh">${esc(c.author || '[deleted]')} · ${esc(c.created_at.slice(0, 10))}</div>${sanitize(c.text)}${kids}</div>`;
  };
  const head = (item.url ? `<p class="lnk">link: <a href="${esc(item.url)}" data-old="1">${esc(item.url)}</a></p>` : '') + (item.text ? sanitize(item.text) : '');
  const comments = (item.children || []).map((c) => render(c, 0)).join('');
  return {
    src: 'hackernews', title: item.title || 'Discussion', html: head + `<h3>${count} comments, all written before 2022-11-30</h3>` + comments,
    proof: [['source', 'news.ycombinator.com'], ['posted', item.created_at], ['author', item.author], ['comments shown', String(count)], ['epoch check', 'every comment before 2022-11-30 ✓']],
    origin: `https://news.ycombinator.com/item?id=${item.id}`,
  };
}

export async function readSE(site, id, key) {
  const k = key ? `&key=${key}` : '';
  const s = SE_SITES.includes(site) ? site : 'stackoverflow';
  const [q, a] = await Promise.all([
    getJSON(`https://api.stackexchange.com/2.3/questions/${encodeURIComponent(id)}?site=${s}&filter=withbody${k}`),
    getJSON(`https://api.stackexchange.com/2.3/questions/${encodeURIComponent(id)}/answers?site=${s}&filter=withbody&sort=votes&pagesize=10${k}`),
  ]);
  const item = q.items?.[0];
  if (!item || item.creation_date >= EPOCH) return null;
  const answers = (a.items || []).filter((x) => x.creation_date < EPOCH);
  const d = (t) => new Date(t * 1000).toISOString().slice(0, 10);
  const html = sanitize(item.body) + `<h3>${answers.length} answers written before 2022-11-30</h3>` +
    answers.map((x) => `<div class="cm"><div class="cmh">${esc(x.owner?.display_name || 'user')} · ${d(x.creation_date)} · score ${x.score}${x.is_accepted ? ' · accepted' : ''}${x.last_edit_date && x.last_edit_date >= EPOCH ? ' · edited later by a person' : ''}</div>${sanitize(x.body)}</div>`).join('');
  return {
    src: 'stackexchange', title: strip(item.title), html,
    proof: [['source', `${s}.stackexchange`], ['asked', d(item.creation_date)], ['author', item.owner?.display_name || '—'], ['answers shown', String(answers.length)], ['epoch check', 'question and answers before 2022-11-30 ✓']],
    origin: item.link,
  };
}

/* ───────────── posts written here (Cloudflare KV, binding POSTS) ───────────── */
const SLOP = ['delve', 'tapestry', 'testament to', 'fast-paced', 'ever-evolving', 'navigate the complexities', 'it is important to note',
  'in conclusion', 'furthermore', 'moreover', 'unlock the potential', 'seamlessly', 'leverage', 'holistic', 'game-changer', 'in the realm of',
  'plays a crucial role', 'multifaceted'];
/** Server-side Sieve: recompute the Proof-of-Process score from the raw event log (port of packages/provenance + sieve). */
export function sieve(text, events) {
  const reasons = [];
  if (!Array.isArray(events) || events.length > 50000) return { decision: 'reject', score: 0, reasons: ['no proof-of-process record'] };
  let ty = 0, pa = 0, de = 0, prev; const iv = [];
  for (const e of events) {
    const n = Math.max(0, Math.min(1e6, Number(e.n) || 0)), t = Number(e.t) || 0;
    if (e.k === 'i') ty += n; else if (e.k === 'p') pa += n; else if (e.k === 'd') de += n;
    if (e.k !== 'p') { if (prev !== undefined) iv.push(t - prev); prev = t; }
  }
  const sh = iv.filter((x) => x < 2000 && x >= 0), act = sh.reduce((a, b) => a + b, 0) / 6e4;
  const f = { paste: Math.min(1, pa / Math.max(1, ty + pa - de)), rev: ty ? de / ty : 0, cv: cv(sh), pause: iv.length ? iv.filter((x) => x >= 2000).length / iv.length : 0, cpm: act > 0 ? ty / act : 0 };
  let s = 0.3 * (1 - Math.min(1, f.paste / 0.3)); if (f.paste > 0.3) reasons.push(`${Math.round(f.paste * 100)}% of the text was pasted`);
  s += 0.2 * Math.min(1, f.rev / 0.08); if (f.rev < 0.02) reasons.push('almost no corrections, like copying');
  s += 0.2 * Math.min(1, f.cv >= 0.35 && f.cv <= 2.5 ? 1 : f.cv / 0.35); if (f.cv < 0.2) reasons.push('typing rhythm is machine-regular');
  s += 0.15 * Math.min(1, f.pause / 0.02);
  s += 0.15 * (f.cpm > 0 && f.cpm < 450 ? 1 : 0); if (f.cpm >= 450) reasons.push('faster than a person types');
  if (Math.abs(ty + pa - de - text.length) > Math.max(20, text.length * 0.1)) { reasons.push('the edit record does not match the text'); s = Math.min(s, 0.3); }
  const low = text.toLowerCase();
  if (/as an ai( language)? model|as a large language model/.test(low)) return { decision: 'reject', score: 0, reasons: ['the text says it was written by an AI'] };
  const words = (low.match(/[a-z']+/g) || []).length || 1;
  const slop = SLOP.reduce((a, w) => a + low.split(w).length - 1, 0) / words * 1000;
  const score = Math.round(s * 1000) / 1000;
  if (score < 0.45) return { decision: 'reject', score, reasons };
  if (score < 0.72 || slop > 40) return { decision: 'quarantine', score, reasons: slop > 40 ? [...reasons, 'reads like generic machine prose'] : reasons };
  return { decision: 'admit', score, reasons };
}
