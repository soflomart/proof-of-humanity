#!/usr/bin/env node
import { createGateway } from './app.ts';

const port = Number(process.env.PORT ?? 4040);
const gw = createGateway({ vaultPath: process.env.WEB4_VAULT ?? '.poh/vault.ndjson' });
gw.server.listen(port, () => {
  console.log(`\n  ▓▓ Web4 gateway listening on http://localhost:${port}`);
  console.log(`  ▓▓ vault: ${gw.vault.size} pre-synthetic records · root ${gw.vault.log.root().slice(0, 16)}…`);
  console.log('  ▓▓ AI agents: denied · synthetic media: denied\n');
});
