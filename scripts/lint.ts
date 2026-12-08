/**
 * Repository linter (no dependencies):
 *  - package import graph must be acyclic and match the documented layering
 *  - no runtime dependencies in any package.json
 *  - no `enum` / `namespace` (erasable TypeScript only)
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const LAYER: Record<string, number> = { core: 0, passport: 1, provenance: 1, vault: 1, sieve: 2, search: 2, gateway: 3, cli: 4 };
let errors = 0;
const err = (m: string) => { console.error('  ✕ ' + m); errors++; };

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith('.ts') ? [p] : [];
  });
}

for (const pkg of Object.keys(LAYER)) {
  const dir = join(ROOT, 'packages', pkg);
  const meta = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'));
  if (meta.dependencies && Object.keys(meta.dependencies).length) err(`${pkg}: runtime dependencies are not allowed`);
  for (const file of walk(join(dir, 'src'))) {
    const src = readFileSync(file, 'utf8');
    if (/^\s*(export\s+)?(const\s+)?enum\s/m.test(src)) err(`${file}: enums are not erasable`);
    if (/^\s*(export\s+)?namespace\s/m.test(src)) err(`${file}: namespaces are not erasable`);
    for (const m of src.matchAll(/from '@web4\/([a-z]+)'/g)) {
      const dep = m[1]!;
      if (!(dep in LAYER)) err(`${file}: unknown package @web4/${dep}`);
      else if (LAYER[dep]! >= LAYER[pkg]! && dep !== pkg) err(`${file}: ${pkg} (layer ${LAYER[pkg]}) must not import ${dep} (layer ${LAYER[dep]})`);
    }
  }
}

if (errors) { console.error(`\n  ${errors} lint error(s)`); process.exit(1); }
console.log('  ✓ lint: layering, erasable syntax, zero runtime deps');
