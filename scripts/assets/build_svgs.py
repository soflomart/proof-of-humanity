#!/usr/bin/env python3
"""
Builds every animated SVG in assets/ from the vector logo.

All visuals follow the Web4 brand: pure black, pure white, chunky pixel
outlines, monospace type, stepped (pixel-like) animation timing.
GitHub renders CSS + SMIL animations inside SVGs referenced from Markdown.

    python3 scripts/assets/build_svgs.py
"""
from pathlib import Path
import random, re

ROOT = Path(__file__).resolve().parents[2]
A = ROOT / "assets"
logo_svg = (A / "brand/web4-logo-white.svg").read_text()
LOGO_D = re.search(r' d="([^"]+)"', logo_svg).group(1)
LW, LH = map(int, re.search(r'viewBox="0 0 (\d+) (\d+)"', logo_svg).groups())

FONT = "ui-monospace,SFMono-Regular,'JetBrains Mono',Menlo,Consolas,monospace"
BASE_STYLE = f"""
  .t{{font-family:{FONT};fill:#fff}}
  .dim{{fill:#8a8a8a}}
  .box{{fill:#000;stroke:#fff;stroke-width:4}}
  .thin{{fill:none;stroke:#fff;stroke-width:2}}
  .dash{{fill:none;stroke:#fff;stroke-width:3;stroke-dasharray:8 8}}
"""

def svg(w, h, body, style="", title=""):
    title = title.replace("&", "&amp;").replace('"', "&quot;").replace("<", "&lt;")
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" '
            f'shape-rendering="crispEdges" role="img" aria-label="{title}">\n<title>{title}</title>\n'
            f'<style>{BASE_STYLE}{style}</style>\n'
            f'<rect width="{w}" height="{h}" fill="#000"/>\n{body}\n</svg>\n')

def pixel_box(x, y, w, h, label="", sub="", cls="", lsize=20):
    """A box with a 'pixel' double outline and notched corners."""
    s = 6
    pts = f"{x+s},{y} {x+w-s},{y} {x+w-s},{y+s} {x+w},{y+s} {x+w},{y+h-s} {x+w-s},{y+h-s} {x+w-s},{y+h} {x+s},{y+h} {x+s},{y+h-s} {x},{y+h-s} {x},{y+s} {x+s},{y+s}"
    out = f'<g class="{cls}"><polygon points="{pts}" fill="#000" stroke="#fff" stroke-width="4"/>'
    out += f'<rect x="{x+8}" y="{y+8}" width="{w-16}" height="{h-16}" fill="none" stroke="#fff" stroke-width="1" opacity=".35"/>'
    if label:
        ty = y + h/2 + (lsize*0.35 if not sub else -2)
        out += f'<text class="t" x="{x+w/2}" y="{ty}" font-size="{lsize}" font-weight="700" text-anchor="middle">{label}</text>'
    if sub:
        out += f'<text class="t dim" x="{x+w/2}" y="{y+h/2+20}" font-size="13" text-anchor="middle">{sub}</text>'
    return out + "</g>"

def scanlines(w, h, op=.07):
    return (f'<defs><pattern id="scan" width="4" height="4" patternUnits="userSpaceOnUse">'
            f'<rect width="4" height="1" fill="#fff" opacity="{op}"/></pattern></defs>'
            f'<rect width="{w}" height="{h}" fill="url(#scan)"/>')

def noise_field(x, y, w, h, n, seed, cls="nz"):
    r = random.Random(seed)
    out = []
    for i in range(n):
        px, py = x + r.randrange(0, w, 6), y + r.randrange(0, h, 6)
        sz = r.choice([4, 6, 6, 8, 12])
        d = r.random() * 2
        out.append(f'<rect class="{cls}" x="{px}" y="{py}" width="{sz}" height="{sz}" fill="#fff" '
                   f'style="animation-delay:-{d:.2f}s;opacity:{r.uniform(.15,.6):.2f}"/>')
    return "\n".join(out)

