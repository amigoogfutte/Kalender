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
