# RFC-0004 · The Vault

* **Status:** Accepted · **Created:** 2026-11-21 · **Implementation:** `packages/vault`

## Record
`{ id: "h1"+sha256(body), url, title, lang, body, firstSeen, witnesses[], era, tags[] }`

## Admission
A record MUST be refused unless every witness hash equals `sha256(body)` and at least two distinct
sources observed it before `2022-11-30T00:00:00Z`.

## Transparency log
RFC 6962 Merkle tree (leaf prefix 0x00, node prefix 0x01). Stewards sign
`{log, size, root, timestamp}`. Two valid checkpoints with equal size and different roots are proof
of equivocation and MUST trigger Steward suspension.
