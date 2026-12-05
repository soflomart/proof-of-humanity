# Examples

| File | What it shows |
|---|---|
| `human-draft.md` + `human-draft.events.json` | a person's draft and its edit log → score **0.966 HUMAN** |
| `human-draft.md.web4.json` | the sealed, signed Process Manifest for it |
| `pasted.events.json` | the same length pasted in one go → **0.000 SYNTHETIC** |
| `slop.md` | boilerplate-heavy generic text → stylometric likelihood **0.70** |

```bash
npm run poh -- score examples/human-draft.events.json
npm run poh -- verify examples/human-draft.md examples/human-draft.md.web4.json
npm run poh -- sieve examples/slop.md
```
