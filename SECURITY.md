# Security Policy

Web4 is a security protocol: **attacks on it are the most valuable contributions you can make.**

## Reporting

Please **do not** open a public issue for vulnerabilities. Use GitHub's
[private vulnerability reporting](https://github.com/soflomart/proof-of-humanity/security/advisories/new).
We acknowledge within 72 hours and aim to ship a fix within 30 days.

## In scope

| Area | Examples |
|---|---|
| Passport | Sybil attacks on the vouch graph, liveness bypass, nullifier linkage |
| Provenance | forging a Process Manifest, replaying human keystroke traces onto generated text |
| Sieve | slop that is admitted, human text that is rejected (false positives count!) |
| Gateway | agents that pass the shield with a valid session, session forgery |
| Vault | getting a post-2022 page admitted, rewriting the transparency log |

## Supported versions

| Version | Supported |
|---|---|
| 0.4.x | ✅ |
| < 0.4 | ❌ |

See [`docs/threat-model.md`](docs/threat-model.md) for known limitations we already acknowledge.
