// Festtemaer til hele Home Assistant. Skifter af sig selv efter datoen:
//   Jul:         1. december til og med 29. december
//   Nytår:       30. december til og med 2. januar
//   Vinter:      3. januar til og med februar
//   Forår:       marts, april og maj
//   Sommer:      juni, juli og august
//   Efterår:     september, oktober og november
//   Fødselsdag:  hele dagen, når en sensor.fodselsdag_* står på 0 dage. Årstidens landskab bliver bagved.
// Årstiderne og fødselsdagen bliver til aften, når solen går ned (sun.sun).
// Årstiderne og fødselsdagen er tegnet i et modul for sig selv (window.__aarstider).
// Alt kan slås fra når som helst på input_boolean.julestemning.
(() => {
  if (window.__julestemning) return;
  window.__julestemning = '3.0';
  const KONTAKT = 'input_boolean.julestemning';
  const SÆSONER = [ // [tema, fra, til] som måned * 100 + dag, begge dage med
    ['jul', 1201, 1229],
    ['nytår', 1230, 1231],
    ['nytår', 101, 102],
    ['vinter', 103, 229],
    ['forår', 301, 531],
    ['sommer', 601, 831],
    ['efterår', 901, 1130],
  ];
  const FØDSELSDAGE = 'sensor.fodselsdag_'; // dage til næste fødselsdag
  const BEHOLD_BILLEDE = ['/dashboard-kokken/julelys']; // har allerede et julebillede

  // Ældre Android-tablets får færre bevægelser, så de ikke bliver sløve
  const LET = /Android/.test(navigator.userAgent) && (navigator.deviceMemory || 2) <= 3;

  // ---------- Tegningen ----------
  const W = 1600, H = 900;
  let frø = 7;
  const rnd = (a = 1, b) => {
    frø = (frø * 16807) % 2147483647;
    const r = (frø - 1) / 2147483646;
    return b === undefined ? r * a : a + r * (b - a);
  };
  const n = (v) => Math.round(v * 10) / 10;
  const lys = []; // pærer der blinker: [x, y, størrelse, farve]
  const FARVER = ['#ffd27a', '#ff6b5e', '#ffd27a', '#7fd6a0', '#ffd27a', '#8fc7ff'];

  const gran = (x, y, h, tone = 0, pynt = false) => {
    const g = [['#1b4238', '#12302b'], ['#1a3547', '#142b3c'], ['#24406a', '#1f385f']][tone];
    const sne = ['#e6eefc', '#a9bbdf', '#7f95c6'][tone];
    let s = `<rect x="${n(x - h * 0.025)}" y="${n(y - h * 0.08)}" width="${n(h * 0.05)}" height="${n(h * 0.1)}" fill="#2b1d1c"/>`;
    for (let i = 3; i >= 0; i--) {
      const t = y - h + i * h * 0.2, b = t + h * 0.34, w = h * (0.13 + i * 0.062);
      s += `<path d="M${n(x)} ${n(t)}Q${n(x + w * 0.35)} ${n(b - h * 0.08)} ${n(x + w)} ${n(b)}Q${n(x)} ${n(b + h * 0.045)} ${n(x - w)} ${n(b)}Q${n(x - w * 0.35)} ${n(b - h * 0.08)} ${n(x)} ${n(t)}Z" fill="${g[0]}"/>`;
      s += `<path d="M${n(x)} ${n(t)}Q${n(x + w * 0.35)} ${n(b - h * 0.08)} ${n(x + w)} ${n(b)}Q${n(x + w * 0.5)} ${n(b + h * 0.03)} ${n(x + w * 0.12)} ${n(b + h * 0.02)}Z" fill="${g[1]}"/>`;
      const c = t + h * 0.15, v = w * 0.42;
      s += `<path d="M${n(x)} ${n(t - h * 0.006)}Q${n(x + v * 0.35)} ${n(c - h * 0.05)} ${n(x + v)} ${n(c)}q${n(-v * 0.28)} ${n(h * 0.03)} ${n(-v * 0.55)} ${n(-h * 0.004)}q${n(-v * 0.4)} ${n(h * 0.045)} ${n(-v * 0.8)} ${n(h * 0.004)}q${n(-v * 0.3)} ${n(h * 0.025)} ${n(-v * 0.65)} 0Q${n(x - v * 0.35)} ${n(c - h * 0.05)} ${n(x)} ${n(t - h * 0.006)}Z" fill="${sne}" opacity=".92"/>`;
      s += `<path d="M${n(x - w)} ${n(b)}q${n(w * 0.12)} ${n(-h * 0.03)} ${n(w * 0.34)} ${n(-h * 0.032)}q${n(-w * 0.04)} ${n(h * 0.035)} ${n(-w * 0.34)} ${n(h * 0.032)}ZM${n(x + w)} ${n(b)}q${n(-w * 0.12)} ${n(-h * 0.03)} ${n(-w * 0.34)} ${n(-h * 0.032)}q${n(w * 0.04)} ${n(h * 0.035)} ${n(w * 0.34)} ${n(h * 0.032)}Z" fill="${sne}" opacity=".85"/>`;
    }
    if (pynt) {
      let k = 0;
      for (let i = 0; i < 4; i++) {
        const b = y - h + i * h * 0.2 + h * 0.27, w = h * (0.13 + i * 0.062) * 0.66, antal = 2 + i;
        for (let j = 0; j < antal; j++) {
          const p = antal === 1 ? 0 : (j / (antal - 1)) * 2 - 1;
          lys.push([x + p * w, b + h * 0.035 * (1 - p * p), h * 0.022, FARVER[k++ % 6]]);
        }
      }
      const r = h * 0.055, cy = y - h - r * 0.3;
      let st = '';
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.42 : r;
        st += `${n(x + Math.cos(a) * q)},${n(cy + Math.sin(a) * q)} `;
      }
      s += `<circle cx="${n(x)}" cy="${n(cy)}" r="${n(r * 3)}" fill="url(#glød)"/><polygon points="${st}" fill="#ffe08a"/>`;
    }
    return s;
  };

  const vindue = (x, y, w, h, stjerne, gardin = '#b5342f') => {
    let s = `<rect x="${x - 26}" y="${y - 24}" width="${w + 52}" height="${h + 52}" rx="30" fill="url(#glød)" opacity=".75"/>`;
    s += `<rect x="${x - 3}" y="${y - 3}" width="${w + 6}" height="${h + 6}" fill="#f4efe6"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#rude)"/>`;
    s += `<path d="M${x} ${y}h${n(w * 0.3)}q${n(-w * 0.05)} ${n(h * 0.55)} ${n(-w * 0.3)} ${n(h * 0.8)}ZM${x + w} ${y}h${n(-w * 0.3)}q${n(w * 0.05)} ${n(h * 0.55)} ${n(w * 0.3)} ${n(h * 0.8)}Z" fill="${gardin}" opacity=".5"/>`;
    s += `<path d="M${n(x + w / 2)} ${y}v${h}M${x} ${n(y + h * 0.42)}h${w}" stroke="#f4efe6" stroke-width="2.4"/>`;
    if (stjerne) {
      let st = '';
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? 4 : 9;
        st += `${n(x + w / 2 + Math.cos(a) * q)},${n(y + h * 0.42 + Math.sin(a) * q)} `;
      }
      s += `<polygon points="${st}" fill="#fff6d2" stroke="#ff9b3d" stroke-width="1"/>`;
    }
    return s + `<path d="M${x - 6} ${y + h + 6}q${n(w / 2 + 6)} -11 ${w + 12} 0v3h${-(w + 12)}Z" fill="#edf3ff"/>`;
  };

  // Det samme hus, den samme kirke og det samme stakit bruges i begge temaer
  const kirke = () => `<g transform="translate(1235 520)"><rect x="-30" y="-10" width="200" height="140" fill="url(#glød)" opacity=".35"/><path d="M42 62V28L52 14H132L142 28V96H42Z" fill="#b7b2c8"/><path d="M36 32L52 6H134L150 32Z" fill="#dbe5fa"/><path d="M0 96V6h7v-9h7v-9h7v-9h16v9h7v9h7v9h7V96Z" fill="#cbc5d6"/><path d="M-1 6h8M6-3h8M13-12h8M20-21h18M37-12h8M44-3h8M51 6h8" stroke="#eef4ff" stroke-width="3.5"/><path d="M22 30a7 9 0 0 1 14 0v14h-14Z" fill="url(#rude)"/><path d="M68 50a6 9 0 0 1 12 0v20h-12ZM92 50a6 9 0 0 1 12 0v20h-12ZM116 50a6 9 0 0 1 12 0v20h-12Z" fill="url(#rude)"/></g>`;
  const gård = () => `<g transform="translate(330 612)"><rect x="0" y="22" width="92" height="34" fill="#8c86a3"/><path d="M-8 24L12-4H80L100 24Z" fill="#d6e1f8"/><rect x="12" y="32" width="12" height="13" fill="url(#rude)"/><rect x="38" y="32" width="12" height="13" fill="url(#rude)"/><rect x="66" y="32" width="12" height="13" fill="url(#rude)"/><rect x="-14" y="10" width="120" height="66" fill="url(#glød)" opacity=".55"/></g>`;
  const hus = () => `<ellipse cx="850" cy="742" rx="250" ry="40" fill="url(#glød)" opacity=".8"/>`
    + `<rect x="905" y="478" width="30" height="62" fill="#7c3a35"/><path d="M901 482q19 -17 38 0v5h-38Z" fill="#f1f6ff"/>`
    + `<rect x="725" y="608" width="256" height="122" fill="url(#mur)"/><rect x="725" y="718" width="256" height="12" fill="#5a5468"/>`
    + `<path d="M700 616L760 508H946L1006 616Z" fill="#7a2d2b"/><path d="M706 600L760 502Q853 490 946 502L1000 600Q982 612 962 601Q940 616 914 602Q888 617 858 603Q830 618 802 602Q776 616 752 602Q728 613 706 600Z" fill="#e4ecfc"/><path d="M946 502L1000 600Q982 612 962 601L926 499Z" fill="#c2d0ee" opacity=".6"/><path d="M760 502L706 600Q728 613 752 602L782 499Z" fill="#fff" opacity=".35"/>`
    + `<path d="M818 566V540L853 514L888 540V566Z" fill="#c3b9c4"/><path d="M806 546L853 508L900 546L893 552L853 521L813 552Z" fill="#f3f7ff"/>`;
  const stakit = (fra, til, ranke = '#2c5a45', farver = FARVER) => {
    let q = `<path d="M${fra} 826H${til}M${fra} 852H${til}" stroke="#4a3b46" stroke-width="7"/>`;
    for (let x = fra + 8; x < til; x += 34) q += `<path d="M${x - 8} 880V812l8 -10l8 10V880Z" fill="#5d4a55"/><path d="M${x - 11} 814q11 -20 22 0Z" fill="#fff"/>`;
    let k = 0;
    for (let x = fra + 8; x + 68 < til; x += 68) {
      q += `<path d="M${x} 816Q${x + 34} 846 ${x + 68} 816" fill="none" stroke="${ranke}" stroke-width="5"/>`;
      lys.push([x + 17, 829, 6, farver[k++ % 6]], [x + 51, 829, 6, farver[k++ % 6]]);
    }
    return q;
  };

  const tegnJul = () => {
    frø = 7;
    lys.length = 0;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs>
<linearGradient id="himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#080d26"/><stop offset=".38" stop-color="#16214f"/><stop offset=".62" stop-color="#3b3f78"/><stop offset=".76" stop-color="#8a628a"/><stop offset=".84" stop-color="#d08f7c"/></linearGradient>
<radialGradient id="glød"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".75"/><stop offset=".45" stop-color="#ffb55a" stop-opacity=".25"/><stop offset="1" stop-color="#ffb55a" stop-opacity="0"/></radialGradient>
<radialGradient id="måne"><stop offset="0" stop-color="#dfe8ff" stop-opacity=".55"/><stop offset=".4" stop-color="#a9bcff" stop-opacity=".16"/><stop offset="1" stop-color="#a9bcff" stop-opacity="0"/></radialGradient>
<linearGradient id="rude" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe7a6"/><stop offset="1" stop-color="#ffa63f"/></linearGradient>
<linearGradient id="mur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a69fb6"/><stop offset="1" stop-color="#d8c8bd"/></linearGradient>
<linearGradient id="sne1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8d9dcc"/><stop offset="1" stop-color="#6679b3"/></linearGradient>
<linearGradient id="sne2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9d6f3"/><stop offset="1" stop-color="#8094c8"/></linearGradient>
<linearGradient id="sne3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eaf1ff"/><stop offset="1" stop-color="#91a4d4"/></linearGradient>
</defs><rect width="${W}" height="${H}" fill="url(#himmel)"/>`;
    for (let i = 0; i < 150; i++) {
      const y = rnd(0, 470);
      s += `<circle cx="${n(rnd(W))}" cy="${n(y)}" r="${n(rnd(0.5, 1.9))}" fill="#fff" opacity="${n(rnd(0.25, 0.95) * (1 - y / 620))}"/>`;
    }
    s += `<circle cx="925" cy="150" r="200" fill="url(#måne)"/><circle cx="925" cy="150" r="36" fill="#f6f1dc"/><circle cx="914" cy="142" r="7" fill="#ddd6bd" opacity=".6"/><circle cx="936" cy="160" r="9" fill="#ddd6bd" opacity=".5"/><circle cx="932" cy="134" r="4" fill="#ddd6bd" opacity=".5"/>`;
    // fjerne bakker og skov
    s += `<path d="M0 640Q200 560 430 610T820 600T1210 585T1600 625V900H0Z" fill="#56669f"/>`;
    for (let x = 10; x < W; x += rnd(20, 40)) s += gran(x, 640 + rnd(-12, 14), rnd(46, 88), 2);
    // landsbykirke
    s += kirke();
    // mellemste bakke
    s += `<path d="M0 690Q260 610 520 660T980 650T1330 625T1600 665V900H0Z" fill="url(#sne1)"/>`;
    for (const [x, y, h] of [[40, 705, 165], [120, 690, 130], [205, 700, 185], [470, 682, 120], [1085, 672, 135], [1160, 664, 105], [1440, 668, 150], [1530, 690, 190], [1585, 680, 140]]) s += gran(x, y, h, 1);
    // lille gård i det fjerne
    s += gård();
    // forreste bakke
    s += `<path d="M0 760Q240 690 560 716T1040 712T1600 742V900H0Z" fill="url(#sne2)"/>`;
    // huset
    s += hus();
    s += vindue(840, 534, 26, 26, true) + vindue(746, 638, 50, 46, true) + vindue(908, 638, 50, 46, true);
    s += `<rect x="830" y="640" width="46" height="90" fill="#f4efe6"/><rect x="835" y="645" width="36" height="85" fill="#21473a"/><rect x="841" y="652" width="24" height="16" fill="url(#rude)"/><circle cx="853" cy="688" r="10" fill="none" stroke="#3f8a55" stroke-width="6"/><path d="M853 699l-7 -5v9ZM853 699l7 -5v9Z" fill="#e04a3f"/><circle cx="866" cy="696" r="1.8" fill="#ffd27a"/><path d="M822 730h62v8h-62Z" fill="#dfe8fb"/>`;
    for (let i = 0; i <= 10; i++) lys.push([708 + i * 29, 614 + (i % 2 ? 6 : 2), 5, FARVER[i % 6]]);
    // sti, pyntet juletræ, snemand
    s += `<path d="M826 738Q800 790 700 900H900Q880 800 882 738Z" fill="#a9b7dc" opacity=".75"/>`;
    s += `<ellipse cx="640" cy="752" rx="130" ry="26" fill="url(#glød)" opacity=".85"/>` + gran(640, 752, 268, 0, true);
    s += `<g transform="translate(1052 742)"><ellipse cx="0" cy="8" rx="42" ry="8" fill="#7f92c6" opacity=".5"/><circle cy="-22" r="30" fill="#eaf1ff"/><circle cy="-66" r="21" fill="#f3f7ff"/><circle cy="-97" r="15" fill="#fbfdff"/><path d="M-16 -84q16 9 32 0v7q-16 9 -32 0Z" fill="#c9372f"/><path d="M6 -78l9 22h-9l-6 -20Z" fill="#b12d28"/><circle cx="-5" cy="-100" r="1.9" fill="#1c1c28"/><circle cx="5" cy="-100" r="1.9" fill="#1c1c28"/><path d="M0 -96l14 3l-14 2Z" fill="#ff8a3c"/><path d="M-15 -107q15 -9 30 0q-2 -26 -26 -30q8 10 -4 30Z" fill="#d23a32"/><path d="M-17 -109q17 -9 34 0v6q-17 -8 -34 0Z" fill="#fff"/><circle cx="-13" cy="-137" r="5" fill="#fff"/><circle cy="-64" r="2" fill="#1c1c28"/><circle cy="-55" r="2" fill="#1c1c28"/><path d="M-20 -70l-22 -12M20 -70l23 -15" stroke="#3a2624" stroke-width="3" stroke-linecap="round"/></g>`;
    s += gran(1190, 762, 225, 0) + gran(1465, 780, 290, 0) + gran(440, 770, 235, 0) + gran(275, 785, 300, 0);
    // snedrive og stakit forrest
    s += `<path d="M0 815Q300 770 640 812Q720 822 790 824Q900 822 990 806Q1300 772 1600 818V900H0Z" fill="url(#sne3)"/>`;
    s += stakit(20, 660) + stakit(980, 1590);
    s += `<path d="M0 872Q360 846 800 878T1600 866V900H0Z" fill="#dfe9fd"/>`;
    for (const [x, y, r, f] of lys) s += `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r * 0.8)}" fill="${f}"/>`;
    return s + '</svg>';
  };
  const url = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

  const sneTern = (størrelse, antal, r1, r2, styrke) => {
    let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${størrelse}" height="${størrelse}">`;
    for (let i = 0; i < antal; i++) {
      const r = rnd(r1, r2), x = n(rnd(r2 * 2, størrelse - r2 * 2)), y = n(rnd(r2 * 2, størrelse - r2 * 2));
      s += `<circle cx="${x}" cy="${y}" r="${n(r * 1.7)}" fill="#fff" opacity="${n(styrke * 0.3)}"/><circle cx="${x}" cy="${y}" r="${n(r)}" fill="#fff" opacity="${styrke}"/>`;
    }
    return url(s + '</svg>');
  };

  // Lyskæden under toplinjen
  const lyskæde = (forskudt) => {
    let s = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="26">`;
    if (!forskudt) s += `<path d="M0 0Q30 13 60 3T120 0Q150 13 180 3T240 0" fill="none" stroke="#1d3b30" stroke-width="2.2"/>`;
    [[18, 6, 0], [42, 7, 3], [78, 4, 1], [102, 3, 5], [138, 6, 2], [162, 7, 1], [198, 4, 3], [222, 3, 0]].forEach(([x, y, f], i) => {
      if (forskudt && i % 2) return;
      const c = FARVER[f];
      if (!forskudt) s += `<rect x="${x - 2}" y="${y}" width="4" height="4" fill="#1d3b30"/><path d="M${x - 3.6} ${y + 6}q0 -3 3.6 -3t3.6 3q0 5 -3.6 8q-3.6 -3 -3.6 -8Z" fill="${c}"/>`;
      s += `<circle cx="${x}" cy="${y + 8}" r="${forskudt ? 9 : 7}" fill="${c}" opacity="${forskudt ? 0.38 : 0.16}"/>`;
      if (forskudt) s += `<circle cx="${x}" cy="${y + 8}" r="3" fill="#fff" opacity=".7"/>`;
    });
    return url(s + '</svg>');
  };

  const JULEFARVER = () => `:root{
--jul-on:transparent;--jul-vis:block;--jul-kaede:${lyskæde(false)};--jul-glimt:${lyskæde(true)};--jul-skygge:0 1px 3px rgba(4,8,24,.95),0 0 12px rgba(4,8,24,.7);--jul-top:"🎄 ";--jul-soeg:rgba(13,19,42,.88);--jul-rod:#6b1220;
--primary-color:#f4c063!important;--rgb-primary-color:244,192,99!important;--accent-color:#e5533d!important;--rgb-accent-color:229,83,61!important;--text-primary-color:#2a1804!important;--text-accent-color:#fff!important;
--primary-text-color:#f7f1e6!important;--rgb-primary-text-color:247,241,230!important;--secondary-text-color:#c3c6d8!important;--rgb-secondary-text-color:195,198,216!important;
--primary-background-color:#111936!important;--rgb-primary-background-color:17,25,54!important;--secondary-background-color:#1c2647!important;--card-background-color:#172041!important;--rgb-card-background-color:23,32,65!important;--clear-background-color:#111936!important;
--ha-card-background:rgba(18,25,52,.84)!important;--ha-card-border-color:rgba(244,192,99,.2)!important;--divider-color:rgba(247,241,230,.14)!important;--outline-color:rgba(247,241,230,.18)!important;
--state-icon-color:#a9bbe6!important;--state-inactive-color:#93a0c4!important;
--app-header-background-color:#6b1220!important;--app-header-text-color:#fff3dc!important;--app-header-border-bottom:none!important;--app-header-selection-bar-color:#f4c063!important;--app-header-edit-background-color:#3d1a24!important;
--sidebar-background-color:rgba(12,18,40,.86)!important;--sidebar-text-color:#f7f1e6!important;--sidebar-icon-color:#d9c08d!important;--sidebar-selected-text-color:#ffd27a!important;--sidebar-selected-icon-color:#ffd27a!important;--sidebar-menu-button-background-color:#6b1220!important;--sidebar-menu-button-text-color:#fff3dc!important;
--ha-color-primary-05:#1d1707;--ha-color-primary-10:#33270b;--ha-color-primary-20:#5a4412;--ha-color-primary-30:#8a681d;--ha-color-primary-40:#c08f2e;--ha-color-primary-50:#dca646;--ha-color-primary-60:#f4c063;--ha-color-primary-70:#f8d28c;--ha-color-primary-80:#fbe1b1;--ha-color-primary-90:#fdf0d8;--ha-color-primary-95:#fef8ec}
@media (max-width:870px){:root{--sidebar-background-color:#10183a!important}}`;

  // ==================== NYTÅR ====================
  const GULD = '#ffd98a', HVID = '#fff6df', PINK = '#ff6fb0', TYRKIS = '#62e0e4', LILLA = '#b893ff';
  const NYTÅRSLYS = [GULD, HVID, PINK, GULD, TYRKIS, HVID];

  // Fyrværkeri: tegnet én gang, derefter kun flyttet og skaleret
  const brag = {
    krysantemum: (c1, c2) => {
      let s = '';
      for (const [r, antal, c, f] of [[184, 30, c1, 0], [136, 24, c2, 0.1], [84, 16, c1, 0.2]]) {
        for (let i = 0; i < antal; i++) {
          const a = f + (i * 2 * Math.PI) / antal + rnd(-0.04, 0.04), q = r * rnd(0.9, 1), dx = Math.cos(a), dy = Math.sin(a), fald = q * 0.07;
          const x = 200 + dx * q, y = 200 + dy * q + fald;
          s += `<path d="M${n(200 + dx * q * 0.42)} ${n(200 + dy * q * 0.42)}Q${n(200 + dx * q * 0.8)} ${n(200 + dy * q * 0.8)} ${n(x)} ${n(y)}" stroke="${c}" stroke-width="1.7" opacity=".5"/><circle cx="${n(x)}" cy="${n(y)}" r="6.5" fill="${c}" opacity=".28"/><circle cx="${n(x)}" cy="${n(y)}" r="2.7" fill="#fff"/><circle cx="${n(200 + dx * q * 0.82)}" cy="${n(200 + dy * q * 0.82 + fald * 0.5)}" r="1.9" fill="${c}"/>`;
        }
      }
      return s;
    },
    guldregn: (c1, c2) => {
      let s = '';
      for (let i = 0; i < 30; i++) {
        const a = (i * 2 * Math.PI) / 30 + rnd(-0.06, 0.06), q = rnd(0.72, 1), dx = Math.cos(a) * q, dy = Math.sin(a) * q;
        const d = `M200 170Q${n(200 + dx * 120)} ${n(150 + dy * 130)} ${n(200 + dx * 165)} ${n(250 + dy * 95 + 40 * q)}`;
        s += `<path d="${d}" stroke="${c1}" stroke-width="5" opacity=".13"/><path d="${d}" stroke="${i % 3 ? c1 : c2}" stroke-width="2.3" stroke-dasharray=".1 ${n(rnd(5, 8))}"/>`;
      }
      return s;
    },
    ring: (c1, c2) => {
      let s = '';
      for (const [r, antal, c, l] of [[178, 34, c1, 20], [92, 18, c2, 13]]) {
        for (let i = 0; i < antal; i++) {
          const a = (i * 2 * Math.PI) / antal, dx = Math.cos(a), dy = Math.sin(a);
          s += `<path d="M${n(200 + dx * (r - l))} ${n(200 + dy * (r - l))}L${n(200 + dx * r)} ${n(200 + dy * r)}" stroke="${c}" stroke-width="3" opacity=".6"/><circle cx="${n(200 + dx * r)}" cy="${n(200 + dy * r)}" r="7" fill="${c}" opacity=".3"/><circle cx="${n(200 + dx * r)}" cy="${n(200 + dy * r)}" r="3.3" fill="#fff"/>`;
        }
      }
      return s;
    },
  };
  const BRAG = [['krysantemum', GULD, HVID], ['guldregn', GULD, HVID], ['krysantemum', PINK, GULD], ['ring', TYRKIS, HVID], ['krysantemum', LILLA, TYRKIS], ['guldregn', HVID, TYRKIS], ['ring', GULD, PINK]];
  const bragSvg = ([slags, c1, c2]) => url(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><g fill="none" stroke-linecap="round">${brag[slags](c1, c2)}</g></svg>`);

  // Årstallet skrevet med stjernekaster
  const TAL = [
    'M30 2C9 2 4 28 4 50S9 98 30 98S56 72 56 50S51 2 30 2Z',
    'M12 22L34 4V98',
    'M6 27C6 10 17 2 30 2C46 2 55 13 55 27C55 50 22 66 5 98H58',
    'M7 18C12 6 22 2 31 2C45 2 53 12 53 25C53 40 42 47 28 47C46 47 56 57 56 72C56 88 45 98 30 98C17 98 8 91 4 79',
    'M42 98V3L3 68H58',
    'M52 3H14L9 45C15 38 22 35 31 35C47 35 56 48 56 66C56 85 46 98 29 98C17 98 8 92 4 81',
    'M49 10C44 4 38 2 32 2C13 2 5 25 5 55C5 84 15 98 31 98C46 98 56 86 56 70C56 54 46 43 32 43C18 43 8 52 5 64',
    'M4 3H56C40 30 27 60 23 98',
    'M30 47C16 47 8 38 8 25C8 11 17 2 30 2S52 11 52 25C52 38 44 47 30 47C14 47 4 57 4 72C4 88 15 98 30 98S56 88 56 72C56 57 46 47 30 47Z',
    'M11 90C16 96 22 98 28 98C47 98 55 75 55 45C55 16 45 2 29 2C14 2 4 14 4 30C4 46 14 57 28 57C42 57 52 48 55 36',
  ];
  const nytÅr = (d = new Date()) => d.getFullYear() + (d.getMonth() === 11 ? 1 : 0);
  const årstal = (år, x0, y0, skala) => {
    let s = '';
    String(år).split('').forEach((c, i) => {
      const d = TAL[+c];
      s += `<g transform="translate(${n(x0 + i * 78 * skala)} ${y0}) scale(${skala})" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="#ffb75a" stroke-width="16" opacity=".55" filter="url(#sløret)"/><path d="${d}" stroke="#ffdf9c" stroke-width="3.4" opacity=".75"/><path d="${d}" stroke="#fffaf0" stroke-width="5" stroke-dasharray=".1 8.5"/></g>`;
      try { // små gnister langs stregen
        const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        p.setAttribute('d', d);
        const l = p.getTotalLength();
        for (let k = 0; k < 4; k++) {
          const q = p.getPointAtLength(l * (k + 0.5) / 4);
          lys.push([x0 + i * 78 * skala + q.x * skala, y0 + q.y * skala, 4.5, k % 2 ? HVID : GULD]);
        }
      } catch (e) { /* uden gnister */ }
    });
    return s;
  };

  const flag = (x, y, v) => `<g transform="translate(${x} ${y}) rotate(${v})"><path d="M0 0V-22" stroke="#e9d9b0" stroke-width="1.3"/><path d="M0 -22h15v10h-15Z" fill="#d3263a"/><path d="M5 -22v10M0 -17h15" stroke="#fff" stroke-width="2"/></g>`;
  const glas = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-4.6 -34h9.2l-1.7 17q-2.9 4 -5.8 0Z" fill="#fdf6df" opacity=".35"/><path d="M-4.2 -29h8.4l-1.3 12q-2.9 4 -5.8 0Z" fill="#ffd36b"/><path d="M0 -14V-1.5M-5 -1h10" stroke="#eef2ff" stroke-width="1.5"/><circle cx="-1" cy="-20" r=".8" fill="#fff"/><circle cx="1.3" cy="-24" r=".8" fill="#fff"/></g>`;
  const raketflaske = (x, y, v, c1, c2) => `<g transform="translate(${x} ${y}) rotate(${v})"><path d="M0 -22V-96" stroke="#c9a877" stroke-width="2.4"/><path d="M-6 -96h12v-34h-12Z" fill="${c1}"/><path d="M-6 -104h12v-6h-12ZM-6 -118h12v-6h-12Z" fill="${c2}"/><path d="M-8 -130h16L0 -147Z" fill="${c2}"/><path d="M-9 0V-24q0 -8 5.5 -12V-50h7V-36q5.5 4 5.5 12V0Z" fill="#2f6b52" opacity=".95"/><path d="M-6 -4V-22" stroke="#9fe0c0" stroke-width="1.8" opacity=".6"/><path d="M-9 -8h18v-10h-18Z" fill="#e9dfc6"/><ellipse cy="1" rx="15" ry="4" fill="#dbe5fb"/></g>`;

  const tegnNytår = () => {
    frø = 11;
    lys.length = 0;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs>
<linearGradient id="himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05051a"/><stop offset=".36" stop-color="#121139"/><stop offset=".6" stop-color="#2a2059"/><stop offset=".76" stop-color="#55356f"/><stop offset=".84" stop-color="#8a4f7c"/></linearGradient>
<radialGradient id="glød"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".75"/><stop offset=".45" stop-color="#ffb55a" stop-opacity=".25"/><stop offset="1" stop-color="#ffb55a" stop-opacity="0"/></radialGradient>
<radialGradient id="røg"><stop offset="0" stop-color="#b9a4dd" stop-opacity=".2"/><stop offset="1" stop-color="#b9a4dd" stop-opacity="0"/></radialGradient>
<linearGradient id="rude" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe7a6"/><stop offset="1" stop-color="#ffa63f"/></linearGradient>
<linearGradient id="mur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f7a9c"/><stop offset="1" stop-color="#b9a7b0"/></linearGradient>
<linearGradient id="sne1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a70b0"/><stop offset="1" stop-color="#464d8a"/></linearGradient>
<linearGradient id="sne2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a3aede"/><stop offset="1" stop-color="#5f6caa"/></linearGradient>
<linearGradient id="sne3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ccd5f5"/><stop offset="1" stop-color="#7582bd"/></linearGradient>
<linearGradient id="sølv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8f98b8"/><stop offset=".4" stop-color="#f2f5ff"/><stop offset="1" stop-color="#7f88aa"/></linearGradient>
<linearGradient id="dug" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf6ff"/><stop offset="1" stop-color="#a79cce"/></linearGradient>
<filter id="sløret" x="-60%" y="-40%" width="220%" height="180%"><feGaussianBlur stdDeviation="9"/></filter>
</defs><rect width="${W}" height="${H}" fill="url(#himmel)"/>`;
    for (let i = 0; i < 120; i++) {
      const y = rnd(0, 440);
      s += `<circle cx="${n(rnd(W))}" cy="${n(y)}" r="${n(rnd(0.5, 1.6))}" fill="#fff" opacity="${n(rnd(0.2, 0.8) * (1 - y / 620))}"/>`;
    }
    // røg og fjernt fyrværkeri over nabobyerne
    for (const [x, y, rx, ry] of [[300, 330, 260, 90], [820, 300, 300, 110], [1330, 350, 280, 95], [560, 440, 220, 60], [1100, 450, 240, 60]]) s += `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#røg)"/>`;
    for (const [x, y, k, b] of [[150, 470, 0.24, 2], [262, 520, 0.15, 3], [1085, 505, 0.16, 6], [1475, 440, 0.26, 4], [1392, 505, 0.15, 0]]) {
      const [slags, c1, c2] = BRAG[b];
      s += `<g transform="translate(${n(x - 200 * k)} ${n(y - 200 * k)}) scale(${k})" fill="none" stroke-linecap="round" opacity=".7">${brag[slags](c1, c2)}</g>`;
    }
    s += årstal(nytÅr(), 634, 178, 1.12);
    s += `<path d="M0 640Q200 560 430 610T820 600T1210 585T1600 625V900H0Z" fill="#3f4384"/>`;
    for (let x = 10; x < W; x += rnd(20, 40)) s += gran(x, 640 + rnd(-12, 14), rnd(46, 88), 2);
    s += kirke();
    // tårnuret er blevet midnat
    s += `<circle cx="1257" cy="584" r="11" fill="#fff3cf" stroke="#c79a4a" stroke-width="2.2"/><path d="M1257 585V576M1256 585V579" stroke="#2a2040" stroke-width="1.8" stroke-linecap="round"/>`;
    s += `<path d="M0 690Q260 610 520 660T980 650T1330 625T1600 665V900H0Z" fill="url(#sne1)"/>`;
    for (const [x, y, h] of [[40, 705, 165], [120, 690, 130], [205, 700, 185], [470, 682, 120], [1085, 672, 135], [1160, 664, 105], [1440, 668, 150], [1530, 690, 190], [1585, 680, 140]]) s += gran(x, y, h, 1);
    s += gård();
    s += `<path d="M0 760Q240 690 560 716T1040 712T1600 742V900H0Z" fill="url(#sne2)"/>`;
    s += hus();
    // vinduer med nytårsgæster
    const gæst = (x, y, hat, løft) => `<g transform="translate(${x} ${y})" fill="#3a1f3f"><circle cy="-15" r="5.2"/><path d="M-8 0q0 -10 8 -10t8 10Z"/><path d="M-4.5 -18.5h9L0 -29Z" fill="${hat}"/><path d="M${løft * 6} -7L${løft * 12} -17" stroke="#3a1f3f" stroke-width="2.4"/><path d="M${løft * 12 - 1.8} -23h3.6l-.8 6h-2Z" fill="#fff3c4"/></g>`;
    s += vindue(840, 534, 26, 26, true, '#7d55b0') + vindue(746, 638, 50, 46, false, '#7d55b0') + vindue(908, 638, 50, 46, false, '#7d55b0');
    s += gæst(760, 684, '#c23a78', 1) + gæst(784, 684, '#2f9aa0', -1) + gæst(922, 684, '#2f9aa0', 1) + gæst(946, 684, '#c23a78', -1);
    s += `<rect x="830" y="640" width="46" height="90" fill="#f4efe6"/><rect x="835" y="645" width="36" height="85" fill="#3a2360"/><rect x="841" y="652" width="24" height="16" fill="url(#rude)"/><path d="M853 676l3.5 8 8.5 .8 -6.5 5.7 2 8.5 -7.5 -4.6 -7.5 4.6 2 -8.5 -6.5 -5.7 8.5 -.8Z" fill="#ffd98a"/><circle cx="866" cy="706" r="1.8" fill="#ffd27a"/><path d="M822 730h62v8h-62Z" fill="#c3cdf0"/>`;
    for (let i = 0; i <= 10; i++) lys.push([708 + i * 29, 614 + (i % 2 ? 6 : 2), 5, NYTÅRSLYS[i % 6]]);
    s += `<path d="M826 738Q800 790 700 900H900Q880 800 882 738Z" fill="#7f8cc4" opacity=".75"/>`;
    // bord med kransekage, champagne og glas
    s += `<ellipse cx="640" cy="752" rx="150" ry="28" fill="url(#glød)" opacity=".9"/><path d="M556 676H724L734 752Q640 764 546 752Z" fill="url(#dug)"/><path d="M556 676q14 24 28 0q14 24 28 0q14 24 28 0q14 24 28 0q14 24 28 0q14 24 28 0Z" fill="#e8b95c"/><ellipse cx="640" cy="676" rx="85" ry="9" fill="#fff"/>`;
    s += `<ellipse cx="648" cy="674" rx="42" ry="6" fill="url(#sølv)"/>`;
    for (let i = 0; i < 11; i++) {
      const b = 35 - i * 2.75, y = 667 - i * 10;
      let is = `M${n(648 - b)} ${y - 2}`;
      for (let k = 1; k <= 8; k++) is += `L${n(648 - b + (k * b) / 4)} ${n(y + (k % 2 ? 3.6 : -2.4))}`;
      s += `<rect x="${n(648 - b - 2)}" y="${y - 6}" width="${n(b * 2 + 4)}" height="12" rx="6" fill="#c98540"/><rect x="${n(648 - b - 2)}" y="${y - 6}" width="${n(b * 2 + 4)}" height="6.5" rx="3.2" fill="#e6ad63"/><path d="${is}" fill="none" stroke="#fff" stroke-width="1.7" stroke-linejoin="round"/>`;
    }
    s += flag(648, 562, 0) + flag(623, 634, -28) + flag(671, 622, 26) + flag(633, 596, -18) + flag(661, 588, 20);
    s += `<g transform="translate(584 676)"><g transform="rotate(-14 0 -20)"><path d="M-8 -18V-46q0 -9 4.5 -14V-80h7V-60q4.5 5 4.5 14V-18Z" fill="#1f5a40"/><path d="M-4.5 -66V-82q4.5 -4 9 0V-66Z" fill="#e8b95c"/><path d="M-8 -30h16v-12h-16Z" fill="#fff1c9"/></g><path d="M-17 -34H17L13 0H-13Z" fill="url(#sølv)"/><path d="M-18 -36h36v5h-36Z" fill="#eef2ff"/><circle cx="-18" cy="-24" r="4" fill="none" stroke="#dfe5fa" stroke-width="2"/><circle cx="18" cy="-24" r="4" fill="none" stroke="#dfe5fa" stroke-width="2"/></g>`;
    s += glas(697, 678) + glas(712, 676) + glas(606, 681);
    // snemand med festhat, sikkerhedsbriller og stjernekaster
    s += `<g transform="translate(1052 742)"><ellipse cx="0" cy="8" rx="42" ry="8" fill="#5b67a6" opacity=".6"/><circle cy="-22" r="30" fill="#d3dcf8"/><circle cy="-66" r="21" fill="#e3e9fc"/><circle cy="-97" r="15" fill="#f1f4ff"/><path d="M-16 -84q16 9 32 0v7q-16 9 -32 0Z" fill="#22939a"/><path d="M6 -78l9 22h-9l-6 -20Z" fill="#1b787f"/><path d="M-15 -101H15" stroke="#e08a2c" stroke-width="2.6"/><rect x="-11.5" y="-106" width="10.5" height="9" rx="3" fill="#cfeff5" stroke="#e08a2c" stroke-width="1.7"/><rect x="1" y="-106" width="10.5" height="9" rx="3" fill="#cfeff5" stroke="#e08a2c" stroke-width="1.7"/><circle cx="-5.5" cy="-101.5" r="1.9" fill="#1c1c28"/><circle cx="6" cy="-101.5" r="1.9" fill="#1c1c28"/><path d="M0 -96l14 3l-14 2Z" fill="#ff8a3c"/><path d="M-6 -89q6 5 11 0" fill="none" stroke="#1c1c28" stroke-width="1.5" stroke-linecap="round"/><path d="M-12 -108Q0 -114 12 -108L2 -145Z" fill="#c8407e"/><path d="M-9.5 -116Q1 -121 10 -115L8.5 -120Q0 -125 -7.5 -121ZM-5.5 -128Q1 -131 6.6 -127.5L5 -133Q0 -136 -4 -133Z" fill="#ffd98a"/><circle cx="2" cy="-146" r="4.5" fill="#fff6df"/><circle cy="-64" r="2" fill="#1c1c28"/><circle cy="-55" r="2" fill="#1c1c28"/><path d="M-20 -70l-22 12M20 -70l23 -15" stroke="#3a2624" stroke-width="3" stroke-linecap="round"/><path d="M43 -84L58 -118" stroke="#c9cfe6" stroke-width="1.7"/></g>`;
    s += gran(1190, 762, 225, 0) + gran(1465, 780, 290, 0) + gran(440, 770, 235, 0) + gran(275, 785, 300, 0);
    s += `<path d="M0 815Q300 770 640 812Q720 822 790 824Q900 822 990 806Q1300 772 1600 818V900H0Z" fill="url(#sne3)"/>`;
    s += stakit(20, 660, '#caa04e', NYTÅRSLYS) + stakit(980, 1590, '#caa04e', NYTÅRSLYS);
    s += `<path d="M0 872Q360 846 800 878T1600 866V900H0Z" fill="#c1ccf0"/>`;
    // raketter i flasker og et batteri, klar i sneen
    s += raketflaske(716, 862, -7, '#c8407e', '#ffd98a') + raketflaske(756, 872, 5, '#2b8f97', '#fff1c9') + raketflaske(676, 878, -3, '#6b45b5', '#ffd98a');
    s += `<g transform="translate(925 868)"><path d="M-34 0V-34H34V0Z" fill="#3a2360"/><path d="M-34 -34H34V-28H-34Z" fill="#ffd98a"/><path d="M-26 -34v-6h8v6ZM-10 -34v-6h8v6ZM6 -34v-6h8v6ZM20 -34v-6h8v6Z" fill="#c8407e"/><path d="M0 -25l2.6 6.3 6.8 .5 -5.2 4.4 1.7 6.6 -5.9 -3.6 -5.9 3.6 1.7 -6.6 -5.2 -4.4 6.8 -.5Z" fill="#62e0e4"/><ellipse cy="1" rx="42" ry="5" fill="#dbe5fb"/></g>`;
    for (const [x, y, r, f] of lys) if (y > 420) s += `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r * 0.8)}" fill="${f}"/>`;
    return s + '</svg>';
  };

  const fontæne = () => {
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240"><g fill="none" stroke-linecap="round">`;
    for (let i = 0; i < 26; i++) {
      const v = rnd(-1, 1), h = rnd(120, 225) * (1 - Math.abs(v) * 0.35), x = 100 + v * 88;
      const d = `M100 238Q${n(100 + v * 30)} ${n(238 - h * 1.15)} ${n(x)} ${n(238 - h * 0.62)}`;
      s += `<path d="${d}" stroke="#ffb95e" stroke-width="4" opacity=".14"/><path d="${d}" stroke="${i % 4 ? GULD : '#fff'}" stroke-width="1.9" stroke-dasharray=".1 ${n(rnd(5, 9))}"/>`;
    }
    return url(s + '</g></svg>');
  };
  const gnist = () => {
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><circle cx="60" cy="60" r="16" fill="#ffdf9c" opacity=".5"/><g stroke="#fff3c8" stroke-linecap="round">`;
    for (let i = 0; i < 22; i++) {
      const a = (i * 2 * Math.PI) / 22 + rnd(-0.1, 0.1), r = rnd(26, 56);
      s += `<path d="M${n(60 + Math.cos(a) * 6)} ${n(60 + Math.sin(a) * 6)}L${n(60 + Math.cos(a) * r)} ${n(60 + Math.sin(a) * r)}" stroke-width="${i % 2 ? 1.2 : 2}"/>`;
    }
    return url(s + '</g><circle cx="60" cy="60" r="6" fill="#fff"/></svg>');
  };
  const drysTern = (t, antal, konfetti, styrke) => {
    let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${t}">`;
    for (let i = 0; i < antal; i++) {
      const x = n(rnd(14, t - 14)), y = n(rnd(14, t - 14)), f = [GULD, PINK, TYRKIS, HVID, LILLA][i % 5];
      if (!konfetti) { const r = rnd(0.8, 1.9); s += `<circle cx="${x}" cy="${y}" r="${n(r * 2.4)}" fill="#ffb95e" opacity="${n(styrke * 0.25)}"/><circle cx="${x}" cy="${y}" r="${n(r)}" fill="#ffe3a6" opacity="${styrke}"/>`; }
      else if (i % 3 === 2) s += `<path transform="translate(${x} ${y}) rotate(${n(rnd(360))})" d="M-7 0q2.5 -6 5 0t5 0t5 0" fill="none" stroke="${f}" stroke-width="2" stroke-linecap="round" opacity="${styrke}"/>`;
      else s += `<rect transform="translate(${x} ${y}) rotate(${n(rnd(360))})" x="-4" y="-2" width="8" height="4" rx=".8" fill="${f}" opacity="${styrke}"/>`;
    }
    return url(s + '</svg>');
  };

  // Guirlande med stjerner, spejlkugler og serpentiner under toplinjen
  const guirlande = (glimt) => {
    let s = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="26">`;
    const stjerne = (x, y, r) => {
      let p = '';
      for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.45 : r; p += `${n(x + Math.cos(a) * q)},${n(y + Math.sin(a) * q)} `; }
      return p;
    };
    if (!glimt) {
      s += `<g fill="none" stroke-linecap="round" stroke-width="2.2"><path d="M22 4q7 3 0 6t0 6t0 6" stroke="${PINK}"/><path d="M98 4q-7 3 0 6t0 6t0 5" stroke="${TYRKIS}"/><path d="M142 4q7 3 0 6t0 6t0 6" stroke="${LILLA}"/><path d="M218 4q-7 3 0 6t0 6t0 5" stroke="${PINK}"/></g>`;
      s += `<path d="M0 0Q30 11 60 3T120 0Q150 11 180 3T240 0" fill="none" stroke="#caa04e" stroke-width="2"/>`;
      s += `<polygon points="${stjerne(42, 14, 7)}" fill="${GULD}"/><polygon points="${stjerne(162, 14, 7)}" fill="${HVID}"/><polygon points="${stjerne(120, 9, 5)}" fill="${GULD}"/><polygon points="${stjerne(5, 9, 4.6)}" fill="${GULD}"/>`;
      for (const x of [74, 194]) s += `<path d="M${x} 1v5" stroke="#caa04e" stroke-width="1.2"/><circle cx="${x}" cy="13" r="7" fill="#b7c0dd"/><path d="M${x - 6.7} 11h13.4M${x - 6.7} 15h13.4M${x - 3} 6.7v12.6M${x + 3} 6.7v12.6" stroke="#6f7aa3" stroke-width=".8"/><path d="M${x - 5} 7.5h3.5v3h-3.5Z" fill="#fff"/><path d="M${x + 0.5} 15.5h2v2.5h-2Z" fill="${x === 74 ? PINK : TYRKIS}"/>`;
    } else {
      for (const [x, y, c] of [[42, 14, GULD], [74, 12, HVID], [162, 14, HVID], [194, 12, GULD]]) s += `<circle cx="${x}" cy="${y}" r="10" fill="${c}" opacity=".32"/><path d="M${x} ${y - 7}V${y + 7}M${x - 7} ${y}H${x + 7}" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".9"/>`;
    }
    return url(s + '</svg>');
  };

  const NYTÅRSFARVER = () => `:root{
--jul-on:transparent;--jul-vis:block;--jul-kaede:${guirlande(false)};--jul-glimt:${guirlande(true)};--jul-skygge:0 1px 3px rgba(6,3,20,.95),0 0 12px rgba(6,3,20,.75);--jul-top:"🎆 ";--jul-soeg:rgba(20,13,42,.9);--jul-rod:#2a1450;
--primary-color:#f2d48b!important;--rgb-primary-color:242,212,139!important;--accent-color:#ff6fb0!important;--rgb-accent-color:255,111,176!important;--text-primary-color:#231338!important;--text-accent-color:#231338!important;
--primary-text-color:#f8f4ff!important;--rgb-primary-text-color:248,244,255!important;--secondary-text-color:#c9c0e0!important;--rgb-secondary-text-color:201,192,224!important;
--primary-background-color:#120d2a!important;--rgb-primary-background-color:18,13,42!important;--secondary-background-color:#221a45!important;--card-background-color:#1a1338!important;--rgb-card-background-color:26,19,56!important;--clear-background-color:#120d2a!important;
--ha-card-background:rgba(20,14,44,.82)!important;--ha-card-border-color:rgba(242,212,139,.24)!important;--divider-color:rgba(248,244,255,.14)!important;--outline-color:rgba(248,244,255,.18)!important;
--state-icon-color:#c4b4f0!important;--state-inactive-color:#a095c4!important;
--app-header-background-color:#2a1450!important;--app-header-text-color:#fff3dc!important;--app-header-border-bottom:none!important;--app-header-selection-bar-color:#f2d48b!important;--app-header-edit-background-color:#3d2a5c!important;
--sidebar-background-color:rgba(14,9,32,.88)!important;--sidebar-text-color:#f8f4ff!important;--sidebar-icon-color:#cfb983!important;--sidebar-selected-text-color:#ffe3a6!important;--sidebar-selected-icon-color:#ffe3a6!important;--sidebar-menu-button-background-color:#2a1450!important;--sidebar-menu-button-text-color:#fff3dc!important;
--ha-color-primary-05:#1c1708;--ha-color-primary-10:#31280f;--ha-color-primary-20:#574819;--ha-color-primary-30:#846d2a;--ha-color-primary-40:#b8993f;--ha-color-primary-50:#d8b963;--ha-color-primary-60:#f2d48b;--ha-color-primary-70:#f6e0a8;--ha-color-primary-80:#faebc6;--ha-color-primary-90:#fdf5e3;--ha-color-primary-95:#fefaf1}
@media (max-width:870px){:root{--sidebar-background-color:#130c2c!important}}`;

  const NYTÅRSSTIL = () => `#jul-bag{background:#05051a!important}
.nyt-r{position:absolute;transform:translate(-50%,-50%)}
.nyt-r>*{position:absolute;display:block;opacity:0;animation:var(--d) linear var(--v) infinite}
.nyt-r>s{left:calc(50% - 1.5px);top:50%;width:3px;height:30%;border-radius:3px;background:linear-gradient(#fff6df,rgba(255,200,115,.6) 30%,transparent);animation-name:nyt-op}
.nyt-r>u{inset:-75%;background:radial-gradient(closest-side,var(--c),transparent);animation-name:nyt-skaer}
.nyt-r>em{inset:0;background:center/100% 100% no-repeat;animation-name:nyt-brag}
${BRAG.map((b, i) => `.nyt-r.b${i}>em{background-image:${bragSvg(b)}}.nyt-r.b${i}{--c:${b[1] === HVID ? '#ffd98a4d' : b[1] + '66'}}`).join('')}
@keyframes nyt-op{0%{transform:translateY(430%);opacity:0;animation-timing-function:cubic-bezier(.2,.7,.5,1)}2%{opacity:.9}13%{transform:translateY(0);opacity:.9}15%,100%{transform:translateY(0);opacity:0}}
@keyframes nyt-brag{0%,12.9%{transform:scale(.04);opacity:0}13%{transform:scale(.04);opacity:1;animation-timing-function:cubic-bezier(.08,.75,.25,1)}32%{transform:scale(1);opacity:1;animation-timing-function:ease-in}56%,100%{transform:translateY(7%) scale(1.06);opacity:0}}
@keyframes nyt-skaer{0%,12.9%{opacity:0}15%{opacity:1}42%,100%{opacity:0}}
.nyt-font{position:absolute;left:57.8%;top:92.2%;width:9%;height:20%;transform:translate(-50%,-100%);background:var(--b) center bottom/100% 100% no-repeat;transform-origin:50% 100%;animation:nyt-font .9s steps(5) infinite alternate}
@keyframes nyt-font{from{transform:translate(-50%,-100%) scale(.9,.84);opacity:.75}to{transform:translate(-50%,-100%) scale(1.04,1);opacity:1}}
.nyt-gnist{position:absolute;left:69.4%;top:69.3%;width:4.4%;height:7.8%;margin:-3.9% 0 0 -2.2%;background:var(--b) center/100% 100% no-repeat;animation:nyt-gnist .8s steps(7) infinite}
@keyframes nyt-gnist{0%{transform:rotate(0) scale(.85)}50%{transform:rotate(120deg) scale(1.1)}100%{transform:rotate(290deg) scale(.9)}}
@media (prefers-reduced-motion:reduce){.nyt-r>*,.nyt-font,.nyt-gnist{animation:none}.nyt-r>em{opacity:.85}.nyt-r>u{opacity:.4}}`;

  // En raket: stiger, springer og vælger et nyt sted og en ny farve til næste gang
  const raket = (vært, felt, felter, tid, mål) => {
    const r = document.createElement('div');
    const nyPlads = () => {
      const synlig = mål ? 1 : Math.min(1, innerWidth / Math.max(1, innerHeight * 1.7778)); // telefoner ser kun midten
      const b = Math.floor(Math.random() * BRAG.length), stor = 15 + Math.random() * 13;
      const x = 50 + ((felt + 0.15 + Math.random() * 0.7) / felter - 0.5) * 100 * synlig;
      r.className = `nyt-r b${b}`;
      r.style.left = `${x.toFixed(1)}%`;
      r.style.top = `${(12 + Math.random() * 32).toFixed(1)}%`;
      r.style.width = mål ? `${(stor * 1.5).toFixed(1)}vmax` : `${stor.toFixed(1)}%`;
      r.style.height = mål ? `${(stor * 1.5).toFixed(1)}vmax` : `${((stor * W) / H).toFixed(1)}%`;
    };
    nyPlads();
    r.style.setProperty('--d', `${tid.toFixed(1)}s`);
    r.style.setProperty('--v', `-${(((felt * 0.618) % 1) * tid).toFixed(1)}s`);
    const b = document.createElement('em');
    b.addEventListener('animationiteration', nyPlads);
    r.append(document.createElement('s'));
    if (!LET) r.append(document.createElement('u'));
    r.append(b);
    vært.append(r);
  };

  // ---------- Farver på hele Home Assistant ----------
  const årstid = (d = new Date()) => ['vinter', 'forår', 'sommer', 'efterår'][Math.floor(((d.getMonth() + 1) % 12) / 3)];
  let Å = null; // årstidsmodulet, når det er hentet
  const byg = (valg) => {
    const [tema, navn] = valg.split(':');
    const nytår = tema === 'nytår', jul = tema === 'jul';
    const tid = nytår || jul ? null : tema === 'fødselsdag' ? årstid() : tema;
    const css = `${tid ? Å.farver(tema) : nytår ? NYTÅRSFARVER() : JULEFARVER()}
#jul-bag,#jul-for{position:fixed;inset:0;overflow:hidden;pointer-events:none;contain:strict}
#jul-bag{z-index:-1;background:#0b1130}#jul-for{z-index:9000}
#jul-scene{position:absolute;bottom:0;left:50%;width:max(100vw,177.78vh);height:max(56.25vw,100vh);transform:translateX(-50%);background-size:100% 100%;background-repeat:no-repeat}
#jul-scene i{position:absolute;border-radius:50%;transform:translate(-50%,-50%);animation:jul-blink 3s ease-in-out infinite alternate}
#jul-scene b{position:absolute;left:57.5%;top:52%;width:3%;height:5%;border-radius:50%;background:radial-gradient(closest-side,rgba(214,222,246,.5),rgba(214,222,246,0));animation:jul-roeg 9s linear infinite;opacity:0}
.jul-vind{position:absolute;inset:0;animation:jul-vind 9s ease-in-out infinite alternate}
.jul-sne{position:absolute;left:-60px;right:-60px;bottom:0;top:calc(-1 * var(--t));animation:jul-fald linear infinite;will-change:transform}
@keyframes jul-fald{to{transform:translate3d(0,var(--t),0)}}
@keyframes jul-vind{from{transform:translate3d(-24px,0,0)}to{transform:translate3d(24px,0,0)}}
@keyframes jul-blink{0%,20%{opacity:.25}100%{opacity:1}}
@keyframes jul-roeg{0%{transform:translate(0,0) scale(.5);opacity:0}15%{opacity:.8}100%{transform:translate(150%,-420%) scale(3.2);opacity:0}}
@media (prefers-reduced-motion:reduce){#jul-scene i,#jul-scene b,.jul-vind,.jul-sne{animation:none}}${tid ? Å.stil() : nytår ? NYTÅRSSTIL() : ''}`;
    const stil = document.createElement('style');
    stil.id = 'jul-stil';
    stil.textContent = css;

    const bag = document.createElement('div');
    bag.id = 'jul-bag';
    const scene = document.createElement('div');
    scene.id = 'jul-scene';
    scene.style.backgroundImage = url(tid ? Å.tegn(tid, navn) : nytår ? tegnNytår() : tegnJul());
    lys.forEach(([x, y, r, f], i) => {
      if (i % 2 && r < 6.5 && y > 800) return; // hvert andet lys på stakittet står stille
      if (LET && i % 4) return;
      const el = document.createElement('i');
      const d = (r * 7 * 100) / W;
      el.style.cssText = `left:${n((x * 1000) / W) / 10}%;top:${n((y * 1000) / H) / 10}%;width:${d.toFixed(2)}%;height:${((d * W) / H).toFixed(2)}%;background:radial-gradient(closest-side,${f},${f}55 35%,transparent);animation-duration:${n(rnd(1.6, 3.6))}s;animation-delay:-${n(rnd(0, 4))}s`;
      scene.append(el);
    });
    for (let i = 0; i < (LET || nytår || tid === 'forår' || tid === 'sommer' ? 0 : 3); i++) {
      const el = document.createElement('b');
      el.style.animationDelay = `-${i * 3}s`;
      scene.append(el);
    }
    bag.append(scene);
    const fald = (vært, t, billede, tid) => {
      const v = document.createElement('div');
      v.className = 'jul-vind';
      v.style.animationDuration = `${n(rnd(7, 12))}s`;
      const l = document.createElement('div');
      l.className = 'jul-sne';
      l.style.cssText = `--t:${t}px;background-image:${billede()};animation-duration:${tid}s`;
      v.append(l);
      vært.append(v);
    };
    const sne = (vært, t, antal, r1, r2, styrke, tid) => fald(vært, t, () => sneTern(t, antal, r1, r2, styrke), tid);
    const foran = document.createElement('div');
    foran.id = 'jul-for';
    if (tid) {
      Å.liv(scene, tid, navn);
      if (tid === 'forår' && !navn) fald(bag, 640, () => Å.drys('kronblade', 640, 9, 0.9), 34);
      if (tid === 'efterår') {
        fald(bag, 560, () => Å.drys('blade', 560, 7, 0.95), 24);
        if (!LET) fald(foran, 900, () => Å.drys('blade', 900, 3, 0.8), 34);
      }
      if (tid === 'vinter') {
        if (!LET) sne(bag, 420, 14, 1.2, 2.2, 0.8, 20);
        sne(bag, 640, 8, 2.2, 3.6, 0.9, 20);
        if (!LET && !navn) sne(foran, 760, 4, 1.6, 2.8, 0.55, 26);
      }
      if (navn) fald(foran, 760, () => drysTern(760, 8, true, 0.85), 26);
      return [stil, bag, foran];
    }
    if (nytår) {
      const himmel = LET ? 3 : innerWidth < 700 ? 4 : 6;
      for (let i = 0; i < himmel; i++) raket(scene, i, himmel, 7.5 + ((i * 1.7) % 4));
      for (const [klasse, billede] of [['nyt-font', fontæne()], ['nyt-gnist', gnist()]]) {
        const el = document.createElement('div');
        el.className = klasse;
        el.style.setProperty('--b', billede);
        scene.append(el);
      }
      if (!LET) fald(bag, 420, () => drysTern(420, 11, false, 0.75), 22);
      fald(bag, 640, () => drysTern(640, 8, false, 0.85), 24);
      fald(foran, 760, () => drysTern(760, 8, true, 0.75), 26);
      return [stil, bag, foran];
    }
    if (!LET) sne(bag, 280, 16, 0.7, 1.4, 0.6, 15);
    sne(bag, 420, 14, 1.3, 2.3, 0.8, 14);
    sne(bag, 640, 9, 2.4, 3.8, 0.85, 14);
    sne(foran, 760, 6, 1.6, 3, 0.6, 19);
    return [stil, bag, foran];
  };

  // ---------- Ret de dele af Home Assistant, der har deres egen baggrund ----------
  const kæde = (sel, z = 3) => `${sel}{overflow:visible}${sel}::before,${sel}::after{content:"";display:var(--jul-vis,none);position:absolute;left:0;right:0;top:100%;height:26px;background:var(--jul-kaede) repeat-x 0 0;pointer-events:none;z-index:${z}}${sel}::after{background-image:var(--jul-glimt);animation:jul-kaede 2.6s ease-in-out infinite alternate}@keyframes jul-kaede{from{opacity:.1}to{opacity:1}}@media (prefers-reduced-motion:reduce){${sel}::after{animation:none}}`;
  const RET = {
    'home-assistant-main': `partial-panel-resolver::before{background:var(--jul-on,var(--lovelace-background,var(--ha-panel-background,var(--primary-background-color))))!important}`,
    'hui-view-background': `:host{background:var(--jul-on,var(--view-background,var(--lovelace-background,var(--ha-panel-background,var(--primary-background-color)))))!important}`,
    'hui-root': kæde('.header'),
    'ha-top-app-bar-fixed': kæde('header.top-app-bar'),
    'ha-two-pane-top-app-bar-fixed': kæde('header.top-app-bar'),
    'hass-subpage': `.toolbar{position:relative;z-index:3;background-color:var(--jul-rod,var(--app-header-background-color))!important}` + kæde('.toolbar'),
    'hass-tabs-subpage': `.toolbar{position:relative;z-index:3;background-color:var(--jul-rod,var(--sidebar-background-color))!important}` + kæde('.toolbar'),
    'ha-config-integrations-dashboard': `.search{background-color:var(--jul-soeg,var(--primary-background-color))!important}`,
    'ha-config-logs': `.toolbar{background-color:var(--jul-soeg,var(--primary-background-color))!important}`,
    'ha-sidebar': `.title::before{content:var(--jul-top,none)}`,
    'hui-heading-card': `:host{text-shadow:var(--jul-skygge,none)}`,
    'hui-markdown-card': `ha-card.text-only{text-shadow:var(--jul-skygge,none)}`,
  };
  const ark = (css) => {
    const a = new CSSStyleSheet();
    a.replaceSync(css);
    return a;
  };
  const findAlle = (tag, rod = document, ud = []) => {
    for (const el of rod.querySelectorAll('*')) {
      if (el.localName === tag) ud.push(el);
      if (el.shadowRoot) findAlle(tag, el.shadowRoot, ud);
    }
    return ud;
  };
  for (const [tag, css] of Object.entries(RET)) {
    customElements.whenDefined(tag).then(() => {
      try {
        const a = ark(css), klasse = customElements.get(tag);
        if (Array.isArray(klasse.elementStyles)) klasse.elementStyles = [...klasse.elementStyles, a];
        for (const el of findAlle(tag)) if (el.shadowRoot) el.shadowRoot.adoptedStyleSheets = [...el.shadowRoot.adoptedStyleSheets, a];
      } catch (e) { console.warn('Julestemning:', tag, e); }
    });
  }

  // ---------- Tænd og sluk ----------
  const ha = document.querySelector('home-assistant');
  const mørk = matchMedia('(prefers-color-scheme: dark)');
  let dele = null, vist = null, originalt = null, midnat = null;
  const iDag = (d = new Date()) => {
    const dag = (d.getMonth() + 1) * 100 + d.getDate();
    const s = SÆSONER.find(([, fra, til]) => dag >= fra && dag <= til);
    return s ? s[0] : null;
  };
  // Datoen huskes, så temaet ikke hopper, hvis en sensor er væk under en genstart
  const huskedeDage = {};
  const fødselar = () => {
    const nu = new Date(), st = (ha && ha.hass && ha.hass.states) || {};
    for (const id of Object.keys(st)) {
      if (!id.startsWith(FØDSELSDAGE) || !/^\d+$/.test(st[id].state)) continue;
      const d = new Date(nu.getFullYear(), nu.getMonth(), nu.getDate() + Number(st[id].state));
      huskedeDage[id] = [d.getMonth(), d.getDate(), String(st[id].attributes.friendly_name || '').replace(/^Fødselsdag\s+/i, '')];
    }
    const navne = Object.values(huskedeDage).filter(([m, d]) => m === nu.getMonth() && d === nu.getDate()).map(([, , navn]) => navn);
    return navne.length ? `fødselsdag:${navne.join(' - ')}` : null;
  };
  const erNat = () => {
    try { const t = localStorage.getItem('fest-nat'); if (t) return t === '1'; } catch (e) { /* ingen prøve */ }
    const sol = ha && ha.hass && ha.hass.states['sun.sun'];
    return !!sol && sol.state === 'below_horizon';
  };
  // Se et tema uden for sæsonen på kun denne skærm: localStorage.setItem('fest-test', 'sommer') eller fx 'fødselsdag:Navn'.
  // 'fest-nat' sat til '1' eller '0' viser aften eller dag.
  const prøve = () => { try { const t = localStorage.getItem('fest-test'); return t && (SÆSONER.some(([navn]) => navn === t) || /^fødselsdag:./.test(t)) ? t : null; } catch (e) { return null; } };
  // De første fem minutter af det nye år springer der også raketter hen over skærmen
  const midnatsshow = () => {
    const d = new Date();
    const nu = vist === 'nytår' && d.getMonth() === 0 && d.getDate() === 1 && d.getHours() === 0 && d.getMinutes() < 5;
    if (nu && !midnat) {
      midnat = document.createElement('div');
      midnat.style.cssText = 'position:absolute;inset:0';
      const antal = LET ? 2 : 5;
      for (let i = 0; i < antal; i++) raket(midnat, i, antal, 4.5 + i * 0.6, true);
      dele[2].append(midnat);
    } else if (!nu && midnat) {
      midnat.remove();
      midnat = null;
    }
  };
  const mørktTema = (på) => {
    // Kun på skærmen. Brugerens eget temavalg bliver ikke gemt om.
    try {
      if (!originalt) originalt = ha._applyTheme;
      const kør = (d) => {
        const valgt = ha.hass.selectedTheme;
        if (d && valgt && valgt.dark === false) ha.hass.selectedTheme = { ...valgt, dark: true };
        originalt.call(ha, d);
        if (valgt) ha.hass.selectedTheme = valgt;
      };
      if (på) { ha._applyTheme = () => kør(true); ha._applyTheme(); }
      else { delete ha._applyTheme; ha._applyTheme(mørk.matches); }
    } catch (e) { console.warn('Julestemning: tema', e); }
  };
  const side = () => {
    if (dele) document.documentElement.style.setProperty('--jul-on', vist === 'jul' && BEHOLD_BILLEDE.includes(location.pathname) ? 'initial' : 'transparent');
  };
  const tjek = () => {
    const kontakt = ha && ha.hass && ha.hass.states[KONTAKT];
    const tema = kontakt && kontakt.state === 'off' ? null : prøve() || fødselar() || iDag();
    if (tema && tema !== 'jul' && tema !== 'nytår' && !Å) {
      if (!window.__aarstider) return; // kommer om et øjeblik, se 'aarstider-klar'
      Å = window.__aarstider({ W, H, LET, n, rnd, startfrø: (v) => { frø = v; }, lys, url, gran, vindue, kirke, gård, hus, stakit, flag });
    }
    if (tema !== vist) {
      const før = vist;
      if (dele) dele.forEach((d) => d.remove());
      dele = midnat = null;
      vist = tema;
      if (tema) {
        dele = byg(tema);
        document.head.append(dele[0]);
        document.body.prepend(dele[1]);
        document.body.append(dele[2]);
        mørktTema(true);
      } else if (før) {
        document.documentElement.style.removeProperty('--jul-on');
        mørktTema(false);
      }
    }
    midnatsshow();
    if (dele) dele[1].classList.toggle('nat', erNat());
    side();
  };
  tjek();
  setInterval(tjek, 3000);
  window.addEventListener('aarstider-klar', tjek);
  window.addEventListener('location-changed', () => setTimeout(side, 0));
  window.addEventListener('popstate', () => setTimeout(side, 0));
})();