# ───────────────────────────── 1. HEADER ─────────────────────────────
def header():
    W, H = 1280, 440
    sc = 0.78
    lx, ly = (W - LW*sc)/2, 70
    style = """
    .nz{animation:flick 1.2s steps(2) infinite}
    @keyframes flick{0%{opacity:.05}50%{opacity:.55}100%{opacity:.05}}
    #reveal{animation:wipe 7s steps(28) infinite}
    @keyframes wipe{0%{width:0}35%{width:1280px}100%{width:1280px}}
    .glitch{animation:gl 7s steps(1) infinite}
    @keyframes gl{0%,38%{transform:translate(0,0)}39%{transform:translate(-9px,0)}40%{transform:translate(7px,3px)}41%,100%{transform:translate(0,0)}}
    .ghost{animation:gh 7s steps(1) infinite;opacity:0}
    @keyframes gh{0%,38%{opacity:0}39%,41%{opacity:.5}42%,100%{opacity:0}}
    #tag{animation:type 7s steps(26) infinite}
    @keyframes type{0%,40%{width:0}70%,100%{width:760px}}
    .cur{animation:blink 1s steps(1) infinite}
    @keyframes blink{50%{opacity:0}}
    .wall{animation:wall 7s steps(1) infinite}
    @keyframes wall{0%,34%{opacity:0}35%,100%{opacity:1}}
    """
    body = scanlines(W, H, .05)
    body += noise_field(0, 30, 150, 380, 120, 1)
    body += noise_field(1130, 30, 150, 380, 120, 2)
    # walls that stop the noise
    for wx in (168, 1104):
        body += f'<g class="wall">' + "".join(
            f'<rect x="{wx}" y="{40+i*24}" width="8" height="16" fill="#fff"/>' for i in range(15)) + '</g>'
    body += f'<defs><clipPath id="clip"><rect id="reveal" x="0" y="0" width="0" height="{H}"/></clipPath></defs>'
    body += (f'<g clip-path="url(#clip)"><g class="ghost" transform="translate({lx+10},{ly}) scale({sc})">'
             f'<path fill="#fff" fill-rule="evenodd" d="{LOGO_D}" opacity=".6"/></g>'
             f'<g class="glitch"><g transform="translate({lx},{ly}) scale({sc})">'
             f'<path fill="#fff" fill-rule="evenodd" d="{LOGO_D}"/></g></g></g>')
    ty = ly + LH*sc + 62
    body += f'<defs><clipPath id="tagclip"><rect id="tag" x="{(W-760)/2}" y="{ty-34}" width="0" height="50"/></clipPath></defs>'
    body += (f'<g clip-path="url(#tagclip)"><text class="t" x="{W/2}" y="{ty}" font-size="30" font-weight="700" '
             f'letter-spacing="6" text-anchor="middle">PROOF OF HUMANITY</text></g>')
    body += (f'<text class="t dim" x="{W/2}" y="{ty+44}" font-size="16" letter-spacing="1" text-anchor="middle">'
             f'the human-only internet · no bots · no agents · no synthetic media</text>')
    body += f'<rect class="cur" x="{W/2+222}" y="{ty-26}" width="14" height="30" fill="#fff"/>'
    return svg(W, H, body, style, "Web4 — Proof of Humanity")

