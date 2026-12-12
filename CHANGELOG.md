# Changelog

All notable changes are documented here. Format: [Keep a Changelog](https://keepachangelog.com), versioning: [SemVer](https://semver.org).

## [0.4.0] — 2026-12-12
### Added
- Animated architecture, Sieve, Proof-of-Process and Vault diagrams.
- `poh shield` command; `/robots.txt` lists 27 AI user-agents.
- Human Lens browser extension prototype.
- Benchmarks (`npm run bench`).
### Changed
- HumanScore weights recalibrated: paste ratio 0.30, revisions 0.20, rhythm 0.20, pauses 0.15, speed 0.15.

## [0.3.0] — 2026-12-03
### Added
- `@web4/gateway`: Agent Shield, HumanPace limiter, HMAC Human Sessions, `/v1/publish`.
- `@web4/search`: BM25 HumanSearch with trust prior and era filters.
### Fixed
- Vault admission now requires two *distinct* sources before the epoch (single-source backdating).

## [0.2.0] — 2026-11-25
### Added
- `@web4/sieve` with Human Jury (2/3 supermajority).
- `@web4/vault` with transparency log and signed checkpoints.
- Capture-chain verification (C2PA-style) for photos.

## [0.1.0] — 2026-11-18
### Added
- `@web4/core`, `@web4/passport`, `@web4/provenance` — first working Proof-of-Process.
