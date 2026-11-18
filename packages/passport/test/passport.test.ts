import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateKeyPair } from '@web4/core';
import {
  PassportIssuer,
  issueChallenge,
  evaluate,
  motorScore,
  nullifier,
  NullifierRegistry,
  VouchGraph,
} from '../src/index.ts';

const DAY = 86_400_000;

function humanResponse(challengeId: string, at: number) {
  // irregular, plausible human timings and tracing errors
  const intervals = [212, 340, 187, 401, 265, 298, 520, 233, 310, 276];
  const errors = [3.1, 1.2, 6.5, 2.2, 0.9, 4.8, 2.7, 7.9, 1.5, 3.3];
  return { challengeId, intervals, errors, submittedAt: at };
}

test('scripted perfectly-regular input fails the motor score', () => {
  const r = { challengeId: 'x', intervals: Array(10).fill(100), errors: Array(10).fill(0), submittedAt: 0 };
  assert.ok(motorScore(r) < 0.7);
});

test('human-like input passes the liveness ceremony', () => {
  const ch = issueChallenge(1000);
  const res = evaluate(ch, humanResponse(ch.id, 5000));
  assert.equal(res.passed, true);
  assert.match(res.transcriptCommitment, /^[0-9a-f]{64}$/);
});

test('late responses fail', () => {
  const ch = issueChallenge(0);
  assert.equal(evaluate(ch, humanResponse(ch.id, 60_000)).passed, false);
});

test('issuer grants tiers based on vouches and verifies passports', () => {
  const issuer = new PassportIssuer(generateKeyPair());
  const t0 = Date.UTC(2026, 0, 1);
  const elders = ['did:web4:a', 'did:web4:b', 'did:web4:c'];
  elders.forEach((d, i) => issuer.graph.addMember(d, t0 + i * 30 * DAY));
  const alice = generateKeyPair().did;
  const now = t0 + 200 * DAY;
  elders.forEach((d) =>
    issuer.graph.vouch({ voucher: d, vouchee: alice, context: 'met-in-person', issuedAt: now }),
  );
  const ch = issueChallenge(now);
  const p = issuer.issue({ subject: alice, liveness: evaluate(ch, humanResponse(ch.id, now + 3000)) }, now);
  assert.equal(p.payload.tier, 'verified');
  assert.deepEqual(issuer.verify(p, now + 1000), { ok: true });
  issuer.revoke(p);
  assert.deepEqual(issuer.verify(p, now + 1000), { ok: false, reason: 'revoked' });
});

test('collusion ring that joined together counts as a single vouch', () => {
  const g = new VouchGraph();
  const t = Date.UTC(2026, 5, 1);
  ['r1', 'r2', 'r3'].forEach((d) => g.addMember(d, t));
  ['r1', 'r2', 'r3'].forEach((d) => g.vouch({ voucher: d, vouchee: 'sybil', context: 'colleague', issuedAt: t }));
  assert.equal(g.effectiveVouches('sybil'), 1);
});

test('revoking a fraudster slashes the vouchers', () => {
  const g = new VouchGraph();
  g.addMember('honest');
  g.vouch({ voucher: 'honest', vouchee: 'fraud', context: 'colleague', issuedAt: Date.now() });
  g.addMember('fraud');
  g.revoke('fraud');
  assert.equal(g.reputationOf('honest'), 0.5);
});

test('nullifiers: one human, one account per scope, unlinkable across scopes', () => {
  const reg = new NullifierRegistry();
  const secret = 'holder-secret';
  assert.equal(reg.register('forum.example', nullifier(secret, 'forum.example')), true);
  assert.equal(reg.register('forum.example', nullifier(secret, 'forum.example')), false);
  assert.notEqual(nullifier(secret, 'a'), nullifier(secret, 'b'));
});