# ─────────────────────────── 2. ARCHITECTURE ──────────────────────────
def architecture():
    W, H = 1280, 640
    style = """
    .pkt{animation:none}
    .bot{animation:bounce 2.4s steps(12) infinite}
    @keyframes bounce{0%{transform:translateX(0)}45%{transform:translateX(150px)}55%{transform:translateX(150px)}100%{transform:translateX(0)}}
    .spark{animation:spark 2.4s steps(1) infinite;opacity:0}
    @keyframes spark{0%,44%{opacity:0}45%,58%{opacity:1}59%,100%{opacity:0}}
    .pulse{animation:pulse 1.6s steps(2) infinite}
    @keyframes pulse{50%{opacity:.25}}
    """
    b = scanlines(W, H, .04)
    b += '<text class="t" x="40" y="50" font-size="22" font-weight="700" letter-spacing="3">WEB4 · SYSTEM ARCHITECTURE</text>'
    b += '<text class="t dim" x="40" y="76" font-size="14">every request and every write crosses the human perimeter</text>'
    # human
    b += pixel_box(40, 250, 150, 110, "HUMAN", "Human Lens")
    # bots
    for i, y in enumerate((130, 470)):
        b += f'<g class="bot" style="animation-delay:-{i*1.2}s">' + pixel_box(40, y, 150, 70, "AI AGENT", "", "", 16) + '</g>'
        b += f'<g class="spark" style="animation-delay:-{i*1.2}s"><text class="t" x="352" y="{y+45}" font-size="28">✕</text></g>'
    # perimeter
    b += '<rect x="330" y="105" width="6" height="470" fill="#fff"/><rect x="342" y="105" width="2" height="470" fill="#fff" opacity=".5"/>'
    b += '<text class="t" x="290" y="590" font-size="12" letter-spacing="2">AGENT SHIELD</text>'
    # pipeline
    b += pixel_box(390, 120, 200, 100, "PASSPORT", "liveness · vouches")
    b += pixel_box(390, 255, 200, 100, "GATEWAY", "session · pace")
    b += pixel_box(390, 390, 200, 100, "PROVENANCE", "process · C2PA")
    b += pixel_box(660, 390, 200, 100, "SIEVE", "policy · style")
    b += pixel_box(660, 120, 200, 100, "HUMAN JURY", "2/3 review")
    b += pixel_box(930, 120, 300, 100, "THE VAULT", "pre-2022 human web · merkle log")
    b += pixel_box(930, 255, 300, 100, "HUMANSEARCH", "BM25 × trust · no ads")
    b += pixel_box(930, 390, 300, 100, "HUMAN WEB", "verified posts · media")
    # arrows (paths) + moving packets
    paths = [
        ("M190,305 L390,305", 0), ("M490,220 L490,255", .3), ("M590,305 L930,305", .6),
        ("M490,355 L490,390", .9), ("M590,440 L660,440", 1.2), ("M860,440 L930,440", 1.5),
        ("M760,390 L760,220", 1.8), ("M1080,220 L1080,255", .4), ("M1080,390 L1080,355", 1.0),
    ]
    for i, (d, delay) in enumerate(paths):
        b += f'<path d="{d}" class="dash"/>'
        b += (f'<rect x="-6" y="-6" width="12" height="12" fill="#fff"><animateMotion dur="2s" begin="-{delay}s" '
              f'repeatCount="indefinite" path="{d}" calcMode="discrete" keyPoints="0;0.2;0.4;0.6;0.8;1" keyTimes="0;0.2;0.4;0.6;0.8;1"/></rect>')
    b += '<text class="t dim" x="620" y="330" font-size="12">verified reads</text>'
    b += '<text class="t dim" x="600" y="432" font-size="12">write</text>'
    b += '<text class="t dim" x="770" y="262" font-size="12">ambiguous</text>'
    # legend
    b += '<g class="pulse"><rect x="930" y="535" width="12" height="12" fill="#fff"/></g>'
    b += '<text class="t" x="952" y="546" font-size="13">0 synthetic documents served</text>'
    b += '<text class="t dim" x="952" y="570" font-size="13">AI crawlers, agents &amp; scrapers: 403</text>'
    return svg(W, H, b, style, "Web4 architecture")

# ───────────────────────── 3. PROOF OF PROCESS ─────────────────────────
def proof_of_process():
    W, H = 1280, 520
    r = random.Random(7)
    style = """
    .grow{transform-box:fill-box;transform-origin:left;animation:grow 6s steps(30) infinite}
    @keyframes grow{0%{transform:scaleX(0)}60%,100%{transform:scaleX(1)}}
    .bar{transform-box:fill-box;transform-origin:bottom;animation:bar 6s steps(10) infinite}
    @keyframes bar{0%{transform:scaleY(0)}30%,100%{transform:scaleY(1)}}
    .v{animation:v 6s steps(1) infinite;opacity:0}
    @keyframes v{0%,62%{opacity:0}63%,100%{opacity:1}}
    """
    b = scanlines(W, H, .04)
    b += '<text class="t" x="40" y="50" font-size="22" font-weight="700" letter-spacing="3">PROOF-OF-PROCESS · HOW A TEXT CAME TO EXIST</text>'
    b += '<text class="t dim" x="40" y="76" font-size="14">keystroke timings only — never the keys. same 1,500 characters, three different origins</text>'
    rows = [("PERSON WRITING", "human", .87, "bursts · typos · thinking pauses"),
            ("PASTED FROM A CHATBOT", "paste", .18, "1 paste event · no revisions"),
            ("BOT 'TYPING' AT 40ms", "bot", .51, "machine-regular rhythm")]
    for i, (name, kind, score, note) in enumerate(rows):
        y = 120 + i*130
        b += f'<text class="t" x="40" y="{y}" font-size="16" font-weight="700">{name}</text>'
        b += f'<text class="t dim" x="40" y="{y+22}" font-size="13">{note}</text>'
        # timeline
        b += f'<rect x="330" y="{y-20}" width="620" height="70" class="thin"/>'
        g = f'<g class="grow" style="animation-delay:{i*0.15}s">'
        if kind == "human":
            x = 336
            while x < 944:
                if r.random() < .12: x += r.randint(10, 26); continue
                h = r.randint(8, 52)
                g += f'<rect x="{x}" y="{y+44-h}" width="3" height="{h}" fill="#fff"/>'
                if r.random() < .06: g += f'<rect x="{x}" y="{y+46}" width="3" height="4" fill="#fff" opacity=".6"/>'
                x += r.randint(4, 8)
        elif kind == "paste":
            g += f'<rect x="338" y="{y-14}" width="20" height="58" fill="#fff"/>'
            g += f'<text class="t dim" x="366" y="{y+20}" font-size="12">⌘V  1,500 chars in 0 ms</text>'
        else:
            for x in range(336, 944, 6):
                g += f'<rect x="{x}" y="{y+14}" width="3" height="30" fill="#fff"/>'
        b += g + '</g>'
        # score
        b += f'<rect x="990" y="{y-20}" width="250" height="26" class="thin"/>'
        b += f'<rect class="grow" style="animation-delay:{i*0.15}s" x="994" y="{y-16}" width="{int(242*score)}" height="18" fill="#fff"/>'
        verdict = "HUMAN ✓" if score > .72 else ("SYNTHETIC ✕" if score < .45 else "UNCERTAIN → JURY")
        b += f'<text class="t v" x="990" y="{y+30}" font-size="15" font-weight="700">{score:.2f}  {verdict}</text>'
    return svg(W, H, b, style, "Proof-of-Process")

