# @web4/gateway

The HTTP edge of a Web4 node. See [RFC-0003](../../specs/RFC-0003-agent-shield.md) and [docs/api.md](../../docs/api.md).

| File | Purpose |
|---|---|
| `src/agent-shield.ts` | 27 AI agents + automation fingerprints, `HumanPace` limiter, `robots.txt` |
| `src/session.ts` | HMAC Human Session tokens carrying a scoped nullifier |
| `src/app.ts` | routes: `/.well-known/web4`, `/v1/session`, `/v1/search`, `/v1/vault/:id`, `/v1/log/checkpoint`, `/v1/publish` |
| `src/bin.ts` | `npm run gateway` entry point |
