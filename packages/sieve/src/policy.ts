import { verifyManifest, verifyChain, type SealedManifest, type SignedClaim, type EditEvent } from '@web4/provenance';
import { textSignals, syntheticLikelihood } from './text-signals.ts';

export type Decision = 'admit' | 'quarantine' | 'reject';

export interface Submission {
  kind: 'text' | 'image' | 'video' | 'audio';
  body: string; // text body, or asset bytes (as string) for media
  manifest?: SealedManifest;
  events?: EditEvent[];
  provenance?: SignedClaim[];
  /** true if the author's passport verified upstream */
  authorVerified: boolean;
}

export interface Verdict {
  decision: Decision;
  confidence: number;
  reasons: string[];
  checks: Record<string, 'pass' | 'fail' | 'warn' | 'skip'>;
}

export interface SievePolicy {
  /** Reject any text without a Proof-of-Process manifest. */
  requireManifest: boolean;
  /** Stylometric likelihood above which an item is quarantined for jury review. */
  quarantineAt: number;
  rejectAt: number;
  trustedDevices: Set<string>;
}

export const DEFAULT_POLICY: SievePolicy = {
  requireManifest: true,
  quarantineAt: 0.45,
  rejectAt: 0.8,
  trustedDevices: new Set(),
};

/**
 * The Sieve: every write into Web4 passes through here.
 *
 *  passport ─▶ provenance ─▶ process score ─▶ stylometry ─▶ decision
 *
 * Hard failures (no passport, broken signature, AI-edit in a media chain)
 * reject immediately. Soft signals only ever *quarantine* — a human jury has
 * the final word on anything ambiguous.
 */
export function sieve(sub: Submission, policy: SievePolicy = DEFAULT_POLICY): Verdict {
  const checks: Verdict['checks'] = {};
  const reasons: string[] = [];

  checks.passport = sub.authorVerified ? 'pass' : 'fail';
  if (!sub.authorVerified) {
    return { decision: 'reject', confidence: 1, reasons: ['author has no valid Human Passport'], checks };
  }

  if (sub.kind === 'text') {
    if (!sub.manifest) {
      checks.manifest = policy.requireManifest ? 'fail' : 'warn';
      if (policy.requireManifest) {
        return { decision: 'reject', confidence: 1, reasons: ['missing Proof-of-Process manifest'], checks };
      }
    } else {
      const m = verifyManifest(sub.manifest, sub.body, sub.events);
      checks.manifest = m.ok ? 'pass' : 'fail';
      if (!m.ok) return { decision: 'reject', confidence: 0.95, reasons: m.problems, checks };
      reasons.push(`process score ${sub.manifest.payload.humanScore.score}`);
      if (sub.manifest.payload.humanScore.verdict === 'uncertain') {
        checks.process = 'warn';
      } else checks.process = 'pass';
    }

    const sig = textSignals(sub.body);
    const p = syntheticLikelihood(sig);
    checks.stylometry = p >= policy.quarantineAt ? 'warn' : 'pass';
    if (sig.disclosures > 0) {
      checks.stylometry = 'fail';
      return { decision: 'reject', confidence: 1, reasons: ['text contains an AI self-disclosure'], checks };
    }
    if (p >= policy.rejectAt && checks.process !== 'pass') {
      return { decision: 'reject', confidence: p, reasons: [...reasons, `stylometric likelihood ${p}`], checks };
    }
    if (p >= policy.quarantineAt || checks.process === 'warn') {
      return { decision: 'quarantine', confidence: p, reasons: [...reasons, 'routed to Human Jury'], checks };
    }
    return { decision: 'admit', confidence: 1 - p, reasons, checks };
  }

  // media
  const chain = verifyChain(sub.provenance ?? [], policy.trustedDevices);
  checks.provenance = chain.ok ? 'pass' : 'fail';
  if (!chain.ok) return { decision: 'reject', confidence: 0.99, reasons: [chain.reason ?? 'invalid provenance'], checks };
  return { decision: 'admit', confidence: 0.99, reasons: ['capture chain verified'], checks };
}
