# Vault ingestion

The Vault preserves the human web as it existed **before 2022-11-30**.

## Admission rule

```
admit(record) ⇔
     ∀ witness w: w.contentHash = sha256(record.body)
  ∧  |distinct sources| ≥ 2
  ∧  |distinct sources with observedAt < 2022-11-30| ≥ 2
```

Two independent archives must have seen the **same bytes** before the epoch. A single archive
can't backdate a page into the Vault on its own.

## Pipeline (v0.5)

1. **Harvest** — read WARC files from participating archives.
2. **Normalise** — strip boilerplate (nav, ads), canonicalise whitespace; keep the original WARC record pointer.
3. **Cross-witness** — look up the URL in a second archive's CDX index; compare digests.
4. **Admit** — `Vault.put()`; append id to the transparency log.
5. **Checkpoint** — each Steward signs `{ size, root, timestamp }` every 10 minutes.

## Storage format

One JSON object per line (`.ndjson`). Mirroring the Vault is `rsync`; verifying it is `sha256sum`.
