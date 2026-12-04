#!/usr/bin/env node
import * as cmd from './commands.ts';
import { BANNER, dim } from './ui.ts';

const [, , command, ...args] = process.argv;

const HELP = `${BANNER}

  usage: poh <command> [args]

  init                         create a local Web4 identity (did:web4)
  score <events.json>          compute the Proof-of-Process human score of an edit log
  seal <text> <events.json>    sign a text + its edit log into a Process Manifest
  verify <text> <manifest>     verify a sealed manifest against a text
  sieve <text>                 run stylometric signals on a text
  vault                        list records in the pre-synthetic Vault
  search <query>               search verified human documents
  shield <user-agent>          check how the Agent Shield classifies a client

  ${dim('docs: https://github.com/soflomart/proof-of-humanity')}
`;

try {
  switch (command) {
    case 'init': cmd.init(); break;
    case 'score': cmd.score(args[0]!); break;
    case 'seal': cmd.sealCmd(args[0]!, args[1]!); break;
    case 'verify': cmd.verify(args[0]!, args[1]!); break;
    case 'sieve': cmd.stylometry(args[0]!); break;
    case 'vault': cmd.vault(); break;
    case 'search': cmd.search(args.join(' ')); break;
    case 'shield': cmd.shield(args.join(' ')); break;
    default: console.log(HELP);
  }
} catch (e) {
  console.error(`  error: ${(e as Error).message}`);
  process.exitCode = 1;
}
