import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateKeyPair } from '@web4/core';
import { seal, simulateHuman, simulatePaste, captureClaim, editClaim } from '@web4/provenance';
import { sieve, textSignals, syntheticLikelihood, drawPanel, tally, DEFAULT_POLICY } from '../src/index.ts';

const HUMAN_TEXT = `I moved to Lisbon in March. Rained for nine days straight. My landlord, a retired
ferry mechanic called Rui, kept bringing me soup I didn't ask for and stories I couldn't follow. By April
I could follow about half. The tram outside my window is louder than anything in my old life, and honestly?
I've started to like it. Some nights I sit on the stairs with a beer and count the bells.`;

const SLOP_TEXT = `In today's fast-paced world, it is important to note that technology plays a crucial role in our lives.
Furthermore, it is a testament to human ingenuity. Moreover, we must navigate the complexities of this ever-evolving landscape.
Additionally, leveraging robust and holistic solutions can unlock the potential of a rich tapestry of opportunities.
In conclusion, embracing this multifaceted journey will seamlessly transform the realm of innovation.`;

test('stylometry separates human prose from boilerplate', () => {
  const h = syntheticLikelihood(textSignals(HUMAN_TEXT));
  const s = syntheticLikelihood(textSignals(SLOP_TEXT));
  assert.ok(h < 0.45, `human ${h}`);
  assert.ok(s >= 0.8, `slop ${s}`);
});

test('no passport → reject', () => {
  const v = sieve({ kind: 'text', body: HUMAN_TEXT, authorVerified: false });
  assert.equal(v.decision, 'reject');
});

test('human draft with valid manifest is admitted', () => {
  const kp = generateKeyPair();
  const events = simulateHuman(HUMAN_TEXT.length, 11);
  const manifest = seal(kp, 'pd', HUMAN_TEXT, events);
  const v = sieve({ kind: 'text', body: HUMAN_TEXT, manifest, events, authorVerified: true });
  assert.equal(v.decision, 'admit', JSON.stringify(v));
});

test('pasted slop is rejected', () => {
  const kp = generateKeyPair();
  const events = simulatePaste(SLOP_TEXT.length);
  const manifest = seal(kp, 'pd', SLOP_TEXT, events);
  const v = sieve({ kind: 'text', body: SLOP_TEXT, manifest, events, authorVerified: true });
  assert.equal(v.decision, 'reject');
});

test('AI self-disclosure is an instant reject', () => {
  const kp = generateKeyPair();
  const body = 'As an AI language model, I think Lisbon is lovely.';
  const events = simulateHuman(body.length, 2);
  const v = sieve({ kind: 'text', body, manifest: seal(kp, 'pd', body, events), events, authorVerified: true });
  assert.equal(v.decision, 'reject');
});

test('photo with trusted capture chain is admitted, AI-edited one rejected', () => {
  const cam = generateKeyPair();
  const policy = { ...DEFAULT_POLICY, trustedDevices: new Set([cam.did]) };
  const c0 = captureClaim(cam, 'img', 'Leica M11');
  assert.equal(sieve({ kind: 'image', body: 'img', provenance: [c0], authorVerified: true }, policy).decision, 'admit');
  const c1 = editClaim(cam, c0, 'img2', 'ai-edited');
  assert.equal(sieve({ kind: 'image', body: 'img2', provenance: [c0, c1], authorVerified: true }, policy).decision, 'reject');
});

test('jury: panel excludes conflicts, supermajority required', () => {
  const panel = drawPanel(['a', 'b', 'c', 'd', 'e', 'f'], new Set(['a']), 5, 42);
  assert.equal(panel.length, 5);
  assert.ok(!panel.includes('a'));
  assert.equal(tally([{ juror: 'a', vote: 'synthetic' }, { juror: 'b', vote: 'human' }]), 'admit');
  assert.equal(tally([{ juror: 'a', vote: 'synthetic' }, { juror: 'b', vote: 'synthetic' }, { juror: 'c', vote: 'human' }]), 'reject');
});
