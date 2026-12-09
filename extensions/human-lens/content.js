// Human Lens content script.
// 1. Looks for <link rel="web4-manifest" href="…"> and shows a badge.
// 2. Records insert/delete/paste timings (never keys) in any <textarea data-web4>.
(() => {
  const link = document.querySelector('link[rel="web4-manifest"]');
  const badge = document.createElement('div');
  badge.style.cssText = 'position:fixed;right:12px;bottom:12px;z-index:2147483647;font:700 12px ui-monospace,monospace;padding:6px 10px;background:#000;color:#fff;border:3px solid #fff;box-shadow:0 0 0 3px #000';
  if (link) {
    fetch(link.href)
      .then((r) => r.json())
      .then((m) => {
        const s = m?.payload?.humanScore;
        badge.textContent = s ? `WEB4 · HUMAN ${s.score.toFixed(2)}` : 'WEB4 · UNVERIFIED';
        document.body.appendChild(badge);
      })
      .catch(() => {});
  }

  for (const el of document.querySelectorAll('textarea[data-web4]')) {
    const t0 = performance.now();
    const events = [];
    let last = el.value.length;
    el.addEventListener('paste', (e) => events.push({ t: Math.round(performance.now() - t0), kind: 'paste', n: (e.clipboardData?.getData('text') ?? '').length }));
    el.addEventListener('input', (e) => {
      const d = el.value.length - last;
      last = el.value.length;
      if (e.inputType === 'insertFromPaste' || d === 0) return;
      events.push({ t: Math.round(performance.now() - t0), kind: d > 0 ? 'insert' : 'delete', n: Math.abs(d) });
    });
    el.form?.addEventListener('submit', () => {
      const input = Object.assign(document.createElement('input'), { type: 'hidden', name: 'web4_events', value: JSON.stringify(events) });
      el.form.appendChild(input);
    });
  }
})();
