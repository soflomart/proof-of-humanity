# Architecture

<p align="center"><img src="../assets/diagrams/architecture.svg" width="100%" alt="Web4 architecture"></p>

Web4 is a set of small, independent packages glued together by one rule:

> **Nothing enters and nothing leaves without crossing the human perimeter.**

## Packages

| Package | Responsibility | Key types |
|---|---|---|
| [`@web4/core`](../packages/core) | canonical JSON, Ed25519 identities (`did:web4`), Merkle trees, errors | `Signed<T>`, `KeyPair`, `ProofStep` |
| [`@web4/passport`](../packages/passport) | liveness ceremony, vouch graph, scoped nullifiers, issuer | `Passport`, `VouchGraph`, `PassportIssuer` |
| [`@web4/provenance`](../packages/provenance) | Proof-of-Process scoring & sealing, media capture chains | `ProcessManifest`, `SignedClaim` |
| [`@web4/sieve`](../packages/sieve) | admission policy, stylometric signals, Human Jury | `Verdict`, `SievePolicy` |
| [`@web4/vault`](../packages/vault) | pre-synthetic archive, multi-witness admission, transparency log | `VaultRecord`, `TransparencyLog` |
| [`@web4/search`](../packages/search) | HumanSearch — BM25 × trust over verified documents | `HumanIndex`, `Hit` |
| [`@web4/gateway`](../packages/gateway) | HTTP edge: Agent Shield, Human Sessions, REST API | `createGateway`, `SessionAuthority` |
| [`poh` CLI](../packages/cli) | local identity, sealing, verifying, searching | — |

Dependency graph (acyclic, enforced by `scripts/lint.ts`):

```mermaid
graph LR
  core --> passport
  core --> provenance
  provenance --> sieve
  core --> vault
  vault --> search
  passport --> gateway
  sieve --> gateway
  search --> gateway
  vault --> gateway
  gateway --> cli
  sieve --> cli
```

## Read path

```mermaid
sequenceDiagram
  autonumber
  participant H as Human (browser + Human Lens)
  participant S as Agent Shield
  participant G as Gateway
  participant I as Passport Issuer
  participant X as HumanSearch
  H->>S: GET /v1/search?q=...
  S-->>H: 403 if AI agent / automation fingerprint
  H->>G: POST /v1/session { passport }
  G->>I: verify(passport)
  I-->>G: ok · tier=verified
  G-->>H: Human Session (scoped nullifier, 12h)
  H->>G: GET /v1/search (Authorization: Human …)
  G->>G: HumanPace token bucket
  G->>X: search(q)
  X-->>G: hits (BM25 × trust)
  G-->>H: results + X-Robots-Tag: noai
```

## Write path

```mermaid
sequenceDiagram
  autonumber
  participant A as Author (Web4 editor)
  participant P as Provenance
  participant G as Gateway
  participant V as Sieve
  participant J as Human Jury
  A->>P: edit events (timings only)
  P->>P: features → HumanScore
  P-->>A: sealed ProcessManifest (Ed25519)
  A->>G: POST /v1/publish { body, manifest, events }
  G->>V: sieve(submission)
  alt hard failure
    V-->>G: reject + reasons
  else ambiguous
    V->>J: quarantine
    J-->>V: 2/3 vote
  else clean
    V-->>G: admit → index
  end
```

## Design decisions

* **No runtime dependencies.** The whole trusted computing base is Node's standard library plus
  ~2,000 lines in this repo. Supply-chain attacks are an AI-content vector too.
* **Erasable TypeScript.** Runs directly on Node ≥ 22.18 with type stripping; no build step to audit.
* **Deterministic everything.** Canonical JSON + seeded PRNGs make every signature and every test reproducible.
* **Commitments, not data.** Liveness transcripts, vouch sets and edit logs are committed by hash;
  the raw material stays on the human's device unless they choose to disclose it.
