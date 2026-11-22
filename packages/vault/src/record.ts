import { cid } from '@web4/core';

/**
 * A Vault Record is one page of the human web as it existed before the
 * synthetic era. The Vault never stores a page on a single witness's word:
 * it needs independent crawl witnesses that agree on the content hash.
 */
export interface Witness {
  /** e.g. "internet-archive", "common-crawl", "national-library-fi", "steward:<did>" */
  source: string;
  observedAt: number;
  contentHash: string;
}

export interface VaultRecord {
  id: string; // cid of body
  url: string;
  title: string;
  lang: string;
  body: string;
  firstSeen: number;
  witnesses: Witness[];
  era: 'pre-synthetic' | 'human-verified';
  tags: string[];
}

export function makeRecord(input: Omit<VaultRecord, 'id' | 'firstSeen' | 'era'> & { era?: VaultRecord['era'] }): VaultRecord {
  const firstSeen = Math.min(...input.witnesses.map((w) => w.observedAt));
  return { ...input, id: cid(input.body), firstSeen, era: input.era ?? 'pre-synthetic' };
}
