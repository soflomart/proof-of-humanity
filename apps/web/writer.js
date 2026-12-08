// Browser port of packages/provenance (features.ts + score.ts). Keep in sync.
const ed = document.getElementById('ed');
const $ = (id) => document.getElementById(id);
const t0 = performance.now();
const events = [];
let lastLen = 0;

ed.addEventListener('paste', (e) => {
  const n = (e.clipboardData?.getData('text') ?? '').length;
  events.push({ t: Math.round(performance.now() - t0), kind: 'paste', n });
  queueMicrotask(() => { lastLen = ed.value.length; update(); });
});

ed.addEventListener('input', (e) => {
  if (e.inputType === 'insertFromPaste') return;
  const len = ed.value.length;
  const d = len - lastLen;
  lastLen = len;
  if (d === 0) return;
  events.push({ t: Math.round(performance.now() - t0), kind: d > 0 ? 'insert' : 'delete', n: Math.abs(d) });
  update();
});

function cv(xs) {
  if (xs.length < 2) return 0;
  const m = xs.reduce((a, b) => a + b, 0) / xs.length;
  if (!m) return 0;
  return Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / xs.length) / m;
}

function features(ev) {
  let typed = 0, pasted = 0, deleted = 0, prev;
  const iv = [];
  for (const e of ev) {
    if (e.kind === 'insert') typed += e.n; else if (e.kind === 'paste') pasted += e.n; else if (e.kind === 'delete') deleted += e.n;
    if (e.kind === 'insert' || e.kind === 'delete') { if (prev !== undefined) iv.push(e.t - prev); prev = e.t; }
  }
  const short = iv.filter((i) => i < 2000);
  const active = short.reduce((a, b) => a + b, 0) / 60000;
  const finalLen = Math.max(1, typed + pasted - deleted);
  return {
    typed, pasted, deleted,
    pasteRatio: Math.min(1, pasted / finalLen),
    revisionRatio: typed ? deleted / typed : 0,
    rhythmCv: cv(short),
    pauses: iv.length ? iv.filter((i) => i >= 2000).length / iv.length : 0,
    cpm: active > 0 ? typed / active : 0,
  };
}

function score(f) {
  const reasons = [];
  let s = 0.3 * (1 - Math.min(1, f.pasteRatio / 0.3));
  if (f.pasteRatio > 0.3) reasons.push(`${Math.round(f.pasteRatio * 100)}% of the text was pasted`);
  s += 0.2 * Math.min(1, f.revisionRatio / 0.08);
  if (f.revisionRatio < 0.02) reasons.push('almost no revisions (transcription-like)');
  s += 0.2 * Math.min(1, f.rhythmCv >= 0.35 && f.rhythmCv <= 2.5 ? 1 : f.rhythmCv / 0.35);
  if (f.rhythmCv < 0.2) reasons.push('keystroke rhythm is machine-regular');
  s += 0.15 * Math.min(1, f.pauses / 0.02);
  s += 0.15 * (f.cpm > 0 && f.cpm < 450 ? 1 : 0);
  if (f.cpm >= 450) reasons.push(`typing speed ${Math.round(f.cpm)} cpm exceeds human range`);
  return { s, reasons, verdict: s >= 0.72 ? 'HUMAN' : s >= 0.45 ? 'UNCERTAIN' : 'SYNTHETIC' };
}

function update() {
  const f = features(events);
  const r = score(f);
  $('bar').style.width = `calc(${Math.round(r.s * 100)}% - 6px)`;
  $('verdict').textContent = `human score ${r.s.toFixed(3)} · ${r.verdict}`;
  $('typed').textContent = f.typed;
  $('pasted').textContent = f.pasted;
  $('rev').textContent = Math.round(f.revisionRatio * 100) + '%';
  $('cv').textContent = f.rhythmCv.toFixed(2);
  $('cpm').textContent = Math.round(f.cpm);
  $('reasons').innerHTML = r.reasons.map((x) => `<li>${x}</li>`).join('');
  $('tl').innerHTML = events.slice(-400).map((e) =>
    `<i class="${e.kind === 'delete' ? 'del' : e.kind === 'paste' ? 'paste' : ''}" style="height:${e.kind === 'paste' ? 100 : 20 + (e.t % 37) * 2}%"></i>`).join('');
}

$('seal').addEventListener('click', () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(events)], { type: 'application/json' }));
  a.download = 'events.json';
  a.click();
});
