import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { generateKeyPair, exportPrivateKey, importKeyPair, digest } from '@web4/core';
import { extractFeatures, scoreProcess, seal, verifyManifest, type EditEvent, type SealedManifest } from '@web4/provenance';
import { textSignals, syntheticLikelihood } from '@web4/sieve';
import { Vault, seedRecords } from '@web4/vault';
import { HumanIndex } from '@web4/search';
import { inspect } from '@web4/gateway';
import { bold, dim, ok, fail, info, bar, BANNER } from './ui.ts';

const HOME = process.env.POH_HOME ?? '.poh';

function loadKey() {
  const p = join(HOME, 'identity.pem');
  if (!existsSync(p)) throw new Error('no identity — run `poh init` first');
  return importKeyPair(readFileSync(p, 'utf8'));
}

export function init(): void {
  console.log(BANNER + '\n');
  mkdirSync(HOME, { recursive: true });
  const p = join(HOME, 'identity.pem');
  if (existsSync(p)) {
    info(`identity already exists: ${bold(loadKey().did)}`);
    return;
  }
  const kp = generateKeyPair();
  writeFileSync(p, exportPrivateKey(kp), { mode: 0o600 });
  ok(`created identity ${bold(kp.did)}`);
  info('next: complete a Liveness Ceremony and collect 3 vouches to reach the Verified tier');
}

export function score(eventsFile: string): void {
  const events = JSON.parse(readFileSync(eventsFile, 'utf8')) as EditEvent[];
  const f = extractFeatures(events);
  const s = scoreProcess(f);
  console.log(`\n  ${bold('Proof-of-Process')}  ${dim(eventsFile)}\n`);
  console.log(`  typed      ${String(f.typedChars).padStart(6)}   pasted ${f.pastedChars}   deleted ${f.deletedChars}`);
  console.log(`  rhythm cv  ${f.rhythmCv.toFixed(2).padStart(6)}   pauses ${(f.thinkingPauseRatio * 100).toFixed(1)}%   cpm ${Math.round(f.cpm)}`);
  console.log(`\n  human score ${bar(s.score)} ${bold(s.score.toFixed(3))}  ${s.verdict.toUpperCase()}`);
  s.reasons.forEach((r) => info(r));
  console.log();
}

export function sealCmd(textFile: string, eventsFile: string): void {
  const kp = loadKey();
  const text = readFileSync(textFile, 'utf8');
  const events = JSON.parse(readFileSync(eventsFile, 'utf8')) as EditEvent[];
  const m = seal(kp, digest({ holder: kp.did }), text, events);
  const out = textFile + '.web4.json';
  writeFileSync(out, JSON.stringify(m, null, 2));
  (m.payload.humanScore.verdict === 'human' ? ok : fail)(`sealed ${textFile} → ${out}  (score ${m.payload.humanScore.score})`);
}

export function verify(textFile: string, manifestFile: string): void {
  const m = JSON.parse(readFileSync(manifestFile, 'utf8')) as SealedManifest;
  const r = verifyManifest(m, readFileSync(textFile, 'utf8'));
  if (r.ok) ok(`authentic human work by ${bold(m.signer)}`);
  else r.problems.forEach((p) => fail(p));
  process.exitCode = r.ok ? 0 : 1;
}

export function stylometry(textFile: string): void {
  const s = textSignals(readFileSync(textFile, 'utf8'));
  const p = syntheticLikelihood(s);
  console.log(`\n  ${bold('Sieve · stylometry')}  ${dim('(secondary signal — never convicts alone)')}\n`);
  console.log(`  burstiness        ${s.burstiness.toFixed(2)}`);
  console.log(`  lexical diversity ${s.lexicalDiversity.toFixed(2)}`);
  console.log(`  boilerplate /1k   ${s.boilerplateRate.toFixed(1)}`);
  console.log(`  transition opens  ${(s.transitionOpenRate * 100).toFixed(0)}%`);
  console.log(`\n  synthetic likelihood ${bar(p)} ${bold(p.toFixed(2))}\n`);
}

export function search(query: string): void {
  const v = new Vault(join(HOME, 'vault.ndjson'));
  if (v.size === 0) seedRecords().forEach((r) => v.put(r));
  const idx = new HumanIndex();
  v.all().forEach((r) => idx.add({ id: r.id, title: r.title, body: r.body, url: r.url, trust: 1, era: r.era, firstSeen: r.firstSeen }));
  const hits = idx.search(query);
  console.log(`\n  ${bold('HumanSearch')} ${dim(`"${query}" · ${idx.size} verified documents · 0 synthetic`)}\n`);
  if (hits.length === 0) info('no human has written about this yet. maybe you should.');
  hits.forEach((h, i) => {
    console.log(`  ${bold(String(i + 1) + '.')} ${bold(h.doc.title)}  ${dim(new Date(h.doc.firstSeen).getUTCFullYear().toString())}`);
    console.log(`     ${dim(h.doc.url)}`);
    console.log(`     ${h.snippet}\n`);
  });
}

export function shield(ua: string): void {
  const r = inspect({ 'user-agent': ua, 'accept-language': 'en' });
  (r.allowed ? ok : fail)(`${r.class}${r.reason ? ' — ' + r.reason : ''}`);
}

export function vault(): void {
  const v = new Vault(join(HOME, 'vault.ndjson'));
  if (v.size === 0) seedRecords().forEach((r) => v.put(r));
  console.log(`\n  ${bold('The Vault')} ${dim('· the human web before 2022-11-30')}\n`);
  for (const r of v.all()) {
    console.log(`  ${dim(r.id.slice(0, 14))}  ${new Date(r.firstSeen).toISOString().slice(0, 10)}  ${r.title}`);
  }
  console.log(`\n  ${v.size} records · merkle root ${bold(v.log.root().slice(0, 24))}…\n`);
}
