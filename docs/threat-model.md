# Threat model

We assume a well-funded adversary who wants to (a) get synthetic content into Web4, (b) let AI
agents read Web4, or (c) de-anonymise humans. Below is what we defend against, how, and what we
honestly can't do yet.

| # | Attack | Mitigation | Residual risk |
|---|---|---|---|
| T1 | **Sybil farm** — thousands of fake identities | liveness + 3 vouches; vouch budget 5/30d; cluster discount; voucher slashing | Real humans renting out their passports ("passport mules"). Mitigated by revocation + slashing, not eliminated. |
| T2 | **Human-in-the-loop transcription** — a person retypes a generated text | rhythm/revision/pause signals catch naive retyping; stylometry quarantines | A patient person paraphrasing by hand produces genuinely human process. We accept this: it costs human time, which is the point. |
| T3 | **Replayed keystroke traces** — record a real human session, attach it to generated text | manifest binds `contentHash` and `eventRoot`; event count must be consistent with text length (RFC-0002 §4.3) | Synthetic trace generators that model human motor noise. Active research area; see RFC-0002 §7. |
| T4 | **Agent with a stolen session** | sessions are short-lived (12 h), scoped, rate-limited by HumanPace; anomalous read patterns trigger re-liveness | A human manually copying content out to an LLM. Out of scope: we protect the network, not the human's clipboard. |
| T5 | **Generative photo with forged capture chain** | device keys chain to manufacturer roots on the Trust List; any `generated`/`ai-edited` action rejects | Compromised device secure elements. Trust List revocation handles known-bad models. |
| T6 | **Vault backdating** | ≥ 2 independent witnesses must predate 2022-11-30 with identical hashes | Collusion between two archives. Stewards cross-audit witness sources. |
| T7 | **Log equivocation** — a Steward shows different histories to different users | signed checkpoints + gossip; two conflicting signed checkpoints are cryptographic proof of misbehaviour | Requires gossip coverage (v0.6). |
| T8 | **De-anonymisation** | scoped nullifiers; no biometrics stored; liveness commitment is salted | Traffic analysis at the network layer — use Tor/VPN if your threat model needs it. |
| T9 | **False positives** — a human with an unusual style is rejected | stylometry can only quarantine; jury has the final word; reasons are always shown | Jury bias. Juror weights decay for jurors who vote against consensus. |

## Explicit non-goals

* Detecting AI content **outside** Web4.
* Preventing humans from *using* AI tools privately.
* Proving that what a human wrote is *true*. Web4 proves origin, not correctness.
