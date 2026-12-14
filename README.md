<div align="center">

<img src="assets/brand/header-animated.svg" alt="Web4 — Proof of Humanity" width="100%">

<br>

[![CI](https://img.shields.io/github/actions/workflow/status/soflomart/proof-of-humanity/ci.yml?branch=main&style=for-the-badge&label=CI&labelColor=000&color=fff&logo=githubactions&logoColor=fff)](https://github.com/soflomart/proof-of-humanity/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-Apache_2.0-fff?style=for-the-badge&labelColor=000)](LICENSE)
[![Node](https://img.shields.io/badge/node-%E2%89%A522.18-fff?style=for-the-badge&labelColor=000&logo=nodedotjs&logoColor=fff)](https://nodejs.org)
[![TypeScript](https://img.shields.io/badge/typescript-strict-fff?style=for-the-badge&labelColor=000&logo=typescript&logoColor=fff)](tsconfig.json)
[![Tests](https://img.shields.io/badge/tests-40_passing-fff?style=for-the-badge&labelColor=000&logo=checkmarx&logoColor=fff)](packages)
[![Deps](https://img.shields.io/badge/runtime_deps-0-fff?style=for-the-badge&labelColor=000)](scripts/lint.ts)

[![Protocol](https://img.shields.io/badge/protocol-web4%2F0.4-000?style=flat-square&labelColor=fff)](specs)
[![AI agents](https://img.shields.io/badge/AI_agents-403-000?style=flat-square&labelColor=fff)](packages/gateway/src/agent-shield.ts)
[![Synthetic content](https://img.shields.io/badge/synthetic_content-0-000?style=flat-square&labelColor=fff)](packages/sieve)
[![Biometrics stored](https://img.shields.io/badge/biometrics_stored-none-000?style=flat-square&labelColor=fff)](docs/privacy.md)
[![PRs](https://img.shields.io/badge/PRs-human--written_only-000?style=flat-square&labelColor=fff)](CONTRIBUTING.md)

**[🌐 Live: web4-humanity.pages.dev](https://web4-humanity.pages.dev)** · **[Manifesto](MANIFESTO.md)** · **[Walkthrough](docs/walkthrough.md)** · **[Architecture](docs/architecture.md)** · **[RFCs](specs)** · **[API](docs/api.md)** · **[Threat model](docs/threat-model.md)** · **[Roadmap](ROADMAP.md)**

</div>

---

<div align="center">

<a href="https://d2ol7oe51mr4n9.cloudfront.net/user_33EcPStU2KfaxLx3yJsepSmJQhj/86be3511-908d-48d5-9793-1ac34240df36.mp4"><img src="https://d2ol7oe51mr4n9.cloudfront.net/user_33EcPStU2KfaxLx3yJsepSmJQhj/91db4ecd-cc35-4d7c-a729-d019c9696130.gif" alt="Web4 hero animation" width="100%"></a>

<sub>▶ click for the full trailer (MP4)</sub>

</div>

> [!IMPORTANT]
> **The darknet hides from the law. Web4 hides from machines.**
> A layer of the internet where every reader is a verified person, every page was made by one,
> and the web as it existed *before* generative AI is sealed and searchable.

## Why

Since late 2022 the cost of producing text, images and video has fallen to zero. Search results,
feeds, marketplaces and archives are filling with machine output — *slop* — faster than anyone can
label it. Detectors lose the arms race. Watermarks are opt-in for the honest.

**Web4 flips the problem.** Instead of hunting synthetic content everywhere, it builds one place
where it **cannot enter in the first place**:

| | Web1 | Web2 | Web3 | **Web4** |
|---|:-:|:-:|:-:|:-:|
| verb | read | read · write | read · write · own | **read · write · _prove you're human_** |
| who can read | anyone | anyone + bots | anyone + bots | **verified humans only** |
| AI agents & crawlers | — | welcome | welcome | **refused at the edge** |
| content admission | none | moderation | none | **Proof-of-Process + capture chains** |
| ranking | links | engagement | tokens | **relevance × provenance, no ads** |

## The four pillars

<table>
<tr>
<td width="50%" valign="top">
<img src="https://d8j0ntlcm91z4.cloudfront.net/user_33EcPStU2KfaxLx3yJsepSmJQhj/hf_20261214_172539_7e3d6871-93db-4661-8464-e11f98ad5998.png" alt="Human gate">

### 🜂 Human Passport
Liveness ceremony (motor signals, **no biometrics**) + 3 vouches from existing humans. Sybil
rings are discounted, vouchers are slashed for fraud. Every site sees a different, unlinkable pseudonym.
<br><sub>→ [`packages/passport`](packages/passport) · [RFC-0001](specs/RFC-0001-human-passport.md)</sub>
</td>
<td width="50%" valign="top">
<img src="https://d8j0ntlcm91z4.cloudfront.net/user_33EcPStU2KfaxLx3yJsepSmJQhj/hf_20261214_172538_ff698686-bbfe-4866-bc9e-8853c36f1b2f.png" alt="Proof of process">

### ✍ Proof-of-Process
Don't guess whether a text *looks* human — prove *how it was made*. Keystroke **timings only**
(never keys) become a transparent HumanScore, sealed and signed with the content hash.
<br><sub>→ [`packages/provenance`](packages/provenance) · [RFC-0002](specs/RFC-0002-proof-of-process.md)</sub>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<img src="https://d8j0ntlcm91z4.cloudfront.net/user_33EcPStU2KfaxLx3yJsepSmJQhj/hf_20261214_172537_17ef27fc-caf7-43b9-bf92-8c2155569cba.png" alt="The Sieve">

### ⏚ The Sieve
Every write passes passport → signature → process → capture chain → stylometry. Hard failures
reject; ambiguous items go to a **jury of humans** (2/3 vote). Machines flag, people decide.
<br><sub>→ [`packages/sieve`](packages/sieve) · [RFC-0006](specs/RFC-0006-human-jury.md)</sub>
</td>
<td width="50%" valign="top">
<img src="https://d8j0ntlcm91z4.cloudfront.net/user_33EcPStU2KfaxLx3yJsepSmJQhj/hf_20261214_172539_dbaf5346-9d30-4134-b2bf-9e4e50b81684.png" alt="The Vault">

### 🗄 The Vault
The human web **before 2022-11-30**, admitted only when ≥ 2 independent archives saw the same
bytes before the epoch. Append-only Merkle log, Steward-signed checkpoints, searchable.
<br><sub>→ [`packages/vault`](packages/vault) · [RFC-0004](specs/RFC-0004-the-vault.md)</sub>
</td>
</tr>
</table>

## How it works

<img src="assets/diagrams/architecture.svg" alt="Architecture" width="100%">

```mermaid
flowchart LR
    A([Human]) -->|liveness + 3 vouches| P[Human Passport]
    B([AI agent / crawler]) -. 403 .-x S
    P --> S{{Agent Shield}}
    S -->|Human Session| G[Gateway]
    G -->|read| H[HumanSearch]
    H --- V[(The Vault<br/>pre-2022)]
    H --- W[(Human Web<br/>verified posts)]
    A -->|write + Proof-of-Process| G
    G --> SV{Sieve}
    SV -->|admit| W
    SV -->|quarantine| J[Human Jury]
    J -->|2/3| W
    SV -->|reject| X[✕ with reasons]
```

<details>
<summary><b>Stage-by-stage, with the code that runs at each step</b></summary>

| # | Stage | What happens | Code |
|---|---|---|---|
| 0 | Identity | Ed25519 key on the device → `did:web4:…` | [`core/keys.ts`](packages/core/src/keys.ts) |
| 1 | Liveness | 20-s randomised motor task, only a salted commitment is kept | [`passport/liveness.ts`](packages/passport/src/liveness.ts) |
| 2 | Vouching | 3 humans vouch; budget 5/30 d; collusion clusters count once | [`passport/vouch-graph.ts`](packages/passport/src/vouch-graph.ts) |
| 3 | Passport | signed credential, tier, 180-day expiry, public revocation | [`passport/issuer.ts`](packages/passport/src/issuer.ts) |
| 4 | Entry | Agent Shield → Human Session (scoped nullifier) → HumanPace | [`gateway/agent-shield.ts`](packages/gateway/src/agent-shield.ts) |
| 5 | Writing | events → features → HumanScore → sealed manifest | [`provenance/manifest.ts`](packages/provenance/src/manifest.ts) |
| 6 | Sieve | hard checks reject, soft checks quarantine | [`sieve/policy.ts`](packages/sieve/src/policy.ts) |
| 7 | Jury | 7 random humans, no conflicts, 2/3 to reject | [`sieve/jury.ts`](packages/sieve/src/jury.ts) |
| 8 | Search | BM25 × (1 + 0.5·trust), identical for everyone | [`search/index-bm25.ts`](packages/search/src/index-bm25.ts) |
| 9 | Vault | multi-witness admission, transparency log | [`vault/admission.ts`](packages/vault/src/admission.ts) |

Full narrative: **[docs/walkthrough.md](docs/walkthrough.md)**

</details>

## Proof, not detection

<img src="assets/diagrams/proof-of-process.svg" alt="Proof of process" width="100%">

The same 1,500 characters, written three ways. A person drafting produces bursts, typos, deletions
and thinking pauses. A pasted chatbot answer is a single event. A bot "typing" generated text has a
metronome rhythm. Each penalty comes with a reason the author can read.

<div align="center">
<img src="assets/demo/proof-of-process-live.gif" alt="Live Proof-of-Process demo" width="760">
<br><sub>Real recording of <a href="apps/web/writer.html"><code>apps/web/writer.html</code></a>: typing scores <b>HUMAN 0.75</b> → pasting one chatbot paragraph drops it to <b>SYNTHETIC 0.44</b>.</sub>
</div>

## The Sieve

<img src="assets/diagrams/sieve.svg" alt="The Sieve" width="100%">

## The Vault

<img src="assets/diagrams/vault-timeline.svg" alt="Vault timeline" width="100%">

## Quick start

```bash
git clone https://github.com/soflomart/proof-of-humanity.git && cd proof-of-humanity
npm install            # dev tooling only — zero runtime dependencies
npm test               # 40 tests, ~1 s
npm run demo           # end-to-end: bots refused, slop rejected, a human admitted
npm run gateway        # http://localhost:4040
```

<img src="assets/demo/cli-proof.svg" alt="poh CLI — proof of process" width="100%">
<img src="assets/demo/cli-search.svg" alt="poh CLI — search and shield" width="100%">

<details>
<summary><b>Output of <code>npm run demo</code></b></summary>

```text
── 1. An AI crawler knocks on the door ────────────────────────────
   403 {"error":"E_AGENT_BLOCKED","message":"AI agent \"gptbot\" is not permitted on Web4"}
── 2. A python scraper tries ──────────────────────────────────────
   403 automation client "python-requests" detected
── 3. Ana completes a liveness ceremony and gets 3 vouches ────────
   liveness passed · tier verified · did:web4:924cf6a6e34fee71ba72bf2632f2a14b
── 4. Ana opens a Human Session ───────────────────────────────────
   201 session eyJzdWIiOiJlYWIxNjkxOTYzZTg0MGY0…
── 5. Ana searches the pre-AI Vault ───────────────────────────────
   2004-06-11  My sourdough starter diary (day 1 - 41)
── 6. Someone pastes a chatbot essay ──────────────────────────────
   422 REJECT — process looks synthetic
── 7. Ana writes a post herself ───────────────────────────────────
   200 ADMIT — process score 0.987
── 8. Transparency log checkpoint ─────────────────────────────────
   size 6 · root cdae267bfd0b1666c3a8db42… · signed by did:web4:18307484cf5897ca646f1f5142bf863e
   ✓ demo complete — humans in, machines out.
```
</details>

### Use it as a library

```ts
import { generateKeyPair } from '@web4/core';
import { seal, verifyManifest } from '@web4/provenance';
import { sieve } from '@web4/sieve';

const me = generateKeyPair();
const manifest = seal(me, passportDigest, text, editEvents);   // signed, scored
verifyManifest(manifest, text).ok;                              // true — until one byte changes
sieve({ kind: 'text', body: text, manifest, authorVerified: true }).decision; // 'admit'
```

### Run a gateway

```bash
docker compose -f docker/docker-compose.yml up -d
curl -s localhost:4040/.well-known/web4 | jq .policy
# { "humansOnly": true, "aiAgents": "denied", "syntheticMedia": "denied" }
```

## Benchmarks

Measured with `npm run bench` on Node 22, single core. A full Sieve pass (verify + score + stylometry) costs **≈ 0.33 ms**.

| Operation | ops/s | µs/op |
|---|--:|--:|
| Ed25519 sign (canonical JSON) | 25,524 | 39.2 |
| Ed25519 verify | 7,809 | 128.0 |
| Proof-of-Process score (2k chars) | 12,227 | 81.8 |
| Stylometry (2.2k chars) | 8,398 | 119.1 |
| Agent Shield inspect | 2,604,732 | 0.4 |
| HumanSearch query (2k docs) | 938 | 1,066.6 |
| Merkle root (1,024 leaves) | 757 | 1,320.3 |

## Repository map

```text
proof-of-humanity/
├── packages/
│   ├── core/          canonical JSON · Ed25519 did:web4 · RFC 6962 Merkle · errors · constants
│   ├── passport/      liveness ceremony · vouch graph · scoped nullifiers · issuer
│   ├── provenance/    Proof-of-Process features & score · sealed manifests · capture chains
│   ├── sieve/         admission policy · stylometry · Human Jury
│   ├── vault/         pre-2022 archive · multi-witness admission · transparency log
│   ├── search/        HumanSearch (BM25 × trust)
│   ├── gateway/       Agent Shield · Human Sessions · REST API
│   └── cli/           `poh` command line
├── apps/site/         the Web4 front door: human gate, HumanSearch, reader with proofs, write (Cloudflare Pages)
├── apps/web/          landing page + live Proof-of-Process writer
├── extensions/        Human Lens browser extension (MV3)
├── specs/             RFC-0001 … RFC-0006
├── docs/              architecture · walkthrough · threat model · privacy · API · FAQ · glossary
├── examples/          real sealed manifest, human vs pasted edit logs, slop sample
├── benchmarks/        micro-benchmarks
├── scripts/           demo · lint (layering & zero deps) · animated asset builder
├── docker/            Dockerfile + compose for a gateway node
└── assets/            logo, animated SVG diagrams, terminal recordings
```

Every package has its own README describing each file.

## Built on open standards

<p>
<img src="https://img.shields.io/badge/Node.js-000?style=for-the-badge&logo=nodedotjs&logoColor=fff" alt="Node.js">
<img src="https://img.shields.io/badge/TypeScript-000?style=for-the-badge&logo=typescript&logoColor=fff" alt="TypeScript">
<img src="https://img.shields.io/badge/Ed25519-000?style=for-the-badge&logo=letsencrypt&logoColor=fff" alt="Ed25519">
<img src="https://img.shields.io/badge/RFC_6962_Merkle_logs-000?style=for-the-badge&logo=keybase&logoColor=fff" alt="RFC 6962">
<img src="https://img.shields.io/badge/C2PA--style_provenance-000?style=for-the-badge&logo=adobe&logoColor=fff" alt="C2PA">
<img src="https://img.shields.io/badge/W3C_DID-000?style=for-the-badge&logo=w3c&logoColor=fff" alt="W3C DID">
<img src="https://img.shields.io/badge/WARC_archives-000?style=for-the-badge&logo=internetarchive&logoColor=fff" alt="WARC">
<img src="https://img.shields.io/badge/Docker-000?style=for-the-badge&logo=docker&logoColor=fff" alt="Docker">
<img src="https://img.shields.io/badge/GitHub_Actions-000?style=for-the-badge&logo=githubactions&logoColor=fff" alt="GitHub Actions">
<img src="https://img.shields.io/badge/CodeQL-000?style=for-the-badge&logo=github&logoColor=fff" alt="CodeQL">
</p>

<sub>Standards and tools Web4 uses or is modelled on. Listing them implies no endorsement by their authors.</sub>

## Roadmap

```text
2026 Q4  ███████████████████░  v0.4  reference implementation   ← you are here
2027 Q1  ████░░░░░░░░░░░░░░░░  v0.5  ZK passport proofs · WARC ingestion at scale
2027 Q2  ░░░░░░░░░░░░░░░░░░░░  v0.6  federated Stewards testnet · Human Lens 1.0
2027 Q3  ░░░░░░░░░░░░░░░░░░░░  v1.0  public network
```

See [ROADMAP.md](ROADMAP.md) and [CHANGELOG.md](CHANGELOG.md).

## Contributing

Pull requests are welcome — **written by humans**. Read [CONTRIBUTING.md](CONTRIBUTING.md),
the [Code of Conduct](CODE_OF_CONDUCT.md), and report vulnerabilities via [SECURITY.md](SECURITY.md).
False positives (a human flagged as synthetic) are the most valuable bug reports we get.

## License

[Apache-2.0](LICENSE) © 2026 The Web4 Proof of Humanity Authors

<div align="center">
<br>
<img src="assets/brand/web4-logo-white.svg" width="160" alt="Web4">
<br>
<sub>This README's code, docs and diagrams were authored for this repo. The illustrations and hero video are
<a href="assets/README.md">labelled promotional renders</a> — disclosed, exactly as Web4 would require.</sub>
</div>
