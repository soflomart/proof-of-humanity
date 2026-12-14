# apps/site — the Web4 front door

**Live: https://web4-humanity.pages.dev** · Cloudflare Pages, auto-deploys from `main`.

The internet as people wrote it, frozen at **30 November 2022**.

| | What it does | Where it runs |
|---|---|---|
| **Gate** | 8 taps; rhythm variance + tap jitter scored on the server → Human Session (HMAC, 12 h). `navigator.webdriver` → 403. | `functions/api/session.js` |
| **Agent Shield** | 27 AI crawlers/agents + automation clients get **403 at the edge**; `/api/*` without a session → 401; every response `X-Robots-Tag: noai`. | `functions/_middleware.js` |
| **Search** | Real archives, all filtered to items created before the cut-off: English **Wikipedia** (search, then the last revision saved before 2022-11-30), **Hacker News** (stories + comments, `created_at < epoch`), **Stack Exchange** (5 sites, `todate=epoch`). Interleaved, no ads, same for everyone. | `functions/api/search.js` + browser (Stack Exchange) |
| **Reader** | Full Wikipedia article *as of its pre-cut-off revision*, full HN threads (every comment before the cut-off), SE questions + pre-cut-off answers, with a proof panel and a link to verify at the source. | `functions/api/read.js` |
| **Old web** | Any address → the last Internet Archive capture made before 2022-11-30, embedded. | `functions/api/wayback.js` |
| **Write** | Proof-of-Process recorded in the browser, **re-scored on the server**, admitted posts stored in Cloudflare KV and returned in everyone's search. | `functions/api/posts.js` |

Shared logic lives in [`server/lib.js`](../../server/lib.js) (Web-platform JS: runs on Workers and Node 22).

### Configuration

| Binding | Type | Purpose |
|---|---|---|
| `POSTS` | KV namespace | published posts; also stores a generated session-signing key if `SESSION_SECRET` is unset |
| `SESSION_SECRET` | secret (optional) | override the session-signing key |
| `SE_KEY` | variable (optional) | Stack Exchange API key for higher quotas |

When opened somewhere without the API (e.g. a static preview), the page falls back to a small labelled sample archive.
