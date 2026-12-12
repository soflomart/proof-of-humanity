# Roadmap

```
2026 Q4  ███████████████████░  v0.4  reference implementation (this repo)
2027 Q1  ████░░░░░░░░░░░░░░░░  v0.5  ZK passport proofs · WARC ingestion at scale
2027 Q2  ░░░░░░░░░░░░░░░░░░░░  v0.6  federated Stewards testnet · Human Lens 1.0
2027 Q3  ░░░░░░░░░░░░░░░░░░░░  v1.0  public network
```

## v0.4 — Reference implementation ✅
- [x] `@web4/core` canonical JSON, Ed25519 identities, Merkle trees
- [x] `@web4/passport` liveness ceremony, vouch graph with collusion discount, scoped nullifiers
- [x] `@web4/provenance` Proof-of-Process scoring, sealed manifests, capture chains
- [x] `@web4/sieve` policy engine, stylometric signals, Human Jury
- [x] `@web4/vault` multi-witness admission, transparency log, NDJSON store
- [x] `@web4/search` BM25 × trust HumanSearch
- [x] `@web4/gateway` Agent Shield, Human Sessions, REST API
- [x] `poh` CLI

## v0.5 — Privacy & scale
- [ ] Groth16 / PLONK circuit for passport membership + nullifier (replace reference hashing)
- [ ] WARC ingestion pipeline with Internet Archive + Common Crawl CDX cross-checks
- [ ] Persistent inverted index (LMDB) — target 100M documents per node
- [ ] Published calibration of HumanScore on the Human Writing Corpus (RFC-0002 §6)

## v0.6 — Federation
- [ ] Steward-to-Steward checkpoint gossip, equivocation proofs
- [ ] Device Trust List v1 with three camera manufacturers
- [ ] Human Lens browser extension in Chrome Web Store & AMO
- [ ] Jury client with anonymous ballots

## Ideas parking lot
- Human-only email relay (SMTP gateway that requires a Process Manifest)
- "Slow social": a feed that publishes once a day
- Offline vouch ceremonies via NFC
