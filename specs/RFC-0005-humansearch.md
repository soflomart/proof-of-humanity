# RFC-0005 · HumanSearch

* **Status:** Draft · **Created:** 2026-11-30 · **Implementation:** `packages/search`

* Ranking: Okapi BM25 (k1 = 1.2, b = 0.75), title counted twice, multiplied by `1 + λ·trust` (λ = 0.5).
* `trust` = 1 for Vault records; HumanScore for verified posts.
* Results MUST NOT depend on the identity, history or location of the searcher.
* No paid placement. No engagement feedback loop.
* Filters: `era`, `before`.
