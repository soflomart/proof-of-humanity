# @web4/sieve

The admission policy every write passes through.

| File | Purpose |
|---|---|
| `src/policy.ts` | `sieve(submission)` → admit / quarantine / reject with reasons and per-check status |
| `src/text-signals.ts` | stylometry: burstiness, boilerplate rate, transition openings, lexical diversity, AI self-disclosures |
| `src/jury.ts` | Human Jury panel draw (conflict-free) and 2/3 supermajority tally |

Stylometry is a **secondary** signal: it can quarantine, never reject on its own.
