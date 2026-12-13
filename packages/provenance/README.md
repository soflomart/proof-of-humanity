# @web4/provenance

Proof of **human origin** for content. Implements [RFC-0002](../../specs/RFC-0002-proof-of-process.md).

| File | Purpose |
|---|---|
| `src/events.ts` | edit-event model (timings only, never keys) |
| `src/features.ts` | paste ratio, revision ratio, rhythm CV, pauses, CPM |
| `src/score.ts` | transparent HumanScore with human-readable reasons |
| `src/manifest.ts` | `seal()` / `verifyManifest()` — signed Process Manifests |
| `src/capture.ts` | C2PA-style capture chains for photos/video; rejects `generated` / `ai-edited` |
| `src/simulate.ts` | deterministic human / paste / typing-bot simulators for tests and demos |