# ──────────────────────────── 4. THE SIEVE ─────────────────────────────
def sieve():
    W, H = 1280, 420
    steps = ["PASSPORT", "SIGNATURE", "PROCESS", "PROVENANCE", "STYLOMETRY"]
    style = "".join(
        f".s{i}{{animation:on 8s steps(1) infinite;animation-delay:{i*0.6}s;opacity:.25}}" for i in range(len(steps)))
    style += """
    @keyframes on{0%{opacity:.25}5%,80%{opacity:1}81%,100%{opacity:.25}}
    .out{animation:out 8s steps(1) infinite;opacity:.2}
    @keyframes out{0%,45%{opacity:.2}46%,80%{opacity:1}81%,100%{opacity:.2}}
    .flow{animation:flow 8s steps(40) infinite}
    @keyframes flow{0%{transform:translateX(0)}45%{transform:translateX(980px)}100%{transform:translateX(980px)}}
    """
    b = scanlines(W, H, .04)
    b += '<text class="t" x="40" y="50" font-size="22" font-weight="700" letter-spacing="3">THE SIEVE · EVERY WRITE IS CHECKED</text>'
    b += '<text class="t dim" x="40" y="76" font-size="14">hard failures reject instantly · soft signals only quarantine · humans have the final word</text>'
    for i, s in enumerate(steps):
        x = 40 + i*196
        b += f'<g class="s{i}">' + pixel_box(x, 130, 176, 90, s, ["human?", "untampered?", "typed, not pasted?", "camera, not model?", "slop patterns?"][i], "", 17) + '</g>'
        if i < len(steps) - 1:
            b += f'<text class="t s{i}" x="{x+178}" y="183" font-size="20">›</text>'
    b += '<g class="flow"><rect x="40" y="246" width="40" height="10" fill="#fff"/></g>'
    b += '<rect x="40" y="250" width="1020" height="2" fill="#fff" opacity=".3"/>'
    outs = [("ADMIT", "indexed · searchable"), ("QUARANTINE", "→ human jury (2/3)"), ("REJECT", "with reasons")]
    for i, (o, sub) in enumerate(outs):
        x = 40 + i*340
        b += f'<g class="out" style="animation-delay:{i*0.25}s">' + pixel_box(x, 290, 300, 90, o, sub, "", 22) + '</g>'
    b += '<text class="t dim" x="1090" y="340" font-size="13">avg. latency</text><text class="t" x="1090" y="362" font-size="20" font-weight="700">~3 mslt; 1 ms</text>'
    return svg(W, H, b, style, "The Sieve")

