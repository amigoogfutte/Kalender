# Kalender

Alle kalendere fra Home Assistant samlet i én dagsliste – i fuld skærm på iPhonen, som en stor widget med ur, dato og ugenummer.

## Funktioner
- Uendelig dagsliste (I dag, I morgen, …) – starter med 7, 14, 30 eller 60 dage og henter flere, når du ruller ned
- Hver kalender kan slås til og fra og have sin egen farve (⚙️)
- Aftaler fra JCF Timer kommer også med (som kalenderen »Aftaler (JCF Timer)«)
- Samme aftale i flere kalendere vises kun én gang (med flere farver)
- Aftaler der er i gang lige nu markeres, overståede tones ned
- Tryk på en aftale for tid, sted (åbner Kort) og noter
- 🔍 Søg: skriv et ord (titel, sted, noter, kalender) og få aftaler et år tilbage og et år frem – eller skriv en dato (24/12, 24 dec, i går, fredag), uge 52 eller december og se, hvad der står i kalenderen; 📅 vælger en dato, ← → bladrer
- ＋ opretter en ny aftale; tryk på en aftale → ✏️ Rediger eller 🗑 Slet (i kalendere der tillader det, fx Lokal kalender og Google med skriveadgang; gentagne aftaler: kun denne eller denne og fremtidige)
- Opdaterer af sig selv hvert 5. minut, viser sidste liste uden forbindelse
- Mørkt eller lyst tema, og "Hold skærmen tændt"
- Baggrund der følger højtider, fødselsdage og årstider – både i appen og på widgetten (kan slås fra i ⚙️)

## Baggrunde
Home Assistant vælger billedet efter datoen (`tema.py`):

| Baggrund | Vises |
|---|---|
| Nytår | 30. december – 2. januar |
| Fastelavn | ugen op til fastelavnssøndag og til og med fastelavnsmandag |
| Påske | lørdag før palmesøndag – 2. påskedag |
| Kristi himmelfart | torsdag – søndag |
| Pinse | fredag før pinse – 2. pinsedag |
| Grundlovsdag | 5. juni |
| Sankt Hans | 22. – 24. juni |
| Halloween | 24. – 31. oktober |
| Mortensaften | 10. – 11. november |
| Jul | 1. – 29. december |
| Fødselsdag | når en `sensor.fodselsdag_*` står på 0 dage (går forud for alt andet) |
| Vinter, forår, sommer, efterår | resten af året |

Billederne tegnes med `python3 tegninger/byg.py` (kræver Playwright, Pillow og numpy). Tæl `BG_VERSION` i `const.py` op, når de er lavet om, så telefonerne henter dem igen.

## Installation
1. HACS → Brugerdefinerede repositories → `amigoogfutte/Kalender` (Integration)
2. Download, genstart Home Assistant
3. Indstillinger → Enheder og tjenester → Tilføj integration → **Kalender**

## På iPhonen
Åbn `https://<din-home-assistant>/kalender-start` i Safari → Del → **Føj til hjemmeskærm**.

## Widget på hjemmeskærmen (Scriptable)
Under ⚙️ → *Widget på hjemmeskærmen* står vejledningen, og der er en knap til at kopiere widget-scriptet.
Widgetten viser de samme kalendere og farver som appen (valgene gemmes i Home Assistant pr. bruger).
Tryk på widgetten åbner hele kalenderen; ✕ sender dig til hjemmeskærmen via genvejen »Til hjemmeskærm« (handlingen »Gå til hjemmeskærm«).
Sæt en ekstra stor widget med Parameter `2` ind under den første for at fylde hele siden.
