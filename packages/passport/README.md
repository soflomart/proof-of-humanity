# @web4/passport

Proof of **personhood** without identity. Implements [RFC-0001](../../specs/RFC-0001-human-passport.md).

| File | Purpose |
|---|---|
| `src/liveness.ts` | randomised motor challenge, `motorScore()`, transcript commitments |
| `src/vouch-graph.ts` | vouch budget, collusion-cluster discount, slashing on revocation |
| `src/nullifier.ts` | per-scope pseudonyms, one-human-one-account registry |
| `src/issuer.ts` | `PassportIssuer.issue / verify / revoke`, tier assignment |
| `src/types.ts` | `PassportClaims`, `Vouch`, `Tier`, `LivenessResult` |
