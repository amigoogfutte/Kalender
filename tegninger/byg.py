"""Tegner baggrundene til Kalender: python3 byg.py [ud-mappe] [tema ...]

Landsbyen er den samme som i festtemaerne på Home Assistant-skærmene (landsby-fest.js og landsby-aar.js).
Højtidernes motiver ligger i motiver.js. Hvert tema gemmes i fire former og to udgaver:
  hoej (appen på telefonen), xl (høj widget), stor (stor og lille widget), bred (mellem widget og pc)
  moerk (dæmpet, til hvid tekst) og lys (bleget, til mørk tekst)
"""
import io, json, re, sys
from pathlib import Path

import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright

HER = Path(__file__).parent
UD = Path(sys.argv[1]) if len(sys.argv) > 1 else HER.parent / "custom_components/kalender/www/bg"
KUN = [a for a in sys.argv[2:] if not a.startswith("--")]
STR = {"hoej": (800, 1738), "xl": (800, 1292), "stor": (840, 880), "bred": (1600, 900)}


def erstat(s, a, b, antal=1):
    assert s.count(a) == antal, (s.count(a), a[:80])
    return s.replace(a, b)


fest = (HER / "landsby-fest.js").read_text(encoding="utf-8")
fest = fest[fest.index("  const W = 1600, H = 900;"):fest.index("  // ---------- Farver på hele Home Assistant ----------")]
fest = erstat(fest, "    s += årstal(nytÅr(), 634, 178, 1.12);\n", "")  # årstallet ville stå midt i aftalerne
fest = "window.__F = (() => { const LET = false;\n" + fest + "\nreturn { W, H, LET, n, rnd, startfrø: (v) => { frø = v; }, lys, url, gran, vindue, kirke, gård, hus, stakit, flag, brag, tegnJul, tegnNytår }; })();"

aar = (HER / "landsby-aar.js").read_text(encoding="utf-8")
aar = erstat(aar, "const tegnÅr = (tid, navn) => {", "const tegnÅr = (tid, navn, motiv) => {")
aar = erstat(aar, "const forrest = navn ? FESTMOTIV : MOTIV[tid];", "const forrest = motiv ? motiv.lag : navn ? FESTMOTIV : MOTIV[tid];")
aar = erstat(aar, "s += stang(!navn);", "s += stang(motiv ? motiv.stang : !navn);")
aar = erstat(aar, "return { farver: ÅRSFARVER,", "return { cirk, flyt, græskar, svamp, blad, LØV, bed, dannebrog, ballon, FEST, får, løvtræ, gave, tegnÅr, MØLLER, MOTIV, FESTMOTIV, LANDSKAB, farver: ÅRSFARVER,")

RAA = {}


def moerk(a, form):
    """Dæmp uden at gøre farverne grå: de lyseste steder trykkes mest, så hvid tekst altid kan læses."""
    v = a.max(axis=2, keepdims=True) / 255
    maet = 1 - a.min(axis=2, keepdims=True) / 255 / np.maximum(v, 1e-3)
    h = a.shape[0]
    loft = np.full(h, 0.40)
    if form == "hoej":  # i appen har aftalerne deres egne kort, så landskabet nederst må være lysere
        loft = np.interp(np.arange(h) / h, [0, 0.62, 0.74, 0.94, 1], [0.40, 0.40, 0.56, 0.56, 0.46])
    k = 1.5
    ny = loft[:, None, None] * (1 - np.exp(-k * v)) / (1 - np.exp(-k))
    tone = 1 + (np.array([0.90, 0.98, 1.10]) - 1) * (1 - maet)  # hvidt bliver aftenblåt i stedet for gråt
    return a * ny / np.maximum(v, 1e-3) * tone


def lys(a, form):
    return 255 - (255 - a) * 0.32


with sync_playwright() as p:
    b = p.chromium.launch()
    side = b.new_page()
    side.set_content("<style>html,body{margin:0;height:100%;overflow:hidden}</style><body></body>")
    for kode in (fest, aar, (HER / "motiver.js").read_text(encoding="utf-8")):
        side.add_script_tag(content=kode)
    side.evaluate("() => { window.__M = window.__motiver({ F: window.__F, A: window.__aarstider(window.__F) }); }")
    temaer = [t for t in side.evaluate("() => window.__M.temaer") if not KUN or t in KUN]
    UD.mkdir(parents=True, exist_ok=True)
    for t in temaer:
        for f, (w, h) in STR.items():
            side.set_viewport_size({"width": w, "height": h})
            side.evaluate("([t, f]) => { document.body.innerHTML = window.__M.tegn(t, f); }", [t, f])
            a = np.asarray(Image.open(io.BytesIO(side.screenshot())).convert("RGB")).astype(float)
            for navn, fn in (("moerk", moerk), ("lys", lys)):
                Image.fromarray(fn(a, f).clip(0, 255).astype("uint8")).save(UD / f"{t}-{f}-{navn}.jpg", quality=80, optimize=True, progressive=True)
            if "--raa" in sys.argv:
                Image.fromarray(a.astype("uint8")).save(UD / f"{t}-{f}-raa.png")
    b.close()
print(json.dumps(temaer), sum(f.stat().st_size for f in UD.glob("*.jpg")) // 1024, "KB")
