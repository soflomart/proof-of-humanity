/**
 * Agent Shield — the first line of the human-only perimeter.
 *
 * Layered checks, cheapest first:
 *   1. Declared AI crawlers / agents by User-Agent (fast reject).
 *   2. Automation fingerprints in headers (headless browsers, HTTP libraries).
 *   3. No Human Session → no content (enforced by the router).
 *   4. Human Pace limiter — sustained request rates no person can produce.
 *
 * None of these are bullet-proof on their own; the guarantee comes from (3):
 * content is only ever served to a session backed by a Human Passport.
 */
export const AI_AGENTS = [
  'gptbot', 'chatgpt-user', 'oai-searchbot', 'claudebot', 'claude-web', 'claude-user', 'anthropic-ai',
  'ccbot', 'google-extended', 'googleother', 'perplexitybot', 'perplexity-user', 'bytespider',
  'amazonbot', 'applebot-extended', 'meta-externalagent', 'facebookbot', 'diffbot', 'cohere-ai',
  'youbot', 'mistralai-user', 'ai2bot', 'omgili', 'imagesiftbot', 'timpibot', 'petalbot', 'scrapy',
];

const AUTOMATION = ['headlesschrome', 'phantomjs', 'puppeteer', 'playwright', 'selenium', 'python-requests', 'python-urllib', 'aiohttp', 'httpx', 'go-http-client', 'curl/', 'wget/', 'node-fetch', 'axios/', 'okhttp', 'libwww-perl', 'java/'];

export interface ShieldResult {
  allowed: boolean;
  reason?: string;
  class: 'human-agent' | 'ai-agent' | 'automation' | 'unknown';
}

export function inspect(headers: Record<string, string | string[] | undefined>): ShieldResult {
  const ua = String(headers['user-agent'] ?? '').toLowerCase();
  if (!ua) return { allowed: false, class: 'unknown', reason: 'missing user-agent' };
  const ai = AI_AGENTS.find((a) => ua.includes(a));
  if (ai) return { allowed: false, class: 'ai-agent', reason: `AI agent "${ai}" is not permitted on Web4` };
  const auto = AUTOMATION.find((a) => ua.includes(a));
  if (auto) return { allowed: false, class: 'automation', reason: `automation client "${auto.replace('/', '')}" detected` };
  if (headers['x-web4-agent'] !== undefined) return { allowed: false, class: 'ai-agent', reason: 'self-declared agent' };
  if (!headers['accept-language']) return { allowed: false, class: 'unknown', reason: 'no accept-language (typical of scripts)' };
  return { allowed: true, class: 'human-agent' };
}

/**
 * Token-bucket limiter tuned to human browsing: a burst of 30 requests,
 * refilling at 1 request / second. A person clicking around never notices;
 * a scraper hits the wall in seconds.
 */
export class HumanPace {
  private buckets = new Map<string, { tokens: number; at: number }>();
  readonly burst: number;
  readonly perSecond: number;
  constructor(burst = 30, perSecond = 1) {
    this.burst = burst;
    this.perSecond = perSecond;
  }

  take(key: string, now = Date.now()): boolean {
    const b = this.buckets.get(key) ?? { tokens: this.burst, at: now };
    b.tokens = Math.min(this.burst, b.tokens + ((now - b.at) / 1000) * this.perSecond);
    b.at = now;
    const ok = b.tokens >= 1;
    if (ok) b.tokens -= 1;
    this.buckets.set(key, b);
    return ok;
  }
}

export const ROBOTS_TXT = [
  '# Web4 / Proof of Humanity — this network is for humans only.',
  '# AI crawlers, training bots and autonomous agents are not permitted.',
  ...AI_AGENTS.map((a) => `User-agent: ${a}\nDisallow: /`),
  'User-agent: *',
  'Disallow: /v1/',
  '',
].join('\n');
