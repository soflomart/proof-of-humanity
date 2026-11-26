# RFC-0003 · Agent Shield & Human Sessions

* **Status:** Accepted · **Created:** 2026-11-26 · **Implementation:** `packages/gateway`

1. Gateways MUST refuse requests whose User-Agent matches the published AI agent list (27 entries in v0.4).
2. Gateways SHOULD refuse common automation fingerprints and requests lacking `Accept-Language`.
3. Any request carrying `X-Web4-Agent` MUST be refused.
4. All content routes MUST require a Human Session: `base64url(json{sub,tier,exp}) "." HMAC-SHA256`.
5. Sessions MUST expire after ≤ 12 h and MUST carry a scoped nullifier as `sub`.
6. Gateways MUST apply a token bucket per `sub` with burst ≤ 30 and refill ≤ 1 req/s.
7. Every response MUST include `X-Robots-Tag: noai, noimageai, noindex`.
