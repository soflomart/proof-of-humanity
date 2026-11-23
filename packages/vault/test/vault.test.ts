import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { generateKeyPair, sha256 } from '@web4/core';
import { Vault, seedRecords, makeRecord, admit, TransparencyLog } from '../src/index.ts';

test('seed corpus is admitted and persisted', () => {
  const path = join(mkdtempSync(join(tmpdir(), 'vault-')), 'vault.ndjson');
  const v = new Vault(path);
  seedRecords().forEach((r) => v.put(r));
  assert.equal(v.size, 6);
  const reopened = new Vault(path);
  assert.equal(reopened.size, 6);
  assert.equal(reopened.log.root(), v.log.root());
});

test('post-2022 single-source page is refused', () => {
  const body = 'Unlock the potential of synergy.';
  const r = makeRecord({
    url: 'http://x.example', title: 'x', lang: 'en', body, tags: [],
    witnesses: [
      { source: 'internet-archive', observedAt: Date.parse('2023-05-01'), contentHash: sha256(body) },
      { source: 'common-crawl', observedAt: Date.parse('2023-06-01'), contentHash: sha256(body) },
    ],
  });
  assert.equal(admit(r).admitted, false);
});

test('witness hash mismatch is refused', () => {
  const r = seedRecords()[0]!;
  const tampered = { ...r, body: r.body + ' (edited in 2024)' };
  assert.match(admit(tampered).reason, /mismatch/);
});

test('inclusion proofs verify against a signed checkpoint', () => {
  const steward = generateKeyPair();
  const v = new Vault();
  const recs = seedRecords();
  recs.forEach((r) => v.put(r));
  const cp = v.log.checkpoint(steward);
  assert.equal(TransparencyLog.verifyInclusion(recs[2]!.id, v.log.prove(2), cp), true);
  assert.equal(TransparencyLog.verifyInclusion('h1deadbeef', v.log.prove(2), cp), false);
});
