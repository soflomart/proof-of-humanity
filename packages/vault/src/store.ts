import { appendFileSync, existsSync, readFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { Web4Error } from '@web4/core';
import type { VaultRecord } from './record.ts';
import { admit } from './admission.ts';
import { TransparencyLog } from './log.ts';

/**
 * Content-addressed Vault store. Persists as newline-delimited JSON so the
 * archive can be mirrored with nothing more than `rsync` and verified with
 * nothing more than `sha256sum`.
 */
export class Vault {
  private records = new Map<string, VaultRecord>();
  private byUrl = new Map<string, string>();
  readonly log = new TransparencyLog();
  private path: string | undefined;

  constructor(path?: string) {
    this.path = path;
    if (path && existsSync(path)) {
      for (const line of readFileSync(path, 'utf8').split('\n')) {
        if (line.trim()) this.index(JSON.parse(line) as VaultRecord);
      }
    }
  }

  private index(rec: VaultRecord): void {
    if (this.records.has(rec.id)) return;
    this.records.set(rec.id, rec);
    this.byUrl.set(rec.url, rec.id);
    this.log.append(rec.id);
  }

  put(rec: VaultRecord): VaultRecord {
    const a = admit(rec);
    if (!a.admitted) throw new Web4Error('E_POLICY', a.reason, 422);
    if (this.records.has(rec.id)) return this.records.get(rec.id)!;
    this.index(rec);
    if (this.path) {
      mkdirSync(dirname(this.path), { recursive: true });
      appendFileSync(this.path, JSON.stringify(rec) + '\n');
    }
    return rec;
  }

  get(id: string): VaultRecord | undefined {
    return this.records.get(id);
  }

  getByUrl(url: string): VaultRecord | undefined {
    const id = this.byUrl.get(url);
    return id ? this.records.get(id) : undefined;
  }

  all(): VaultRecord[] {
    return [...this.records.values()];
  }

  get size(): number {
    return this.records.size;
  }
}
