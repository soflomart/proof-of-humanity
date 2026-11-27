import { test } from 'node:test';
import assert from 'node:assert/strict';
import { seedRecords } from '@web4/vault';
import { HumanIndex, tokenize } from '../src/index.ts';

function build() {
  const idx = new HumanIndex();
  for (const r of seedRecords()) {
    idx.add({ id: r.id, title: r.title, body: r.body, url: r.url, trust: 1, era: r.era, firstSeen: r.firstSeen });
  }
  return idx;
}

test('tokenizer stems and drops stopwords', () => {
  assert.deepEqual(tokenize('The chains are skipping'), ['chain', 'skipp']);
});

test('finds the bike forum thread', () => {
  const hits = build().search('bike chain skips');
  assert.match(hits[0]!.doc.url, /bike-chain/);
  assert.ok(hits[0]!.snippet.length > 0);
});

test('time filter works', () => {
  const hits = build().search('cello', { before: Date.parse('2010-01-01') });
  assert.equal(hits.length, 0);
});

test('trust prior boosts verified pages', () => {
  const idx = new HumanIndex();
  idx.add({ id: 'a', title: 'lichen', body: 'lichen growth', url: 'a', trust: 0.2, era: 'human-verified', firstSeen: 0 });
  idx.add({ id: 'b', title: 'lichen', body: 'lichen growth', url: 'b', trust: 1, era: 'pre-synthetic', firstSeen: 0 });
  assert.equal(idx.search('lichen')[0]!.doc.id, 'b');
});
