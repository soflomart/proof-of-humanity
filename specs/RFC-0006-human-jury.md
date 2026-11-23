# RFC-0006 · Human Jury

* **Status:** Draft · **Created:** 2026-11-23 · **Implementation:** `packages/sieve/src/jury.ts`

* Panel: 7 Verified humans drawn uniformly at random (seeded by the case id), excluding the author
  and the author's vouchers.
* Each juror sees the content, the Sieve reasons and — if the author consents — the edit-log replay.
* Rejection requires ≥ 2/3 `synthetic` votes. Otherwise the item is admitted.
* Juror weight decays by 10% for each vote against the final majority; jurors below 0.3 are rested for 90 days.
