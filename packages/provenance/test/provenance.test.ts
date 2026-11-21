import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateKeyPair } from '@web4/core';
import {
  extractFeatures,
  scoreProcess,
  seal,
  verifyManifest,
  simulateHuman,
  simulatePaste,
  simulateTypingBot,
  captureClaim,
  editClaim,
  verifyChain,
} from '../src/index.ts';

test('a simulated human draft scores as human', () => {
  const s = scoreProcess(extractFeatures(simulateHuman(1500)));
  assert.equal(s.verdict, 'human', JSON.stringify(s));
});

test('pasted LLM output is flagged synthetic', () => {
  const s = scoreProcess(extractFeatures(simulatePaste(1500)));
  assert.equal(s.verdict, 'synthetic');
  assert.ok(s.reasons.some((r) => r.includes('pasted')));
});

test('constant-speed typing bot is not considered human', () => {
  const s = scoreProcess(extractFeatures(simulateTypingBot(1500)));
  assert.notEqual(s.verdict, 'human');
});

test('sealed manifest detects content tampering and score forgery', () => {
  const author = generateKeyPair();
  const events = simulateHuman(600, 3);
  const text = 'An essay written by a person.';
  const m = seal(author, 'passport-digest', text, events);
  assert.equal(verifyManifest(m, text, events).ok, true);
  assert.ok(verifyManifest(m, text + '!', events).problems.includes('content was modified after sealing'));
  const forged = { ...m, payload: { ...m.payload, humanScore: { ...m.payload.humanScore, score: 0.99 } } };
  assert.equal(verifyManifest(forged, text).ok, false);
});

test('camera provenance chain: capture → crop is valid, generative fill is rejected', () => {
  const camera = generateKeyPair();
  const editor = generateKeyPair();
  const trusted = new Set([camera.did]);
  const c0 = captureClaim(camera, 'raw-bytes', 'Fujifilm X100VI');
  const c1 = editClaim(editor, c0, 'cropped-bytes', 'cropped');
  assert.deepEqual(verifyChain([c0, c1], trusted), { ok: true });
  const c2 = editClaim(editor, c1, 'filled-bytes', 'ai-edited');
  assert.equal(verifyChain([c0, c1, c2], trusted).ok, false);
  assert.equal(verifyChain([c0], new Set()).ok, false);
});
