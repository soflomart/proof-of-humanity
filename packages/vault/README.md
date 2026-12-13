# @web4/vault

The human web before 2022-11-30, sealed. Implements [RFC-0004](../../specs/RFC-0004-the-vault.md).

| File | Purpose |
|---|---|
| `src/record.ts` | `VaultRecord`, witnesses, content ids |
| `src/admission.ts` | multi-witness, pre-epoch admission rule |
| `src/log.ts` | append-only transparency log, signed checkpoints, inclusion proofs |
| `src/store.ts` | content-addressed NDJSON store |
| `src/seed.ts` | small illustrative seed corpus |
