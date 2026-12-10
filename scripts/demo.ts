/**
 * End-to-end demo: spins up a gateway, onboards a human, then shows an AI
 * agent, a scraper and a slop author failing while a person succeeds.
 *
 *   npm run demo
 */
import type { AddressInfo } from 'node:net';
import { generateKeyPair } from '@web4/core';
import { issueChallenge, evaluate } from '@web4/passport';
import { seal, simulateHuman, simulatePaste } from '@web4/provenance';
import { createGateway } from '@web4/gateway';

const BROWSER = { 'user-agent': 'Mozilla/5.0 (Macintosh) Safari/605.1.15', 'accept-language': 'en' };
const line = (s = '') => console.log(s);
const step = (n: number, s: string) => line(`\n── ${n}. ${s} ${'─'.repeat(Math.max(0, 60 - s.length))}`);

const gw = createGateway({ name: 'demo.web4' });
await new Promise<void>((r) => gw.server.listen(0, r));
const base = `http://127.0.0.1:${(gw.server.address() as AddressInfo).port}`;

step(1, 'An AI crawler knocks on the door');
let r = await fetch(`${base}/v1/search?q=bread`, { headers: { 'user-agent': 'GPTBot/1.2', 'accept-language': 'en' } });
line(`   ${r.status} ${JSON.stringify(await r.json())}`);

step(2, 'A python scraper tries');
r = await fetch(`${base}/v1/search?q=bread`, { headers: { 'user-agent': 'python-requests/2.32', 'accept-language': 'en' } });
line(`   ${r.status} ${(await r.json()).message}`);

step(3, 'Ana completes a liveness ceremony and gets 3 vouches');
const ana = generateKeyPair();
const t0 = Date.now();
['did:web4:elder-1', 'did:web4:elder-2', 'did:web4:elder-3'].forEach((d, i) => {
  gw.issuer.graph.addMember(d, t0 - (400 - i * 60) * 86_400_000);
  gw.issuer.graph.vouch({ voucher: d, vouchee: ana.did, context: 'met-in-person', issuedAt: t0 });
});
const ch = issueChallenge();
const live = evaluate(ch, { challengeId: ch.id, intervals: [230, 310, 190, 420, 270, 350, 205], errors: [2.4, 5.1, 1.3, 3.8, 6.2, 2.0, 4.4], submittedAt: ch.issuedAt + 5200 });
const passport = gw.issuer.issue({ subject: ana.did, liveness: live });
line(`   liveness ${live.passed ? 'passed' : 'failed'} · tier ${passport.payload.tier} · ${ana.did}`);

step(4, 'Ana opens a Human Session');
r = await fetch(`${base}/v1/session`, { method: 'POST', headers: BROWSER, body: JSON.stringify({ passport }) });
const { session } = await r.json();
const auth = { ...BROWSER, authorization: `Human ${session}` };
line(`   ${r.status} session ${session.slice(0, 32)}…`);

step(5, 'Ana searches the pre-AI Vault');
const s = await (await fetch(`${base}/v1/search?q=sourdough+starter`, { headers: auth })).json();
for (const h of s.results) line(`   ${h.firstSeen}  ${h.title}`);

step(6, 'Someone pastes a chatbot essay');
const slop = "In today's fast-paced world, it is important to note that bread plays a crucial role. Furthermore, it is a testament to tradition. Moreover, we must navigate the complexities of an ever-evolving landscape.";
let m = seal(ana, 'pd', slop, simulatePaste(slop.length));
r = await fetch(`${base}/v1/publish`, { method: 'POST', headers: auth, body: JSON.stringify({ kind: 'text', body: slop, manifest: m }) });
const v1 = await r.json();
line(`   ${r.status} ${v1.decision.toUpperCase()} — ${v1.reasons.join('; ')}`);

step(7, 'Ana writes a post herself');
const post = 'Gerald the starter is three years old now\nHe survived a move, a heatwave and my cousin feeding him rye without asking. Today he made the best loaf of my life and I did not take a single photo because I was too busy eating it.';
const ev = simulateHuman(post.length, 17);
m = seal(ana, 'pd', post, ev);
r = await fetch(`${base}/v1/publish`, { method: 'POST', headers: auth, body: JSON.stringify({ kind: 'text', body: post, manifest: m, events: ev }) });
const v2 = await r.json();
line(`   ${r.status} ${v2.decision.toUpperCase()} — ${v2.reasons.join('; ')}`);

step(8, 'Transparency log checkpoint');
const cp = await (await fetch(`${base}/v1/log/checkpoint`, { headers: auth })).json();
line(`   size ${cp.payload.size} · root ${cp.payload.root.slice(0, 24)}… · signed by ${cp.signer}`);

gw.server.close();
line('\n   ✓ demo complete — humans in, machines out.\n');
