/**
 * Stylometric signals for machine-generated text.
 *
 * These are *secondary* signals. In Web4 the primary evidence is always the
 * signed Proof-of-Process manifest; the Sieve only uses stylometry to route
 * borderline items to a Human Jury, never to convict on its own.
 */
export interface TextSignals {
  words: number;
  /** stdev/mean of sentence lengths — human prose is "bursty" */
  burstiness: number;
  /** distinct words / total words over a sliding window */
  lexicalDiversity: number;
  /** occurrences of known LLM boilerplate per 1k words */
  boilerplateRate: number;
  /** self-disclosures like "as an AI language model" */
  disclosures: number;
  /** share of sentences opening with a transition word */
  transitionOpenRate: number;
}

const BOILERPLATE = [
  'delve', 'tapestry', 'testament to', 'in today\'s fast-paced', 'ever-evolving', 'navigate the complexities',
  'it is important to note', 'it\'s important to note', 'in conclusion', 'furthermore', 'moreover',
  'unlock the potential', 'a rich tapestry', 'seamlessly', 'leverage', 'robust', 'holistic',
  'game-changer', 'embark on a journey', 'in the realm of', 'plays a crucial role', 'multifaceted',
];

const DISCLOSURES = [
  'as an ai language model', 'as a large language model', 'i cannot browse the internet',
  'i don\'t have personal opinions', 'my knowledge cutoff', 'regenerate response',
];

const TRANSITIONS = ['additionally', 'furthermore', 'moreover', 'overall', 'however', 'in conclusion', 'ultimately', 'notably'];

export function splitSentences(text: string): string[] {
  return text
    .replace(/\s+/g, ' ')
    .split(/(?<=[.!?])\s+(?=[A-Z0-9"'(])/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

function words(s: string): string[] {
  return s.toLowerCase().match(/[a-z0-9']+/g) ?? [];
}

export function textSignals(text: string): TextSignals {
  const sents = splitSentences(text);
  const lens = sents.map((s) => words(s).length).filter((n) => n > 0);
  const all = words(text);
  const mean = lens.reduce((a, b) => a + b, 0) / Math.max(1, lens.length);
  const sd = Math.sqrt(lens.reduce((a, b) => a + (b - mean) ** 2, 0) / Math.max(1, lens.length));
  const lower = text.toLowerCase();
  const count = (needles: string[]) => needles.reduce((acc, n) => acc + lower.split(n).length - 1, 0);

  const W = 100;
  let div = 0;
  let windows = 0;
  for (let i = 0; i + W <= all.length; i += W / 2) {
    div += new Set(all.slice(i, i + W)).size / W;
    windows++;
  }
  if (windows === 0) div = all.length ? new Set(all).size / all.length : 0;
  else div /= windows;

  const transitionOpens = sents.filter((s) => TRANSITIONS.some((t) => s.toLowerCase().startsWith(t))).length;

  return {
    words: all.length,
    burstiness: mean === 0 ? 0 : sd / mean,
    lexicalDiversity: div,
    boilerplateRate: (count(BOILERPLATE) / Math.max(1, all.length)) * 1000,
    disclosures: count(DISCLOSURES),
    transitionOpenRate: sents.length ? transitionOpens / sents.length : 0,
  };
}

/** 0 = looks human, 1 = looks synthetic. */
export function syntheticLikelihood(s: TextSignals): number {
  if (s.disclosures > 0) return 1;
  let x = 0;
  x += s.burstiness < 0.3 ? 0.3 : s.burstiness < 0.45 ? 0.15 : 0;
  x += Math.min(0.35, s.boilerplateRate * 0.035);
  x += s.transitionOpenRate > 0.2 ? 0.2 : s.transitionOpenRate * 0.5;
  x += s.lexicalDiversity > 0 && s.lexicalDiversity < 0.55 ? 0.15 : 0;
  return Math.min(1, Math.round(x * 1000) / 1000);
}
