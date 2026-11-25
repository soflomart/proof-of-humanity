import { rng } from '@web4/provenance';

/**
 * Human Jury — quarantined items are reviewed by a random panel of
 * verified humans (never the author's vouchers). A 2/3 supermajority is
 * required to reject; ties admit. Jurors who consistently vote against the
 * final outcome lose juror weight.
 */
export interface Ballot {
  juror: string;
  vote: 'human' | 'synthetic';
}

export function drawPanel(pool: string[], exclude: Set<string>, size: number, seed: number): string[] {
  const r = rng(seed);
  const eligible = pool.filter((p) => !exclude.has(p));
  for (let i = eligible.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [eligible[i], eligible[j]] = [eligible[j]!, eligible[i]!];
  }
  return eligible.slice(0, size);
}

export function tally(ballots: Ballot[]): 'admit' | 'reject' {
  const synthetic = ballots.filter((b) => b.vote === 'synthetic').length;
  return synthetic * 3 >= ballots.length * 2 && ballots.length > 0 ? 'reject' : 'admit';
}
