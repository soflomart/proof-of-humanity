import { tokenize } from './tokenize.ts';

export interface Doc {
  id: string;
  title: string;
  body: string;
  url: string;
  /** provenance weight in [0,1]: pre-synthetic vault pages = 1, verified human posts = human score */
  trust: number;
  era: 'pre-synthetic' | 'human-verified';
  firstSeen: number;
}

export interface Hit {
  doc: Doc;
  score: number;
  bm25: number;
  snippet: string;
}

export interface SearchOptions {
  limit?: number;
  era?: Doc['era'];
  before?: number;
  /** weight of the trust prior; 0 = pure BM25 */
  trustWeight?: number;
}

/**
 * HumanSearch — BM25 over a corpus that, by construction, only contains
 * verified human documents. Ranking = BM25 × (1 + λ·trust). There is no
 * engagement signal, no ads and no personalisation: results are the same
 * for every human who asks.
 */
export class HumanIndex {
  private docs = new Map<string, Doc>();
  private postings = new Map<string, Map<string, number>>();
  private lengths = new Map<string, number>();
  private totalLen = 0;
  readonly k1 = 1.2;
  readonly b = 0.75;

  add(doc: Doc): void {
    if (this.docs.has(doc.id)) return;
    const toks = tokenize(doc.title + ' ' + doc.title + ' ' + doc.body);
    this.docs.set(doc.id, doc);
    this.lengths.set(doc.id, toks.length);
    this.totalLen += toks.length;
    for (const t of toks) {
      let p = this.postings.get(t);
      if (!p) this.postings.set(t, (p = new Map()));
      p.set(doc.id, (p.get(doc.id) ?? 0) + 1);
    }
  }

  get size(): number {
    return this.docs.size;
  }

  search(query: string, opts: SearchOptions = {}): Hit[] {
    const { limit = 10, era, before, trustWeight = 0.5 } = opts;
    const N = this.docs.size;
    const avg = this.totalLen / Math.max(1, N);
    const scores = new Map<string, number>();
    const qt = [...new Set(tokenize(query))];
    for (const t of qt) {
      const p = this.postings.get(t);
      if (!p) continue;
      const idf = Math.log(1 + (N - p.size + 0.5) / (p.size + 0.5));
      for (const [id, tf] of p) {
        const len = this.lengths.get(id)!;
        const s = idf * ((tf * (this.k1 + 1)) / (tf + this.k1 * (1 - this.b + (this.b * len) / avg)));
        scores.set(id, (scores.get(id) ?? 0) + s);
      }
    }
    const hits: Hit[] = [];
    for (const [id, bm25] of scores) {
      const doc = this.docs.get(id)!;
      if (era && doc.era !== era) continue;
      if (before && doc.firstSeen >= before) continue;
      hits.push({ doc, bm25, score: bm25 * (1 + trustWeight * doc.trust), snippet: snippet(doc.body, qt) });
    }
    return hits.sort((a, b) => b.score - a.score).slice(0, limit);
  }
}

export function snippet(body: string, terms: string[], width = 160): string {
  const lower = body.toLowerCase();
  let pos = -1;
  for (const t of terms) {
    const i = lower.indexOf(t);
    if (i >= 0 && (pos < 0 || i < pos)) pos = i;
  }
  const start = Math.max(0, pos - width / 3);
  const s = body.slice(start, start + width).trim();
  return (start > 0 ? '…' : '') + s + (start + width < body.length ? '…' : '');
}
