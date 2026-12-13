# @web4/core

Foundations shared by every Web4 package.

| File | Purpose |
|---|---|
| `src/canonical.ts` | Canonical JSON — sorted keys, no whitespace; what every signature covers |
| `src/hash.ts` | `sha256`, `digest(value)`, content ids (`h1…`), nonces |
| `src/keys.ts` | Ed25519 key pairs, `did:web4:` identifiers, `signObject` / `verifyObject` |
| `src/merkle.ts` | RFC 6962 Merkle trees with inclusion proofs |
| `src/errors.ts` | `Web4Error` with stable error codes and HTTP status |
| `src/constants.ts` | protocol constants: synthetic-era epoch (2022-11-30), TTLs, thresholds |

```ts
import { generateKeyPair, signObject, verifyObject } from '@web4/core';
const me = generateKeyPair();               // me.did → did:web4:740ede28…
const s = signObject(me, { hello: 'human' });
verifyObject(s);                            // true
```
