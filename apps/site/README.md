# apps/site — the Web4 front door

A single static page, no build step, no dependencies. What a visitor experiences:

1. **Gate** — tap a square 8 times. Rhythm variance and tap jitter decide whether you're a person
   (port of `packages/passport/src/liveness.ts`). Automated browsers (`navigator.webdriver`) get a 403.
2. **Search** — BM25 × provenance over the sample Vault (port of `packages/search`), with era filters.
3. **Read** — every result opens with its archival proof: content hash, two pre-2022 witnesses, and a
   Merkle inclusion proof **verified in your browser** with WebCrypto.
4. **Write** — Proof-of-Process scoring as you type (port of `packages/provenance`) and the Sieve
   decision on publish: admit, send to jury, or reject with reasons. Admitted posts become searchable.
5. **Vault** — the archive as a timeline that ends at 2022-11-30, with the live transparency-log root.

Live at **https://web4-humanity.pages.dev** — deployed on Cloudflare Pages (auto-deploys from `main`) with `_headers` (noai) and `robots.txt` (27 AI crawlers disallowed).
The archive pages are sample content written for the demo.

```bash
npx wrangler pages deploy apps/site --project-name web4
```
