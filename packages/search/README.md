# @web4/search

**HumanSearch** — BM25 × trust over a corpus that only contains verified human documents.
No ads, no personalisation, no engagement signals. See [RFC-0005](../../specs/RFC-0005-humansearch.md).

| File | Purpose |
|---|---|
| `src/tokenize.ts` | tokenizer with stopwords and light stemming |
| `src/index-bm25.ts` | inverted index, BM25 (k1 1.2, b 0.75), trust prior, era/date filters, snippets |
