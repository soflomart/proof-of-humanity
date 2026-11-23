import { sha256 } from '@web4/core';
import { makeRecord, type VaultRecord } from './record.ts';

/**
 * A tiny illustrative seed corpus (original text written for this repo) used
 * by the demo, the tests and the docs. Real deployments ingest WARC files —
 * see docs/vault-ingestion.md.
 */
const D = (s: string) => Date.parse(s);

const PAGES: Array<{ url: string; title: string; body: string; seen: [string, string]; tags: string[] }> = [
  {
    url: 'http://geocities.example/heartland/7781/sourdough.html',
    title: 'My sourdough starter diary (day 1 - 41)',
    body: 'Day 1. Flour and water in a jar my grandmother used for pickles. Day 4: smells like nail polish, which the forum says is normal. Day 9: first loaf, dense as a brick, ate it anyway. Day 41: it finally rose. I named the starter Gerald.',
    seen: ['2004-06-11', '2006-02-02'],
    tags: ['cooking', 'diary', 'personal'],
  },
  {
    url: 'http://forum.example/t/why-does-my-bike-chain-skip',
    title: 'Why does my bike chain skip in 3rd gear?',
    body: 'Chain skips only on the third cog under load. Replaced the chain last month. Reply from old_spokes: new chain on a worn cassette will skip exactly like that, measure the cassette teeth, they look like shark fins when worn. Update: it was the cassette. Thank you old_spokes.',
    seen: ['2011-09-30', '2013-01-17'],
    tags: ['bikes', 'forum', 'repair'],
  },
  {
    url: 'http://blog.example/2015/05/learning-the-cello-at-40',
    title: 'Learning the cello at 40',
    body: 'Week six and my bow still squeaks on the A string. My teacher says I grip it like I am trying to strangle it. The neighbours have stopped complaining, which is either acceptance or they moved out. Small win today: eight bars of a Bach minuet without stopping.',
    seen: ['2015-05-03', '2016-10-21'],
    tags: ['music', 'blog', 'learning'],
  },
  {
    url: 'http://wiki.example/Lichen',
    title: 'Lichen — community field notes',
    body: 'A lichen is not one organism but a partnership between a fungus and an alga or cyanobacterium. Notes from our walks: crustose lichens on the north side of the churchyard wall grew roughly one millimetre per year when we measured them between 2009 and 2019.',
    seen: ['2019-08-14', '2020-03-09'],
    tags: ['science', 'nature', 'wiki'],
  },
  {
    url: 'http://homepage.example/~tomas/fixing-a-crt.html',
    title: 'Fixing a 1998 CRT monitor that only shows green',
    body: 'If your CRT shows everything green, before you open it (careful, it can hold a dangerous charge for days) check the VGA cable. Bent pin 1 or 3 kills red or blue. Mine was pin 3. Straightened it with a sewing needle. Perfect picture.',
    seen: ['2001-12-24', '2003-07-07'],
    tags: ['hardware', 'repair', 'retro'],
  },
  {
    url: 'http://travel.example/journal/hokkaido-winter',
    title: 'Two weeks of winter in Hokkaido, by train',
    body: 'The local train from Asahikawa stopped for twenty minutes because a deer was standing on the tracks, and nobody on the train seemed to mind. Everyone just watched the deer. Snow up to the windows in Wakkanai. Ate grilled scallops at a stall run by a man who had been there since 1979.',
    seen: ['2018-02-26', '2021-05-30'],
    tags: ['travel', 'journal', 'japan'],
  },
];

export function seedRecords(): VaultRecord[] {
  return PAGES.map((p) =>
    makeRecord({
      url: p.url,
      title: p.title,
      lang: 'en',
      body: p.body,
      tags: p.tags,
      witnesses: [
        { source: 'internet-archive', observedAt: D(p.seen[0]), contentHash: sha256(p.body) },
        { source: 'common-crawl', observedAt: D(p.seen[1]), contentHash: sha256(p.body) },
      ],
    }),
  );
}
