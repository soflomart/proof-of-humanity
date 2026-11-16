import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  canonicalize,
  generateKeyPair,
  signObject,
  verifyObject,
  merkleRoot,
  merkleProof,
  verifyMerkleProof,
  exportPrivateKey,
  importKeyPair,
} from '../src/index.ts';

test('canonicalize sorts keys and drops undefined', () => {
  assert.equal(canonicalize({ b: 1, a: [true, null], c: undefined }), '{"a":[true,null],"b":1}');
});

test('canonicalize rejects NaN', () => {
  assert.throws(() => canonicalize({ x: NaN }));
});

test('ed25519 sign / verify round-trip', () => {
  const kp = generateKeyPair();
  const s = signObject(kp, { hello: 'human' });
  assert.ok(s.signer.startsWith('did:web4:'));
  assert.equal(verifyObject(s), true);
  assert.equal(verifyObject({ ...s, payload: { hello: 'bot' } }), false);
});

test('keys survive PEM export/import', () => {
  const kp = generateKeyPair();
  const again = importKeyPair(exportPrivateKey(kp));
  assert.equal(again.did, kp.did);
});

test('merkle proofs verify for every leaf', () => {
  const leaves = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];
  const root = merkleRoot(leaves);
  leaves.forEach((leaf, i) => {
    assert.equal(verifyMerkleProof(leaf, merkleProof(leaves, i), root), true);
  });
  assert.equal(verifyMerkleProof('z', merkleProof(leaves, 0), root), false);
});
