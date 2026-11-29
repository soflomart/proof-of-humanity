import { createHmac, timingSafeEqual } from 'node:crypto';
import { SESSION_TTL_MS, Web4Error } from '@web4/core';

/**
 * Human Session tokens. Issued after a passport is verified; they carry the
 * per-gateway nullifier (never the DID), the tier and an expiry. Format:
 *   base64url(json) "." base64url(hmac-sha256)
 */
export interface SessionClaims {
  sub: string; // scoped nullifier
  tier: 'seedling' | 'verified' | 'anchored';
  exp: number;
}

export class SessionAuthority {
  private secret: Buffer;
  constructor(secret: string) {
    if (secret.length < 32) throw new Error('session secret must be >= 32 chars');
    this.secret = Buffer.from(secret);
  }

  mint(sub: string, tier: SessionClaims['tier'], now = Date.now()): string {
    const body = Buffer.from(JSON.stringify({ sub, tier, exp: now + SESSION_TTL_MS })).toString('base64url');
    return body + '.' + this.mac(body);
  }

  verify(token: string | undefined, now = Date.now()): SessionClaims {
    if (!token) throw new Web4Error('E_NOT_HUMAN', 'Human Session required', 401);
    const [body, mac] = token.split('.');
    if (!body || !mac) throw new Web4Error('E_NOT_HUMAN', 'malformed session', 401);
    const expect = Buffer.from(this.mac(body));
    const got = Buffer.from(mac);
    if (expect.length !== got.length || !timingSafeEqual(expect, got)) {
      throw new Web4Error('E_BAD_SIGNATURE', 'invalid session signature', 401);
    }
    const claims = JSON.parse(Buffer.from(body, 'base64url').toString()) as SessionClaims;
    if (claims.exp < now) throw new Web4Error('E_EXPIRED', 'session expired', 401);
    return claims;
  }

  private mac(body: string): string {
    return createHmac('sha256', this.secret).update(body).digest('base64url');
  }
}
