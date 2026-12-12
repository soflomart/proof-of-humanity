# Walkthrough — every stage, end to end

This document follows one person, **Ana**, from "I've never heard of Web4" to "my essay is
searchable by other humans", and shows exactly which code runs at each step.

<p align="center"><img src="https://d2ol7oe51mr4n9.cloudfront.net/user_33EcPStU2KfaxLx3yJsepSmJQhj/1b19e285-420f-4b71-8e25-32bde3a23195.gif" width="80%" alt="The human gate"></p>

---

## Stage 0 — Identity

```bash
poh init
#  OK  created identity did:web4:740ede288e93e18aedc12761dbf6fb5e
```

* Code: [`packages/core/src/keys.ts`](../packages/core/src/keys.ts)
* An Ed25519 key pair is generated on Ana's device. Her identifier is
  `did:web4:` + the first 128 bits of `sha256(publicKey)`.
* The private key never leaves the device (`.poh/identity.pem`, mode `0600`).

An identity alone proves nothing — bots can generate millions. That's what the next stages are for.

## Stage 1 — Liveness Ceremony

* Code: [`packages/passport/src/liveness.ts`](../packages/passport/src/liveness.ts)
* The issuer sends a random challenge (`trace-shape`, `rhythm-tap` or `read-phrase`) with a 20-second deadline.
* Ana's device measures **motor signals**: inter-event intervals and tracing error.
* `motorScore()` checks that timings sit in the human band — not perfectly regular (scripts),
  not impossibly fast, with natural micro-corrections.
* Only a **salted commitment** to the transcript is kept. No face, no voice, no fingerprint is stored.

## Stage 2 — Vouching

* Code: [`packages/passport/src/vouch-graph.ts`](../packages/passport/src/vouch-graph.ts)
* Three existing humans who know Ana vouch for her (`met-in-person`, `colleague`, …).
* Anti-Sybil rules:
  1. each human can vouch at most **5 times per 30 days**;
  2. vouchers who all joined within the same 7-day window count **as one** (collusion rings);
  3. if Ana turns out to be a bot farm, **her vouchers lose reputation** (skin in the game).

## Stage 3 — Human Passport

* Code: [`packages/passport/src/issuer.ts`](../packages/passport/src/issuer.ts)
* The issuer signs a `Web4HumanPassport` credential: tier (`seedling` → `verified` → `anchored`),
  vouch count, liveness commitment, Merkle root of the vouch set, 180-day expiry.
* Revocation is public and slashes vouchers.

## Stage 4 — Entering the network

* Code: [`packages/gateway/src/agent-shield.ts`](../packages/gateway/src/agent-shield.ts), [`session.ts`](../packages/gateway/src/session.ts)
* Every request first meets the **Agent Shield**: 27 known AI user-agents, headless/automation
  fingerprints and self-declared agents get `403 E_AGENT_BLOCKED`.
* Ana presents her passport to `POST /v1/session` and receives a **Human Session** token.
  It contains a **scoped nullifier** — a pseudonym unique to *this* gateway — never her DID.
  Two Web4 sites cannot link her accounts.
* **HumanPace**: 30-request burst, refilling at 1/s. People never notice; scrapers hit the wall.

## Stage 5 — Writing with Proof-of-Process

<p align="center"><img src="../assets/diagrams/proof-of-process.svg" width="100%" alt="Proof of process"></p>

* Code: [`packages/provenance/src/features.ts`](../packages/provenance/src/features.ts), [`score.ts`](../packages/provenance/src/score.ts), [`manifest.ts`](../packages/provenance/src/manifest.ts)
* The Web4 editor records **event kinds and timings only** (`insert`, `delete`, `paste`, pauses) — never which keys.
* Five transparent signals produce a **HumanScore** (0–1), each with a human-readable reason:

| Signal | Weight | Human | Pasted chatbot answer |
|---|---|---|---|
| paste ratio | 0.30 | ~0% | 100% |
| revision ratio | 0.20 | 5–15% | 0% |
| keystroke rhythm (CV) | 0.20 | 0.35–2.5 | 0 |
| thinking pauses | 0.15 | yes | none |
| typing speed | 0.15 | < 450 cpm | ∞ |

* `seal()` signs a **Process Manifest**: content hash ⟷ Merkle root of the edit log ⟷ author.
  Change one character after sealing and verification fails.

## Stage 6 — The Sieve

<p align="center"><img src="../assets/diagrams/sieve.svg" width="100%" alt="The Sieve"></p>

* Code: [`packages/sieve/src/policy.ts`](../packages/sieve/src/policy.ts)
* Hard checks **reject** immediately: no passport, broken signature, tampered content, AI
  self-disclosure ("as an AI language model…"), a photo whose capture chain contains `ai-edited`.
* Soft checks (stylometry: burstiness, boilerplate rate, transition-word openings, lexical
  diversity) can only **quarantine**.

## Stage 7 — Human Jury

* Code: [`packages/sieve/src/jury.ts`](../packages/sieve/src/jury.ts)
* Quarantined items go to 7 randomly drawn Verified humans — never the author's vouchers.
* Rejection needs a **2/3 supermajority**; ties admit. A machine never convicts a human alone.

## Stage 8 — Index & search

* Code: [`packages/search/src/index-bm25.ts`](../packages/search/src/index-bm25.ts)
* Admitted documents enter **HumanSearch**: BM25 ranking × `(1 + 0.5 · trust)`.
* No ads, no engagement signals, no personalisation. Everyone gets the same answer.

## Stage 9 — The Vault

<p align="center"><img src="../assets/diagrams/vault-timeline.svg" width="100%" alt="Vault timeline"></p>

* Code: [`packages/vault/src/admission.ts`](../packages/vault/src/admission.ts), [`log.ts`](../packages/vault/src/log.ts)
* The pre-AI web is admitted only if **≥ 2 independent archives** observed the **same bytes**
  **before 2022-11-30**.
* Every admitted record is appended to a **transparency log**; Stewards sign checkpoints, and
  anyone can verify inclusion with a Merkle proof.
