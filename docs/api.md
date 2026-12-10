# Gateway REST API

Base URL: `https://<gateway>/` · Content type: `application/json` · Protocol header: `X-Web4-Protocol: web4/0.4`

Every response carries `X-Robots-Tag: noai, noimageai, noindex`.

## Public

### `GET /.well-known/web4`
Gateway metadata.
```json
{ "protocol": "web4/0.4", "issuer": "did:web4:…", "steward": "did:web4:…",
  "vault": { "records": 6, "root": "9c1f…" },
  "policy": { "humansOnly": true, "aiAgents": "denied", "syntheticMedia": "denied" } }
```

### `GET /robots.txt`
Disallows 27 known AI crawlers and all of `/v1/`.

## Session

### `POST /v1/session`
Body: `{ "passport": <Signed<PassportClaims>> }` → `201 { "session": "<token>", "tier": "verified" }`

Use the token as `Authorization: Human <token>` on every other call.

## Authenticated

| Method | Path | Description |
|---|---|---|
| `GET` | `/v1/search?q=…&era=pre-synthetic\|human-verified` | HumanSearch, max 10 hits |
| `GET` | `/v1/vault/:id` | full Vault record incl. witnesses |
| `GET` | `/v1/log/checkpoint` | Steward-signed transparency log checkpoint |
| `POST` | `/v1/publish` | `{ kind, body, manifest, events?, provenance? }` → Sieve verdict |

## Errors

| Status | `error` | Meaning |
|---|---|---|
| 401 | `E_NOT_HUMAN` | no / invalid Human Session or passport |
| 401 | `E_BAD_SIGNATURE` / `E_EXPIRED` | session tampered / expired |
| 403 | `E_AGENT_BLOCKED` | Agent Shield refused the client |
| 422 | `E_POLICY` | Sieve rejected the submission (reasons included) |
| 429 | `E_RATE_LIMITED` | faster than human pace |
