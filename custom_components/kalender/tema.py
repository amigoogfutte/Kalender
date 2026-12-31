"""Vælger baggrund efter datoen: højtider, fødselsdage og ellers årstiden.

Samme perioder som festtemaerne på Home Assistant-skærmene (jul, nytår, fødselsdag og årstider),
plus de højtider der flytter sig med påsken, og dem der ligger fast.
"""

from __future__ import annotations

from datetime import date, timedelta

NAVNE = {
    "vinter": "Vinter", "foraar": "Forår", "sommer": "Sommer", "efteraar": "Efterår",
    "nytaar": "Nytår", "fastelavn": "Fastelavn", "paaske": "Påske", "himmelfart": "Kristi himmelfart",
    "pinse": "Pinse", "grundlov": "Grundlovsdag", "sankthans": "Sankt Hans", "halloween": "Halloween",
    "morten": "Mortensaften", "jul": "Jul",
    "foedselsdag-vinter": "Fødselsdag", "foedselsdag-foraar": "Fødselsdag",
    "foedselsdag-sommer": "Fødselsdag", "foedselsdag-efteraar": "Fødselsdag",
}

# Faste højtider som (måned, dag) fra og med – til og med.
FASTE = [
    ("nytaar", (12, 30), (12, 31)),
    ("nytaar", (1, 1), (1, 2)),
    ("grundlov", (6, 5), (6, 5)),
    ("sankthans", (6, 22), (6, 24)),
    ("halloween", (10, 24), (10, 31)),
    ("morten", (11, 10), (11, 11)),
    ("jul", (12, 1), (12, 29)),
]

# Højtider der følger påsken, som antal dage fra påskedag, begge dage med.
FRA_PAASKE = [
    ("fastelavn", -55, -48),   # ugen op til fastelavnssøndag og til og med fastelavnsmandag
    ("paaske", -8, 1),         # lørdag før palmesøndag til og med 2. påskedag
    ("himmelfart", 39, 42),    # Kristi himmelfartsdag og den forlængede weekend
    ("pinse", 47, 50),         # fredag før pinse til og med 2. pinsedag
]


def paaskedag(aar: int) -> date:
    """Påskedag i den gregorianske kalender."""
    a, b, c = aar % 19, aar // 100, aar % 100
    d, e = divmod(b, 4)
    g = (8 * b + 13) // 25
    h = (19 * a + b - d - g + 15) % 30
    i, k = divmod(c, 4)
    m = (32 + 2 * e + 2 * i - h - k) % 7
    n = (a + 11 * h + 22 * m) // 451
    maaned, dag = divmod(h + m - 7 * n + 114, 31)
    return date(aar, maaned, dag + 1)


def aarstid(d: date) -> str:
    return ("vinter", "foraar", "sommer", "efteraar")[(d.month % 12) // 3]


def find_tema(d: date, foedselsdag: bool = False) -> str:
    """Temaets navn på en dato. Fødselsdag går forud for højtider, og højtider går forud for årstiden."""
    if foedselsdag:
        return f"foedselsdag-{aarstid(d)}"
    for navn, fra, til in FASTE:
        if fra <= (d.month, d.day) <= til:
            return navn
    paaske = paaskedag(d.year)
    for navn, fra, til in FRA_PAASKE:
        if paaske + timedelta(days=fra) <= d <= paaske + timedelta(days=til):
            return navn
    return aarstid(d)
