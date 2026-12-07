# Privacy

Web4 has to know that you are a person. It does **not** have to know *which* person.

| Data | Stored? | Where | Notes |
|---|---|---|---|
| Face / voice / fingerprint | **never** | — | liveness uses motor timing only |
| Liveness transcript | commitment only | issuer | `sha256(salt ‖ transcript)` — salt stays on device |
| Real name, email, phone | **never** | — | not part of the protocol |
| DID | yes | your device, issuer | never sent to gateways |
| Gateway pseudonym | yes | gateway | scoped nullifier — differs per site, unlinkable |
| Keystrokes | **never** | — | only event kind + timing + count |
| Edit log | optional | your device | disclose only if your work is challenged |
| Vouches | yes, public | vouch graph | who vouched for whom is public by design (accountability) |

The reference implementation computes nullifiers with a plain hash. In v0.5 this is replaced by a
zero-knowledge proof of "I hold a valid, unrevoked passport in the issuer's registry and this is my
nullifier for scope S" — so even the issuer can't see which gateway you visit.
