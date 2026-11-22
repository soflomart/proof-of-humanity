import { SYNTHETIC_ERA_EPOCH, sha256 } from '@web4/core';
import type { VaultRecord } from './record.ts';

export interface AdmissionResult {
  admitted: boolean;
  reason: string;
}

export const MIN_WITNESSES = 2;

/**
 * Admission rules for the pre-synthetic Vault:
 *  1. The body hash must match every witness's content hash.
 *  2. At least MIN_WITNESSES *distinct* sources observed it.
 *  3. The earliest observation must predate SYNTHETIC_ERA_EPOCH (2022-11-30).
 *  4. Two witnesses must both predate the epoch (no single-source backdating).
 */
export function admit(rec: VaultRecord): AdmissionResult {
  const h = sha256(rec.body);
  if (rec.witnesses.some((w) => w.contentHash !== h)) {
    return { admitted: false, reason: 'witness hash mismatch — content changed after capture' };
  }
  const sources = new Set(rec.witnesses.map((w) => w.source));
  if (sources.size < MIN_WITNESSES) {
    return { admitted: false, reason: `needs ${MIN_WITNESSES} independent witnesses, has ${sources.size}` };
  }
  if (rec.era === 'pre-synthetic') {
    const pre = new Set(rec.witnesses.filter((w) => w.observedAt < SYNTHETIC_ERA_EPOCH).map((w) => w.source));
    if (pre.size < MIN_WITNESSES) {
      return { admitted: false, reason: 'not observed by enough independent witnesses before 2022-11-30' };
    }
  }
  return { admitted: true, reason: 'ok' };
}
