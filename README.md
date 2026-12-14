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

**[🌐 Live beta](#-live-beta--try-web4-today)** · **[web4-humanity.pages.dev](https://web4-humanity.pages.dev)** · **[Manifesto](MANIFESTO.md)** · **[Walkthrough](docs/walkthrough.md)** · **[Architecture](docs/architecture.md)** · **[RFCs](specs)** · **[API](docs/api.md)** · **[Threat model](docs/threat-model.md)** · **[Roadmap](ROADMAP.md)**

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

## 🌐 Live beta — try Web4 today

<div align="center">

[![Open the live beta](https://img.shields.io/badge/OPEN_THE_LIVE_BETA-web4--humanity.pages.dev-000?style=for-the-badge&labelColor=fff)](https://web4-humanity.pages.dev)
[![Status](https://img.shields.io/badge/status-public_test_version-fff?style=for-the-badge&labelColor=000)](https://web4-humanity.pages.dev)
[![Hosting](https://img.shields.io/badge/Cloudflare_Pages-edge-fff?style=for-the-badge&labelColor=000&logo=cloudflare&logoColor=fff)](apps/site)

<a href="https://web4-humanity.pages.dev"><img src="https://d2ol7oe51mr4n9.cloudfront.net/user_33EcPStU2KfaxLx3yJsepSmJQhj/0d3fa984-1b7c-4ab6-93b7-7307d82b0829.gif" width="100%" alt="Web4 beta: search, prove you are a person, open a site exactly as it was"></a>

<sub>Real recording of the live site: search → prove you're a person → results → the site opens exactly as it was.</sub>

</div>

> [!NOTE]
> **This is a public test version.** It is the first working slice of the protocol described in this repository,
> running on real data, so you can see how Web4 feels before the full network exists.
> Expect rough edges, slow archive pages and the occasional missing result. Everything you see is live, nothing is mocked.

**[web4-humanity.pages.dev](https://web4-humanity.pages.dev)** is a search engine for **the internet as people left it on 29 November 2022**,
the day before ChatGPT launched and generated content became a commodity. Nothing newer than that date comes from the open web.
The only new content is what verified people write on Web4 itself.

### What you can do in two minutes

1. **Search anything.** The first search asks you to prove you're a person (8 taps, no account, no biometrics).
2. **Browse the whole web.** The **Web** tab searches the Internet Archive's index of every archived site; Wikipedia, Hacker News and Stack Exchange are extra tabs.
3. **Open a result.** It opens **as the original page**, full screen, from its last real capture before the cut-off: Space Jam in 1998, Wikipedia in its 2022 skin, GeoCities in 1999.
4. **Travel in time.** In **Old web**, type any address and drag the year slider anywhere from 1996 to 2022.
5. **Write.** Type a post yourself. The server re-checks *how* it was typed; pasted chatbot text is refused. Admitted posts appear in the **Human feed** and in everyone's search.
6. **Be a bot.** Visit the site as `GPTBot`, `ClaudeBot` or `python-requests`. You'll get a 403 before a single byte of content.

### Screenshots

<table>
<tr>
<td width="50%"><img src="https://d2ol7oe51mr4n9.cloudfront.net/user_33EcPStU2KfaxLx3yJsepSmJQhj/be3528e3-0ba6-4d10-9885-27fc6657a3af.png" alt="Home"><br><b>Home.</b> One search box. The counter shows how long the web has been frozen and how many machines are allowed in: zero.</td>
<td width="50%"><img src="https://d2ol7oe51mr4n9.cloudfront.net/user_33EcPStU2KfaxLx3yJsepSmJQhj/e7cfaa3d-4608-4ed0-981b-b4582a851ecf.png" alt="Verify"><br><b>Prove you're a person.</b> Tap a square 8 times. The server scores only the rhythm and hands out a random 12-hour pseudonym. No account, no face, no fingerprint.</td>
</tr>
<tr>
<td><img src="https://d2ol7oe51mr4n9.cloudfront.net/user_33EcPStU2KfaxLx3yJsepSmJQhj/704551cb-7e5a-44e1-a3c8-aa7bc653669d.png" alt="Results"><br><b>Results from the whole web.</b> Archived sites with the years they existed, mixed with Wikipedia, Hacker News and Stack Exchange. On the right, the Wikipedia article as it stood in November 2022.</td>
<td><img src="https://d2ol7oe51mr4n9.cloudfront.net/user_33EcPStU2KfaxLx3yJsepSmJQhj/134360cf-4cf0-4acc-9b53-f704c8743059.png" alt="Site as it was"><br><b>Sites open as they were.</b> spacejam.com from its December 1998 capture, full screen and interactive. The bar on top says exactly which copy you are looking at.</td>
</tr>
<tr>
<td><img src="https://d2ol7oe51mr4n9.cloudfront.net/user_33EcPStU2KfaxLx3yJsepSmJQhj/306980ab-7b58-4b91-bc0b-eef53a5540bf.png" alt="Wikipedia 2022"><br><b>Wikipedia, before the machines.</b> The real article page captured on 20 Nov 2022, in the skin Wikipedia used back then.</td>
<td><img src="https://d2ol7oe51mr4n9.cloudfront.net/user_33EcPStU2KfaxLx3yJsepSmJQhj/5d23c255-0bab-4d72-a31d-2941300ab972.png" alt="Old web"><br><b>Old web.</b> Any address plus a year slider. Here: GeoCities Area51, October 1999.</td>
</tr>
<tr>
<td><img src="https://d2ol7oe51mr4n9.cloudfront.net/user_33EcPStU2KfaxLx3yJsepSmJQhj/d68a9b61-3b1c-4883-aa37-5e44e6fab1e5.png" alt="Write"><br><b>Write with Proof-of-Process.</b> Live human score from typing rhythm, corrections and pauses. Only timings are recorded, never keys.</td>
<td><img src="https://d2ol7oe51mr4n9.cloudfront.net/user_33EcPStU2KfaxLx3yJsepSmJQhj/837d17d4-b389-48fa-b37a-2697a6766d2e.png" alt="403 for AI agents"><br><b>What an AI crawler sees.</b> <code>GPTBot</code> gets a 403 at the edge. So do other AI agents, headless browsers and scripts.</td>
</tr>
</table>

### How the beta works

```mermaid
flowchart LR
    U([Person]) -->|8 taps| S[/api/session<br/>rhythm scored on server/]
    B([AI agent / script]) -. 403 .-x E
    S -->|12h Human Session| E{Edge middleware<br/>Agent Shield}
    E --> Q[/api/search/]
    Q --> IA[(Internet Archive<br/>site index)]
    Q --> WP[(Wikipedia<br/>revisions ≤ 2022-11-29)]
    Q --> HN[(Hacker News<br/>items ≤ 2022-11-29)]
    U -. in browser .-> SE[(Stack Exchange<br/>todate = cut-off)]
    E --> O[/api/open/] --> WB[(Wayback capture<br/>≤ 2022-11-29)]
    E --> P[/api/posts/] --> KV[(Cloudflare KV)]
```

| Piece | What it does | Code |
|---|---|---|
| **Edge middleware** | Refuses 27 AI crawlers/agents and automation clients with 403, requires a Human Session for every API call, marks every response `noai` | [`functions/_middleware.js`](functions/_middleware.js) |
| **Human Session** | Scores the tap rhythm on the server, issues an HMAC-signed pseudonym for 12 h | [`functions/api/session.js`](functions/api/session.js) |
| **Search** | Fans out to the Internet Archive site index, Wikipedia and Hacker News; keeps only items created before the cut-off | [`functions/api/search.js`](functions/api/search.js) |
| **Original page** | Finds the last *substantial* capture before the cut-off (skipping parked pages and stubs) and opens it full screen | [`functions/api/open.js`](functions/api/open.js) |
| **Old web** | Same, for any address and any year from 1996 to 2022 | [`functions/api/wayback.js`](functions/api/wayback.js) |
| **Write** | Re-computes the Proof-of-Process score from the raw event log, admits / quarantines / rejects, stores admitted posts in KV | [`functions/api/posts.js`](functions/api/posts.js) |
| **Shared logic** | Plain Web-platform JavaScript, runs on Workers and Node 22 | [`server/lib.js`](server/lib.js) |
| **Front end** | One static HTML file, no build step, no frameworks | [`apps/site/index.html`](apps/site/index.html) |

### Beta vs. the full protocol

| | In the beta | Full protocol ([RFCs](specs)) |
|---|---|---|
| Proving personhood | 8-tap rhythm check | Liveness ceremony **+ 3 vouches** → Human Passport ([RFC-0001](specs/RFC-0001-human-passport.md)) |
| Pseudonyms | random per session | ZK scoped nullifiers, one person = one account per site |
| Pre-AI archive | live from Internet Archive, Wikipedia, HN, SE | Multi-witness **Vault** with a signed transparency log ([RFC-0004](specs/RFC-0004-the-vault.md)) |
| New writing | server-side Proof-of-Process + stylometry | + Human Jury for quarantined posts ([RFC-0006](specs/RFC-0006-human-jury.md)) |
| Agent blocking | User-Agent + automation fingerprints + session | + device attestation, HumanPace rate limits at scale |

### Known limitations

- Archive pages can take **3–10 seconds** to load; that's the Internet Archive serving a page from 1998.
- The Web tab searches **site names and descriptions**, not every page's full text. You find the site, then browse it like it's 2005.
- Links *inside* an opened archive page may lead to captures made after the cut-off. Web4 guarantees the date of the page you opened.
- Stack Exchange answers edited by people after 2022 are shown and labelled.
- The 8-tap check stops casual scripts, not a determined attacker. It's a stand-in for the full Human Passport.

Found a bug, a false positive, or a way past the shield? [Open an issue](https://github.com/soflomart/proof-of-humanity/issues/new/choose). Attacks on the beta are welcome; see [SECURITY.md](SECURITY.md).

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
