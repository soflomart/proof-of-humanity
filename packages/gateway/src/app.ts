import { createServer, type IncomingMessage, type ServerResponse, type Server } from 'node:http';
import { generateKeyPair, nonce, Web4Error, PROTOCOL_VERSION, type KeyPair } from '@web4/core';
import { PassportIssuer, nullifier, type Passport } from '@web4/passport';
import { sieve, DEFAULT_POLICY, type Submission } from '@web4/sieve';
import { Vault, seedRecords } from '@web4/vault';
import { HumanIndex } from '@web4/search';
import { inspect, HumanPace, ROBOTS_TXT } from './agent-shield.ts';
import { SessionAuthority } from './session.ts';

export interface GatewayOptions {
  issuer?: PassportIssuer;
  steward?: KeyPair;
  sessionSecret?: string;
  vaultPath?: string;
  seed?: boolean;
  name?: string;
}

export interface Gateway {
  server: Server;
  issuer: PassportIssuer;
  vault: Vault;
  index: HumanIndex;
  sessions: SessionAuthority;
}

const HEADERS = {
  'content-type': 'application/json; charset=utf-8',
  'x-robots-tag': 'noai, noimageai, noindex',
  'x-web4-protocol': PROTOCOL_VERSION,
  'cache-control': 'no-store',
};

function send(res: ServerResponse, status: number, body: unknown): void {
  res.writeHead(status, HEADERS);
  res.end(JSON.stringify(body, null, 2));
}

async function readJson(req: IncomingMessage): Promise<any> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const c of req) {
    size += (c as Buffer).length;
    if (size > 1_000_000) throw new Web4Error('E_POLICY', 'payload too large', 413);
    chunks.push(c as Buffer);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString() || '{}');
  } catch {
    throw new Web4Error('E_POLICY', 'invalid JSON', 400);
  }
}

export function createGateway(opts: GatewayOptions = {}): Gateway {
  const issuer = opts.issuer ?? new PassportIssuer(generateKeyPair());
  const steward = opts.steward ?? generateKeyPair();
  const sessions = new SessionAuthority(opts.sessionSecret ?? nonce(32));
  const vault = new Vault(opts.vaultPath);
  const index = new HumanIndex();
  const pace = new HumanPace();
  const scope = opts.name ?? 'gateway.web4.local';
  const holderSecrets = new Map<string, string>(); // demo only: real holders keep this on-device

  if (opts.seed !== false && vault.size === 0) seedRecords().forEach((r) => vault.put(r));
  for (const r of vault.all()) {
    index.add({ id: r.id, title: r.title, body: r.body, url: r.url, trust: 1, era: r.era, firstSeen: r.firstSeen });
  }

  const server = createServer(async (req, res) => {
    const url = new URL(req.url ?? '/', 'http://local');
    try {
      if (url.pathname === '/robots.txt') {
        res.writeHead(200, { 'content-type': 'text/plain' });
        return res.end(ROBOTS_TXT);
      }
      if (url.pathname === '/.well-known/web4') {
        return send(res, 200, {
          protocol: PROTOCOL_VERSION,
          issuer: issuer.keys.did,
          steward: steward.did,
          vault: { records: vault.size, root: vault.log.root() },
          policy: { humansOnly: true, aiAgents: 'denied', syntheticMedia: 'denied' },
        });
      }

      const shield = inspect(req.headers);
      if (!shield.allowed) throw new Web4Error('E_AGENT_BLOCKED', shield.reason ?? 'blocked', 403);

      if (req.method === 'POST' && url.pathname === '/v1/session') {
        const { passport } = (await readJson(req)) as { passport: Passport };
        const v = issuer.verify(passport);
        if (!v.ok) throw new Web4Error('E_NOT_HUMAN', `passport rejected: ${v.reason}`, 401);
        let secret = holderSecrets.get(passport.payload.subject);
        if (!secret) holderSecrets.set(passport.payload.subject, (secret = nonce(16)));
        const token = sessions.mint(nullifier(secret, scope), passport.payload.tier);
        return send(res, 201, { session: token, tier: passport.payload.tier });
      }

      const claims = sessions.verify(String(req.headers['authorization'] ?? '').replace(/^Human\s+/i, '') || undefined);
      if (!pace.take(claims.sub)) throw new Web4Error('E_RATE_LIMITED', 'slow down — Web4 moves at human pace', 429);

      if (req.method === 'GET' && url.pathname === '/v1/search') {
        const q = url.searchParams.get('q') ?? '';
        const era = url.searchParams.get('era') as 'pre-synthetic' | 'human-verified' | null;
        const hits = index.search(q, { era: era ?? undefined, limit: 10 });
        return send(res, 200, {
          query: q,
          results: hits.map((h) => ({
            id: h.doc.id,
            title: h.doc.title,
            url: h.doc.url,
            era: h.doc.era,
            firstSeen: new Date(h.doc.firstSeen).toISOString().slice(0, 10),
            score: Math.round(h.score * 1000) / 1000,
            snippet: h.snippet,
          })),
        });
      }

      if (req.method === 'GET' && url.pathname.startsWith('/v1/vault/')) {
        const rec = vault.get(url.pathname.slice('/v1/vault/'.length));
        if (!rec) throw new Web4Error('E_NOT_FOUND', 'no such record', 404);
        return send(res, 200, rec);
      }

      if (req.method === 'GET' && url.pathname === '/v1/log/checkpoint') {
        return send(res, 200, vault.log.checkpoint(steward));
      }

      if (req.method === 'POST' && url.pathname === '/v1/publish') {
        const sub = (await readJson(req)) as Omit<Submission, 'authorVerified'>;
        const verdict = sieve({ ...sub, authorVerified: true }, DEFAULT_POLICY);
        if (verdict.decision === 'admit' && sub.kind === 'text' && sub.manifest) {
          index.add({
            id: sub.manifest.payload.contentHash,
            title: sub.body.split('\n')[0]!.slice(0, 80),
            body: sub.body,
            url: `web4://${sub.manifest.payload.author}/${sub.manifest.payload.contentHash.slice(0, 12)}`,
            trust: sub.manifest.payload.humanScore.score,
            era: 'human-verified',
            firstSeen: Date.now(),
          });
        }
        return send(res, verdict.decision === 'reject' ? 422 : 200, verdict);
      }

      throw new Web4Error('E_NOT_FOUND', 'route not found', 404);
    } catch (err) {
      if (err instanceof Web4Error) return send(res, err.status, { error: err.code, message: err.message });
      send(res, 500, { error: 'E_INTERNAL', message: (err as Error).message });
    }
  });

  return { server, issuer, vault, index, sessions };
}
