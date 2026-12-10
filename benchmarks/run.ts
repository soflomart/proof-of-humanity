/**
 * Micro-benchmarks for the hot paths of a gateway.
 *   npm run bench
 */
import { performance } from 'node:perf_hooks';
import { generateKeyPair, signObject, verifyObject, merkleRoot } from '@web4/core';
import { extractFeatures, scoreProcess, simulateHuman } from '@web4/provenance';
import { textSignals } from '@web4/sieve';
import { HumanIndex } from '@web4/search';
import { inspect } from '@web4/gateway';

function bench(name: string, n: number, fn: () => void): void {
  for (let i = 0; i < Math.min(50, n); i++) fn();
  const t = performance.now();
  for (let i = 0; i < n; i++) fn();
  const ms = performance.now() - t;
  const ops = Math.round((n / ms) * 1000);
  console.log(`  ${name.padEnd(34)} ${ops.toLocaleString('en').padStart(10)} ops/s   ${(ms / n * 1000).toFixed(1).padStart(8)} µs/op`);
}

const kp = generateKeyPair();
const signed = signObject(kp, { hello: 'human', n: 42 });
const events = simulateHuman(2000, 1);
const text = 'I moved to Lisbon in March. It rained for nine days. '.repeat(40);
const idx = new HumanIndex();
for (let i = 0; i < 2000; i++) idx.add({ id: 'd' + i, title: 'doc ' + i, body: `bread bike cello lichen ${i % 97} train snow ${i}`, url: 'u' + i, trust: (i % 10) / 10, era: 'pre-synthetic', firstSeen: 0 });
const leaves = Array.from({ length: 1024 }, (_, i) => 'leaf' + i);

console.log('\n  Web4 benchmarks  (node ' + process.version + ')\n');
bench('ed25519 sign (canonical json)', 2000, () => signObject(kp, { hello: 'human', n: 42 }));
bench('ed25519 verify', 2000, () => verifyObject(signed));
bench('proof-of-process score (2k chars)', 2000, () => scoreProcess(extractFeatures(events)));
bench('stylometry (2.2k chars)', 2000, () => textSignals(text));
bench('agent shield inspect', 200000, () => inspect({ 'user-agent': 'Mozilla/5.0 Safari', 'accept-language': 'en' }));
bench('humansearch query (2k docs)', 5000, () => idx.search('bread snow cello'));
bench('merkle root (1024 leaves)', 200, () => merkleRoot(leaves));
console.log();
