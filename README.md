<p align="center"><img src="assets/brand/web4-logo.jpg" width="420" alt="Web4"></p>

# Proof of Humanity · Web4

A human-only layer of the internet: verified humans read and write, AI agents are refused at the
edge, content must carry Proof-of-Process, and the pre-2022 human web is sealed in the Vault.

## Packages

| Package | |
|---|---|
| `@web4/core` | canonical JSON, Ed25519 `did:web4`, Merkle trees |
| `@web4/passport` | liveness, vouch graph, nullifiers, issuer |
| `@web4/provenance` | Proof-of-Process, manifests, capture chains |
| `@web4/sieve` | admission policy, stylometry, Human Jury |
| `@web4/vault` | pre-synthetic archive, transparency log |
| `@web4/search` | HumanSearch (BM25 × trust) |
| `@web4/gateway` | Agent Shield, Human Sessions, REST API |

## Quick start

```bash
npm install
npm test
npm run gateway
```

Specs live in [`specs/`](specs). License: Apache-2.0.