# ────────────────────────── 5. VAULT TIMELINE ───────────────────────────
def vault_timeline():
    W, H = 1280, 420
    years = list(range(1994, 2027))
    x0, x1 = 60, 1220
    px = lambda yr: x0 + (yr - years[0]) / (years[-1] - years[0]) * (x1 - x0)
    cut = px(2022.91)
    style = """
    .drop{animation:drop 3s steps(8) infinite}
    @keyframes drop{0%{transform:translateY(-60px);opacity:0}20%{opacity:1}70%{transform:translateY(0);opacity:1}100%{transform:translateY(0);opacity:0}}
    .flood{animation:fl 1s steps(2) infinite}
    @keyframes fl{50%{opacity:.15}}
    .blink{animation:blink 1.2s steps(1) infinite}
    @keyframes blink{50%{opacity:0}}
    """
    b = scanlines(W, H, .04)
    b += '<text class="t" x="40" y="50" font-size="22" font-weight="700" letter-spacing="3">THE VAULT · THE HUMAN WEB, SEALED</text>'
    b += '<text class="t dim" x="40" y="76" font-size="14">pages admitted only if ≥2 independent archives saw the same bytes before 2022-11-30</text>'
    b += f'<rect x="{x0}" y="300" width="{x1-x0}" height="4" fill="#fff"/>'
    for yr in years:
        if yr % 4 == 2 or yr == 2026:
            b += f'<rect x="{px(yr)-1}" y="294" width="3" height="16" fill="#fff"/><text class="t dim" x="{px(yr)}" y="332" font-size="13" text-anchor="middle">{yr}</text>'
    r = random.Random(3)
    for i in range(46):
        yr = r.uniform(1995, 2022.7)
        h = r.choice([16, 22, 28])
        b += (f'<g class="drop" style="animation-delay:-{r.uniform(0,3):.2f}s"><rect x="{px(yr):.0f}" y="{280-h}" width="12" height="{h}" '
              f'fill="#000" stroke="#fff" stroke-width="2"/><rect x="{px(yr)+3:.0f}" y="{284-h}" width="6" height="2" fill="#fff"/></g>')
    b += f'<rect x="{cut}" y="110" width="4" height="240" fill="#fff"/>'
    b += f'<text class="t" x="{cut-10}" y="130" font-size="14" font-weight="700" text-anchor="end">2022-11-30</text>'
    b += f'<text class="t dim" x="{cut-10}" y="150" font-size="12" text-anchor="end">synthetic era begins</text>'
    b += noise_field(int(cut)+14, 110, int(x1-cut)-10, 170, 140, 9, "flood")
    b += f'<text class="t" x="{x1}" y="380" font-size="13" text-anchor="end">after: passport + proof-of-process only</text>'
    b += f'<text class="t" x="{x0}" y="380" font-size="13">before: multi-witness archival capture</text>'
    b += f'<rect class="blink" x="{x1+12}" y="294" width="12" height="16" fill="#fff"/>'
    return svg(W, H, b, style, "Vault timeline")

# ─────────────────────────── 6. TERMINAL DEMO ───────────────────────────
def terminal(lines, title, fname, W=1100):
    lh = 22
    H = 70 + lh*len(lines) + 30
    style = ""
    body = scanlines(W, H, .04)
    body += f'<rect x="10" y="10" width="{W-20}" height="{H-20}" fill="#000" stroke="#fff" stroke-width="4"/>'
    body += f'<rect x="10" y="10" width="{W-20}" height="36" fill="#fff"/>'
    body += f'<text x="30" y="34" font-family="{FONT}" font-size="14" font-weight="700" fill="#000">■ ■ ■   {title.replace("&", "&amp;")}</text>'
    total = 0.0
    t = []
    for ln in lines:
        dur = 0.9 if ln.startswith("$") else 0.12
        t.append((total, dur)); total += dur
    cycle = total + 4
    for i, ln in enumerate(lines):
        start, dur = t[i]
        a, bpct = start/cycle*100, (start+dur)/cycle*100
        n = max(1, len(ln))
        style += (f"#l{i}{{animation:l{i} {cycle:.2f}s steps({n if ln.startswith('$') else 1}) infinite}}"
                  f"@keyframes l{i}{{0%,{a:.2f}%{{width:0}}{bpct:.2f}%,98%{{width:{W}px}}100%{{width:0}}}}")
        y = 72 + i*lh
        esc = ln.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
        cls = "t" if (ln.startswith("$") or "OK" in ln or "█" in ln) else "t dim"
        weight = ' font-weight="700"' if ln.startswith("$") else ""
        body += (f'<defs><clipPath id="c{i}"><rect id="l{i}" x="20" y="{y-16}" width="0" height="{lh}"/></clipPath></defs>'
                 f'<text class="{cls}" clip-path="url(#c{i})" x="30" y="{y}" font-size="15" xml:space="preserve"{weight}>{esc}</text>')
    (A / "demo" / fname).write_text(svg(W, H, body, style, title))

if __name__ == "__main__":
    (A / "brand/header-animated.svg").write_text(header())
    (A / "diagrams/architecture.svg").write_text(architecture())
    (A / "diagrams/proof-of-process.svg").write_text(proof_of_process())
    (A / "diagrams/sieve.svg").write_text(sieve())
    (A / "diagrams/vault-timeline.svg").write_text(vault_timeline())
    import json
    for f in (A / "demo").glob("*.json"):
        spec = json.loads(f.read_text())
        terminal(spec["lines"], spec["title"], f.stem + ".svg")
    print("assets built")
