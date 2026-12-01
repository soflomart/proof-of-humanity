import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { generateKeyPair } from '@web4/core';
import { issueChallenge, evaluate } from '@web4/passport';
import { seal, simulateHuman } from '@web4/provenance';
import { createGateway, inspect, HumanPace, type Gateway } from '../src/index.ts';

let gw: Gateway;
let base: string;
const BROWSER = {
  'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_5) AppleWebKit/605.1.15 Safari/605.1.15',
  'accept-language': 'en-GB,en;q=0.9',
};

before(async () => {
  gw = createGateway({ sessionSecret: 'x'.repeat(40) });
  await new Promise<void>((r) => gw.server.listen(0, r));
  base = `http://127.0.0.1:${(gw.server.address() as AddressInfo).port}`;
});
after(() => gw.server.close());

function passport() {
  const human = generateKeyPair();
  const ch = issueChallenge();
  const res = evaluate(ch, {
    challengeId: ch.id,
    intervals: [212, 340, 187, 401, 265, 298, 520, 233],
    errors: [3.1, 1.2, 6.5, 2.2, 0.9, 4.8, 2.7, 7.9],
    submittedAt: ch.issuedAt + 4000,
  });
  return { human, passport: gw.issuer.issue({ subject: human.did, liveness: res }) };
}

test('shield classifies agents', () => {
  assert.equal(inspect({ 'user-agent': 'Mozilla/5.0 (compatible; GPTBot/1.2)' }).class, 'ai-agent');
  assert.equal(inspect({ 'user-agent': 'python-requests/2.32' }).class, 'automation');
  assert.equal(inspect(BROWSER).allowed, true);
});

test('human pace limiter blocks scrapers', () => {
  const p = new HumanPace(5, 1);
  const results = Array.from({ length: 8 }, () => p.take('k', 1000));
  assert.deepEqual(results.filter(Boolean).length, 5);
});

test('AI crawler gets 403 from the gateway', async () => {
  const r = await fetch(base + '/v1/search?q=bike', { headers: { 'user-agent': 'ClaudeBot/1.0', 'accept-language': 'en' } });
  assert.equal(r.status, 403);
  assert.equal((await r.json()).error, 'E_AGENT_BLOCKED');
});

test('browser without a Human Session gets 401', async () => {
  const r = await fetch(base + '/v1/search?q=bike', { headers: BROWSER });
  assert.equal(r.status, 401);
});

test('verified human can open a session, search and publish', async () => {
  const { human, passport: p } = passport();
  const s = await fetch(base + '/v1/session', { method: 'POST', headers: BROWSER, body: JSON.stringify({ passport: p }) });
  assert.equal(s.status, 201);
  const { session } = await s.json();
  const auth = { ...BROWSER, authorization: `Human ${session}` };

  const r = await fetch(base + '/v1/search?q=sourdough+starter', { headers: auth });
  const body = await r.json();
  assert.equal(r.status, 200);
  assert.match(body.results[0].title, /sourdough/i);
  assert.equal(r.headers.get('x-robots-tag'), 'noai, noimageai, noindex');

  const text = 'Notes from my allotment\nThe beans came up crooked again this year but the courgettes went wild, I have given away eleven so far and the neighbours have started hiding.';
  const events = simulateHuman(text.length, 5);
  const manifest = seal(human, 'pd', text, events);
  const pub = await fetch(base + '/v1/publish', { method: 'POST', headers: auth, body: JSON.stringify({ kind: 'text', body: text, manifest, events }) });
  assert.equal((await pub.json()).decision, 'admit');

  const found = await (await fetch(base + '/v1/search?q=courgettes&era=human-verified', { headers: auth })).json();
  assert.equal(found.results.length, 1);
});

test('well-known endpoint and robots.txt are public', async () => {
  const wk = await (await fetch(base + '/.well-known/web4')).json();
  assert.equal(wk.policy.aiAgents, 'denied');
  const robots = await (await fetch(base + '/robots.txt')).text();
  assert.match(robots, /User-agent: gptbot\nDisallow: \//);
});
