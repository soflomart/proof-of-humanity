# RFC-0002 · Proof-of-Process

* **Status:** Accepted · **Created:** 2026-11-17 · **Implementation:** `packages/provenance`

## 1. Principle
Detecting generated text from its output is an arms race. Web4 instead asks authors to keep
evidence of the **process** that produced it.

## 2. Events
```ts
type EditEvent = { t: number; kind: 'insert'|'delete'|'paste'|'cursor'|'pause'; n: number };
```
Clients MUST NOT record key identities. Only kinds, counts and millisecond timings.

## 3. Features
| Feature | Definition |
|---|---|
| pasteRatio | pasted / max(1, typed + pasted − deleted) |
| revisionRatio | deleted / typed |
| rhythmCv | σ/μ of inter-keystroke intervals < 2 s |
| thinkingPauseRatio | share of intervals ≥ 2 s |
| cpm | typed chars per active minute |

## 4. Score
`score = 0.30·(1 − min(1, paste/0.3)) + 0.20·min(1, rev/0.08) + 0.20·rhythm + 0.15·min(1, pauses/0.02) + 0.15·[cpm < 450]`

Verdicts: `≥ 0.72` human · `≥ 0.45` uncertain · else synthetic. Every penalty MUST emit a
human-readable reason.

### 4.3 Consistency
`eventCount` MUST be ≥ `typedChars/8` for texts longer than 200 characters (replay-attack hardening).

## 5. Manifest
`seal()` signs `{contentHash, eventRoot, author, passportDigest, humanScore, sealedAt}`.
Verifiers MUST recompute `contentHash`; if events are disclosed they MUST recompute `eventRoot` and the score.

## 6. Calibration (v0.5)
Weights will be fitted on the Human Writing Corpus (volunteer sessions, opt-in) with a target
false-positive rate ≤ 1% on human sessions.

## 7. Open problems
Synthetic motor-noise generators; accessibility (voice dictation, switch access) — dictation
sessions use a separate event profile (`kind: 'dictate'`, planned).
