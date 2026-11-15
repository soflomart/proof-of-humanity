# RFC-0001 · Human Passport

* **Status:** Accepted · **Created:** 2026-11-15 · **Implementation:** `packages/passport`

## 1. Motivation
Web4 needs to answer "is there a person behind this session?" without learning *who*.

## 2. Credential
```ts
interface PassportClaims {
  type: 'Web4HumanPassport';
  version: 'web4/0.4';
  subject: string;      // did:web4:<128-bit hex>
  tier: 'seedling' | 'verified' | 'anchored';
  vouchCount: number;
  liveness: string;     // sha256(salt ‖ transcript)
  issuedAt: number;     // ms
  expiresAt: number;    // issuedAt + 180 days
  vouchRoot: string;    // Merkle root of vouch digests
}
```
The credential MUST be signed with the issuer's Ed25519 key over its canonical JSON (§core/canonical).

## 3. Tiers
| Tier | Requirements | Can |
|---|---|---|
| seedling | liveness | read, write (quarantined by default) |
| verified | liveness + ≥ 3 *effective* vouches | read, write, vouch, jury |
| anchored | verified + in-person Steward attestation | all + Steward-level juries |

## 4. Effective vouches
`effective = min(#distinct join-clusters, Σ min(1, reputation(voucher)))` where a join-cluster is a
set of vouchers who joined within 7 days of each other.

## 5. Revocation & slashing
Revoking a passport MUST reduce each voucher's reputation by 0.5 (floor 0). Revocations are logged
publicly.

## 6. Nullifiers
`nullifier(scope) = sha256("web4-nullifier" ‖ 0x00 ‖ holderSecret ‖ 0x00 ‖ scope)`. Gateways MUST
key accounts by nullifier, never by DID. v0.5 replaces direct disclosure with a ZK membership proof.
