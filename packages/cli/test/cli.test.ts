import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { simulateHuman } from '@web4/provenance';

const CLI = new URL('../src/index.ts', import.meta.url).pathname;
const run = (args: string[], env: Record<string, string>) =>
  execFileSync(process.execPath, [CLI, ...args], { env: { ...process.env, ...env, NO_COLOR: '1' } }).toString();

test('init → seal → verify round trip', () => {
  const dir = mkdtempSync(join(tmpdir(), 'poh-cli-'));
  const env = { POH_HOME: join(dir, '.poh') };
  assert.match(run(['init'], env), /did:web4:/);
  const text = join(dir, 'post.md');
  const events = join(dir, 'events.json');
  writeFileSync(text, 'I wrote this on the train home, badly, twice.');
  writeFileSync(events, JSON.stringify(simulateHuman(300, 9)));
  assert.match(run(['seal', text, events], env), /sealed/);
  assert.match(run(['verify', text, text + '.web4.json'], env), /authentic human work/);
});

test('search and shield commands', () => {
  const env = { POH_HOME: mkdtempSync(join(tmpdir(), 'poh-cli-')) };
  assert.match(run(['search', 'crt', 'monitor', 'green'], env), /CRT monitor/);
  assert.match(run(['shield', 'Mozilla/5.0 (compatible; PerplexityBot/1.0)'], env), /ai-agent/);
});
