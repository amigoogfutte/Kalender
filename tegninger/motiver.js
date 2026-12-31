// Højtidsmotiver oven på landsbyen fra Home Assistant-temaerne. Bruges kun af byg.py, når billederne tegnes.
// Koordinater er landsbyens (1600 x 900). Den høje udgave viser kun x 540-1180, så alt vigtigt ligger der.
window.__motiver = ({ F, A }) => {
  const { n, rnd, gran, lys, brag, flag, W, H } = F;
  const { cirk, flyt, græskar, svamp, blad, LØV, bed, dannebrog, ballon, FEST, får, løvtræ, gave, tegnÅr, MØLLER, MOTIV, FESTMOTIV, LANDSKAB } = A;
  const ell = (x, y, rx, ry, f, v = 0, o = 1) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"${v ? ` transform="rotate(${v} ${x} ${y})"` : ''}${o < 1 ? ` opacity="${o}"` : ''}/>`;
  const glød = (x, y, r, f = '#ffb55a', o = 0.6) => { const id = `g${Math.round(x)}_${Math.round(y)}_${Math.round(r)}`; return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${f}" stop-opacity="${o}"/><stop offset=".4" stop-color="${f}" stop-opacity="${n(o * 0.4 * 10) / 10}"/><stop offset="1" stop-color="${f}" stop-opacity="0"/></radialGradient></defs><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})"/>`; };

  // ---------- figurer ----------
  const æg = (f, pynt, v = 0) => `<g transform="rotate(${v})">${ell(0, -10, 8, 10.5, f)}${pynt === 'striber' ? `<path d="M-7.6 -13q3.8 3 7.6 0t7.6 0M-7.8 -7q3.8 3 7.8 0t7.8 0" fill="none" stroke="#fff" stroke-width="2"/>` : pynt === 'prikker' ? cirk(-3, -13, 1.5, '#fff') + cirk(3, -9, 1.5, '#fff') + cirk(-2, -5, 1.5, '#fff') + cirk(3, -16, 1.2, '#fff') : `<path d="M-7.9 -11l2.6 3 2.6 -3 2.7 3 2.6 -3 2.6 3 2.6 -3" fill="none" stroke="#fff" stroke-width="1.8"/>`}${ell(-3, -14, 1.8, 3, '#fff', 15, 0.45)}</g>`;
  const ÆG = [['#ff7fae', 'striber'], ['#58b7e8', 'prikker'], ['#ffc93c', 'zigzag'], ['#8f7be8', 'striber'], ['#5cc48c', 'prikker'], ['#ff8a5c', 'zigzag']];
  const hare = () => `${ell(0, 2, 34, 6, '#10240f', 0, 0.2)}${ell(-7, -78, 5, 18, '#a9784c', -9)}${ell(8, -78, 5, 18, '#b98a5e', 12)}${ell(-7, -77, 2.4, 13, '#f4b6bd', -9)}${ell(8, -77, 2.4, 13, '#f4b6bd', 12)}${cirk(19, -12, 6.5, '#fff')}${ell(0, -21, 19, 23, '#b98a5e')}${ell(0, -17, 11, 16, '#f0dcc0')}${ell(0, -52, 14.5, 13.5, '#b98a5e')}${ell(0, -47, 7.5, 5.5, '#f0dcc0')}${cirk(-5.5, -55, 2.1, '#22180f')}${cirk(5.5, -55, 2.1, '#22180f')}${cirk(-4.9, -55.8, 0.7, '#fff')}${cirk(6.1, -55.8, 0.7, '#fff')}${ell(0, -49.5, 2.3, 1.7, '#e76d80')}<path d="M0 -48v3m0 0q-3 2.5 -5 .5m5 -.5q3 2.5 5 .5M-8 -48l-10 -2M-8 -46l-10 1.500M8 -48l10 -2M8 -46l10 1.500" stroke="#6b4a35" stroke-width="1" fill="none" stroke-linecap="round"/>${ell(-10, -1, 9.5, 4.5, '#a9784c')}${ell(10, -1, 9.5, 4.5, '#a9784c')}${ell(-13, -28, 4.5, 9, '#a9784c', 25)}${ell(13, -28, 4.5, 9, '#a9784c', -25)}`;
  const kurv = () => `<path d="M-21 -20Q0 -56 21 -20" fill="none" stroke="#a87343" stroke-width="4"/>${flyt(-11, -14, 0.95, æg(...ÆG[0], -12))}${flyt(1, -16, 1, æg(...ÆG[2], 4))}${flyt(12, -14, 0.95, æg(...ÆG[1], 14))}<path d="M-24 -20H24L18 0H-18Z" fill="#c98f55"/><path d="M-22.500 -14H22.500M-20.500 -7H20.500M-12 -20L-9 0M0 -20V0M12 -20L9 0" stroke="#9a6a3c" stroke-width="1.8"/><path d="M-26 -22H26V-17H-26Z" rx="2" fill="#dba568"/>`;
  const kylling = (v = 1) => `<g transform="scale(${v} 1)"><path d="M-3 -4V1h-3M4 -4V1h3" stroke="#ef8a22" stroke-width="2" fill="none"/>${ell(0, -12, 12, 10, '#ffdb3d')}<path d="M-11 -14l-6 -5 1 8Z" fill="#ffdb3d"/>${cirk(8, -23, 7.8, '#ffe356')}${ell(-2, -12, 6, 4.5, '#f4bf22', -15)}<path d="M15 -24l6 2 -6 3Z" fill="#ef8a22"/>${cirk(10.5, -25, 1.4, '#2a1c10')}</g>`;
  const due = (v = 1) => `<g transform="scale(${v} 1)" fill="#fff"><path d="M-34 4Q-14 12 4 4Q14 2 20 -4L28 -3L22 2Q16 14 -4 16Q-18 16 -34 4Z"/><path d="M-6 6Q-20 -10 -16 -34Q4 -22 8 4Z"/><path d="M2 6Q4 -14 18 -28Q22 -8 12 6Z" fill="#e9eef7"/>${cirk(20, -2, 5.2, '#fff')}<path d="M25 -3l6 1.500 -6 2Z" fill="#f0a63a"/>${cirk(21.5, -3, 0.9, '#2a2a33')}</g>`;
  const gås = (v = 1, mad = false) => `<g transform="scale(${v} 1)">${ell(-2, 1, 28, 4.5, '#2c1b0f', 0, 0.2)}<path d="M-6 -8V0h7M6 -8V0h7" stroke="#ef8a22" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M-36 -24Q-20 -34 4 -30Q22 -26 20 -14Q12 -4 -8 -6Q-28 -8 -36 -24Z" fill="#fdfdfb"/><path d="M-26 -23Q-10 -30 6 -20Q-4 -11 -16 -13Q-24 -16 -26 -23Z" fill="#dfe3ea"/>${mad ? '<path d="M10 -26Q30 -30 30 -14L31 -6" fill="none" stroke="#fdfdfb" stroke-width="9" stroke-linecap="round"/>' + ell(31, -5, 6, 7, '#fdfdfb') + '<path d="M28 0l4 9 4 -9Z" fill="#ef8a22"/>' + cirk(33.5, -6, 1.4, '#22180f') : '<path d="M12 -24Q24 -34 18 -52" fill="none" stroke="#fdfdfb" stroke-width="9.500" stroke-linecap="round"/>' + ell(20, -56, 8, 6.6, '#fdfdfb') + '<path d="M26.500 -59L38 -54.500L26.500 -52Z" fill="#ef8a22"/>' + cirk(22.5, -57.5, 1.5, '#22180f')}</g>`;
  const kat = () => `${ell(0, 1, 22, 4, '#10151f', 0, 0.25)}<path d="M13 -5Q34 -4 30 -24Q28 -32 33 -36" fill="none" stroke="#20222c" stroke-width="5.500" stroke-linecap="round"/><path d="M-14 0Q-17 -30 0 -36Q17 -30 15 0Z" fill="#20222c"/>${cirk(0, -43, 12.5, '#20222c')}<path d="M-11.500 -48L-11 -62L-2 -53ZM11.500 -48L11 -62L2 -53Z" fill="#20222c"/>${ell(-4.6, -44, 2.7, 3.2, '#ffd84a')}${ell(4.6, -44, 2.7, 3.2, '#ffd84a')}${ell(-4.6, -44, 0.9, 2.8, '#10151f')}${ell(4.6, -44, 0.9, 2.8, '#10151f')}<path d="M-1.800 -39.500h3.600L0 -37.500Z" fill="#ff9cb0"/><path d="M-6 -38l-11 -1M-6 -36.500l-10 2.500M6 -38l11 -1M6 -36.500l10 2.500" stroke="#c9cedb" stroke-width=".9"/>${ell(-6, -1, 6, 3.2, '#2e313d')}${ell(6, -1, 6, 3.2, '#2e313d')}`;
  const tønde = () => {
    let s = `<path d="M-84 6V-196M84 6V-196" stroke="#7a5136" stroke-width="11" stroke-linecap="round"/><path d="M-100 -192H100" stroke="#8d6040" stroke-width="12" stroke-linecap="round"/><path d="M-84 -160L-52 -190M84 -160L52 -190" stroke="#7a5136" stroke-width="7"/><path d="M0 -188V-150M-24 -128L0 -152L24 -128" stroke="#e9dcc0" stroke-width="3.500" fill="none"/><path d="M-100 -198H100V-203Q50 -209 0 -204T-100 -203Z" fill="#fff"/>`;
    s += `<path d="M-34 -130Q-50 -88 -34 -46H34Q50 -88 34 -130Z" fill="#c98a4e"/><path d="M-20 -130Q-28 -88 -20 -46M-7 -130Q-10 -88 -7 -46M7 -130Q10 -88 7 -46M20 -130Q28 -88 20 -46" stroke="#a06a36" stroke-width="1.800" fill="none"/><path d="M-37.500 -120H37.500V-112H-39.500ZM-39.500 -64H39.500L37.500 -56H-37.500Z" fill="#5f6673"/>${ell(0, -130, 34, 5, '#a8703c')}`;
    s += `<g transform="translate(0 -72) scale(.95)">${cirk(0, -16, 14.5, '#20222c')}<path d="M-13 -22L-13 -38L-2 -28ZM13 -22L13 -38L2 -28Z" fill="#20222c"/>${cirk(-5, -17, 3.2, '#ffd84a')}${cirk(5, -17, 3.2, '#ffd84a')}${cirk(-5, -17, 1.3, '#10151f')}${cirk(5, -17, 1.3, '#10151f')}<path d="M-6 -9q3 4 6 0q3 4 6 0" stroke="#fff" stroke-width="1.500" fill="none"/></g>`;
    return s + ['#ff5a6e', '#ffc93c', '#3fa7e0', '#55c08a', '#ff7fae', '#ffffff'].map((f, i) => `<path d="M${-30 + i * 12} -46q${i % 2 ? 5 : -5} 11 0 20t${i % 2 ? -3 : 3} 13" stroke="${f}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`).join('');
  };
  const ris = (k = 0) => {
    let s = '';
    const top = [[-30, -76], [-20, -92], [-9, -100], [2, -104], [13, -98], [23, -90], [32, -74], [-37, -62], [38, -60]];
    for (const [x, y] of top) s += `<path d="M0 0Q${n(x * 0.2)} ${n(y * 0.5)} ${x} ${y}" stroke="#8a5a3a" stroke-width="2.400" fill="none" stroke-linecap="round"/>`;
    const f = ['#ff5a6e', '#ffc93c', '#3fa7e0', '#ff7fae', '#55c08a', '#b38bff'];
    top.forEach(([x, y], i) => { const c = f[(i + k) % 6]; s += i % 3 === 0 ? `<path d="M${x} ${y}q-9 -8 -5 -20q11 5 9 19Z" fill="${c}"/><path d="M${x} ${y}q0 -9 -3 -17" stroke="#fff" stroke-width="1" opacity=".7"/>` : i % 3 === 1 ? cirk(x, y, 6, c) + `<path d="M${x - 6} ${y}l-6 -4v8ZM${x + 6} ${y}l6 -4v8Z" fill="${c}"/><path d="M${x - 3} ${y - 4}l6 8" stroke="#fff" stroke-width="1.600"/>` : cirk(x, y, 5.5, c) + cirk(x - 1.7, y - 1.7, 1.7, '#fff', 0.7); });
    [[-14, -56], [6, -62], [18, -50], [-4, -76]].forEach(([x, y], i) => { s += cirk(x, y, 4.4, f[(i + k + 2) % 6]); });
    return s + `<path d="M-4 -16q-15 -10 -16 1t16 3q16 8 17 -3t-17 -1Z" fill="${f[k % 6]}"/><path d="M-2 -12l-8 16M3 -12l7 15" stroke="${f[k % 6]}" stroke-width="3.500" stroke-linecap="round"/>`;
  };
  const boller = () => { let s = ell(0, 0, 50, 8, '#dfe6f2') + ell(0, -2, 42, 5.5, '#fff'); for (const [x, y] of [[-23, -5], [23, -5], [0, -4]]) s += `<path d="M${x - 17} ${y}q0 -19 17 -19t17 19Z" fill="#d99a52"/><path d="M${x - 17.5} ${y - 6}q8 5 17.500 1t17.500 -1v-4h-35Z" fill="#fff8ea"/><path d="M${x - 14} ${y - 12}Q${x - 10} ${y - 24} ${x} ${y - 24}T${x + 14} ${y - 12}q-4 4 -7 0q-3 5 -7 1q-4 5 -7 0q-4 3 -7 -1Z" fill="#5a2f1c"/>${ell(x - 4, y - 20, 4, 1.500, '#fff', -15, 0.35)}`; return s; };
  const lygtegræskar = () => græskar() + `<path d="M-15 -19l5 -7 4 7ZM15 -19l-5 -7 -4 7ZM-2.500 -13l2.500 -5 2.500 5Z" fill="#ffe27a"/><path d="M-16 -11q5 3 8 2l2 3 4 -2.500 4 2.500 4 -2.500 2 -.5q4 0 8 -2q-3 9 -16 9.500t-16 -9.500Z" fill="#ffe27a"/>`;
  const flagermus = () => `<path d="M0 -4L-3 -9L-4 -3Q-14 -14 -34 -8Q-26 -4 -26 4Q-18 0 -13 7Q-7 2 0 10Q7 2 13 7Q18 0 26 4Q26 -4 34 -8Q14 -14 4 -3L3 -9Z" fill="#0d0a18"/>${cirk(-1.700, -1, 0.9, '#ffd84a')}${cirk(1.7, -1, 0.9, '#ffd84a')}`;
  const spøgelse = () => `<path d="M-19 0V-34Q-19 -56 0 -56T19 -34V0l-6 -6 -6.500 6 -6.500 -6 -6.500 6 -6.500 -6Z" fill="#f4f1ff" opacity=".92"/>${ell(-6.5, -36, 3.2, 4.8, '#2a2140')}${ell(6.5, -36, 3.2, 4.8, '#2a2140')}${ell(0, -25, 3.4, 4.4, '#2a2140')}`;
  const heks = () => `<path d="M-34 6L40 -20" stroke="#8a5a34" stroke-width="4" stroke-linecap="round"/><path d="M-34 6l-22 0 4 6 -4 5 7 1 -1 6 21 -13Z" fill="#c79346"/><path d="M-12 4Q-8 -28 6 -32Q18 -28 20 -12Z" fill="#2a1c3c"/><path d="M12 -26L26 -13" stroke="#2a1c3c" stroke-width="5" stroke-linecap="round"/>${cirk(9, -38, 8, '#a9c77a')}<path d="M15 -39l8 3 -8 2Z" fill="#a9c77a"/><path d="M1 -36q-8 8 -4 16l5 -10Z" fill="#d8702c"/><path d="M-6 -41Q8 -50 24 -43L24 -46Q8 -53 -6 -44Z" fill="#17101f"/><path d="M0 -45Q6 -62 -4 -72Q14 -66 18 -46Z" fill="#17101f"/>${cirk(12, -39, 1.2, '#17101f')}`;
  const person = (h, f = '#1a1428') => `${cirk(0, -h, h * 0.15, f)}<path d="M${n(-h * 0.17)} 0Q${n(-h * 0.2)} ${n(-h * 0.8)} 0 ${n(-h * 0.84)}T${n(h * 0.17)} 0Z" fill="${f}"/>`;
  const kane = () => {
    const f = '#0a0f26';
    const ren = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-16 -6Q-14 -14 0 -13L10 -14L17 -24L23 -25L27 -20L20 -17L15 -5Q4 0 -12 -1Z"/><path d="M-13 -2L-22 9M-9 -2L-14 11M12 -3L22 6M9 -2L15 10" stroke="${f}" stroke-width="2.200" stroke-linecap="round"/><path d="M19 -24Q14 -32 17 -39M16.500 -33L10 -37M21 -25Q20 -33 25 -39M22.500 -33L28 -35" stroke="${f}" stroke-width="1.500" fill="none" stroke-linecap="round"/></g>`;
    return `<g fill="${f}">${ren(150, -58)}${ren(98, -38)}${ren(46, -18)}<path d="M166 -66L-18 -4" stroke="${f}" stroke-width="1.300"/><path d="M-66 4Q-72 -26 -52 -26Q-46 -8 -30 -8Q-14 -8 -12 -22Q-2 -24 0 -14Q0 8 -20 10H-52Q-62 10 -66 4Z"/><path d="M-70 18H-8Q6 18 8 8" fill="none" stroke="${f}" stroke-width="3" stroke-linecap="round"/><path d="M-52 10V18M-20 10V18" stroke="${f}" stroke-width="2.500"/><path d="M-60 -22Q-66 -44 -50 -44Q-40 -44 -40 -22Z"/><path d="M-32 -8Q-34 -32 -22 -34Q-10 -32 -12 -8Z"/>${cirk(-21, -39, 7, f)}<path d="M-28 -42Q-22 -54 -10 -50Q-14 -48 -15 -42Z"/>${cirk(-9, -50, 2.4, f)}<path d="M-16 -26L0 -20" stroke="${f}" stroke-width="4" stroke-linecap="round"/></g>`;
  };

  // ---------- himmel over landsbyen (den høje udgave har 490 ekstra oppe) ----------
  const stjerner = (antal, y0, y1, styrke = 1) => { let s = ''; for (let i = 0; i < antal; i++) s += cirk(rnd(W), rnd(y0, y1), rnd(0.6, 1.9), '#fff', n(rnd(0.3, 0.95) * styrke)); return s; };
  const sky = (x, y, w, f = '#ffffff', o = 0.9) => `<g fill="${f}" opacity="${o}" transform="translate(${x} ${y}) scale(${w / 200})"><ellipse cx="100" cy="62" rx="92" ry="16"/><circle cx="62" cy="46" r="24"/><circle cx="100" cy="34" r="32"/><circle cx="138" cy="46" r="23"/></g>`;
  const sol = (x, y, r, f) => glød(x, y, r * 4.4, f, 0.8) + cirk(x, y, r, f);
  const måne = (x, y, r = 34) => glød(x, y, r * 5, '#c9d6ff', 0.5) + cirk(x, y, r, '#f6f1dc') + cirk(x - r * 0.3, y - r * 0.22, r * 0.2, '#ddd6bd', 0.6) + cirk(x + r * 0.3, y + r * 0.27, r * 0.25, '#ddd6bd', 0.5) + cirk(x + r * 0.2, y - r * 0.45, r * 0.12, '#ddd6bd', 0.5);
  const vinger = (form) => MØLLER.map(([x, y, k], i) => { if (form === 'hoej' && i === 0) return ''; // tårnet er uden for billedet
     const r = 72 * k; return `<g fill="#fff" transform="translate(${x} ${n(y - 170 * k)}) rotate(${i * 34 + 12})">${[0, 120, 240].map((v) => `<path d="M-2 0Q-7 ${n(-r * 0.35)} 0 ${-r}Q3 ${n(-r * 0.4)} 2.500 0Z" transform="rotate(${v})"/>`).join('')}<circle r="4" fill="#d9dde2"/></g>`; }).join('');
  const RUDER = [[746, 638, 50, 46], [908, 638, 50, 46], [840, 534, 26, 26], [841, 652, 24, 16], [342, 644, 12, 13], [368, 644, 12, 13], [396, 644, 12, 13], [1257, 548, 14, 18], [1303, 568, 12, 22], [1327, 568, 12, 22], [1351, 568, 12, 22]];
  const tændteRuder = () => RUDER.map(([x, y, w, h]) => glød(x + w / 2, y + h / 2, Math.max(w, h) * 1.3, '#ffb55a', 0.6) + `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ffc766"/><path d="M${n(x + w / 2)} ${y}v${h}M${x} ${n(y + h * 0.42)}h${w}" stroke="#f4efe6" stroke-width="${w > 30 ? 2.6 : 1.3}"/>`).join('');
  const nat = (t0, t1, t2) => `<defs><linearGradient id="natten" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050822" stop-opacity="${t0}"/><stop offset=".55" stop-color="#080d30" stop-opacity="${t1}"/><stop offset="1" stop-color="#080e2e" stop-opacity="${t2}"/></linearGradient></defs><rect x="-10" y="-600" width="1620" height="1510" fill="url(#natten)"/>`;
  const flagTop = () => flyt(929, 398, 1, dannebrog(98, true));
  const flagallé = () => [[806, 768, 1], [786, 806, 1.3], [902, 768, 1], [918, 806, 1.3]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0V-50" stroke="#fdfbf5" stroke-width="3"/>${cirk(0, -51, 2.5, '#f2c14e')}<g transform="translate(${x < 850 ? -27 : 1} -49)">${dannebrog(26, x < 850)}</g></g>`).join('');
  const drys = (antal, tegn, y0 = -480, y1 = 640) => { let s = ''; for (let i = 0; i < antal; i++) s += flyt(rnd(W), rnd(y0, y1), n(rnd(0.7, 1.25)), tegn(i), Math.round(rnd(360))); return s; };
  const kronblad = (i) => `<path d="M0 -5Q5 -2 3 4Q0 6 -3 4Q-5 -2 0 -5Z" fill="${['#ffc4d8', '#ffffff', '#ffdbe7'][i % 3]}"/>`;
  const snefnug = () => cirk(0, 0, 2.6, '#fff', 0.85);
  const konfetti = (i) => i % 3 === 2 ? `<path d="M-7 0q2.500 -6 5 0t5 0t5 0" fill="none" stroke="${FEST[i % 6]}" stroke-width="2" stroke-linecap="round"/>` : `<rect x="-4" y="-2" width="8" height="4" rx=".8" fill="${FEST[i % 6]}"/>`;
  const kranse = (x, y, k, slags, c1, c2) => `<g transform="translate(${x} ${y}) scale(${k})" fill="none" stroke-linecap="round"><g transform="translate(-200 -200)">${brag[slags](c1, c2)}</g></g>`;

  // Den høje widget (xl) er kortere end telefonens skærm, så alt på himlen rykkes tættere på taget. Z flytter en højde dertil.
  let Z = (y) => y;
  // Hvor sol, måne og skyer står i hver udgave
  const P = {
    hoej: { sol: [1050, -300], måne: [1070, -300], skyer: [[560, -380, 190], [930, -120, 220], [560, 70, 170], [900, 210, 150]] },
    stor: { sol: [1120, 210], måne: [1120, 205], skyer: [[500, 130, 180], [780, 190, 210], [560, 330, 130]] },
    bred: { sol: [1190, 150], måne: [1190, 150], skyer: [[130, 70, 250], [560, 110, 210], [830, 50, 260], [1380, 200, 180]] },
  };

  const dag = (tid, form, { ekstra = '', regnmedsol = true, motiv = null, navn = '', skyFarve = null } = {}) => {
    const p = P[form];
    const farve = { forår: '#fff3b8', sommer: '#ffe45c', efterår: '#ffd9a0', vinter: '#fff6e0' }[tid], r = { forår: 34, sommer: 42, efterår: 38, vinter: 30 }[tid];
    const sf = skyFarve || (tid === 'efterår' ? '#f3d3c0' : '#ffffff');
    const bag = LANDSKAB[tid].himmel[0];
    return { top: bag, svg: tegnÅr(tid, navn, motiv), over: (regnmedsol ? sol(p.sol[0], Z(p.sol[1]), r, farve) : '') + p.skyer.map(([x, y, w]) => sky(x, Z(y), w, sf, tid === 'vinter' ? 0.75 : 0.9)).join('') + vinger(form) + ekstra };
  };

  const TEMA = {
    vinter: (f) => dag('vinter', f, { ekstra: drys(150, snefnug, -480, 880) }),
    foraar: (f) => dag('forår', f, { ekstra: drys(46, kronblad) }),
    sommer: (f) => dag('sommer', f, { ekstra: flyt(1060, 552, 1, '<path d="M8 46H60L52 57H16Z" fill="#fff"/><path d="M33 4V44H12Q24 28 33 4Z" fill="#fff"/><path d="M36 10V44H55Q50 26 36 10Z" fill="#ff7f66"/>') }),
    efteraar: (f) => dag('efterår', f, { ekstra: drys(40, (i) => blad(LØV[i % 5])) + flyt(f === 'hoej' ? 700 : 900, f === 'hoej' ? Z(-60) : 250, 1, `<g fill="none" stroke="#3a3040" stroke-width="3" stroke-linecap="round">${[[10, 45], [40, 32], [42, 58], [72, 20], [75, 70], [104, 9], [108, 82]].map(([x, y]) => `<path d="M${x} ${y}q5 -8 11 -1q6 -7 12 0"/>`).join('')}</g>`) }),

    fastelavn: (f) => dag('vinter', f, {
      motiv: { stang: true, lag: [() => '',
        () => flyt(640, 752, 0.9, tønde()) + `<g transform="translate(724 752)"><path d="M-3 0L10 -62" stroke="#d9a35e" stroke-width="9" stroke-linecap="round"/><path d="M-3 0l1 -7" stroke="#3a2a20" stroke-width="9" stroke-linecap="round"/></g>` + flyt(1100, 756, 1.35, kat()),
        () => flyt(1010, 864, 1.05, ris(2)) + flyt(690, 878, 1.1, ris(0)) + flyt(748, 872, 0.85, ris(3)) + flyt(925, 876, 1.15, boller())] },
      ekstra: drys(70, snefnug, -480, 700) + drys(60, konfetti, -480, 600) }),

    paaske: (f) => dag('forår', f, {
      motiv: { stang: false, lag: [() => '',
        () => løvtræ(640, 752, 275, ['#e58cb0', '#f9bbd2', '#ffe3ec'], ['#fff', '#ffeef4']) + [[575, 640, 0], [606, 672, 1], [642, 684, 2], [680, 670, 3], [708, 636, 4], [622, 620, 5], [662, 616, 0]].map(([x, y, i]) => `<path d="M${x} ${y - 26}v14" stroke="#fff" stroke-width="1.500"/>` + flyt(x, y + 6, 1.05, æg(...ÆG[i]))).join('') + flyt(1078, 758, 1.25, hare()) + flyt(1128, 762, 1.15, kurv()),
        () => bed([['påskelilje', 664, 868, 1.6], ['påskelilje', 684, 874, 1.5], ['påskelilje', 757, 870, 1.6], ['påskelilje', 902, 871, 1.6], ['påskelilje', 975, 868, 1.7], ['påskelilje', 1000, 875, 1.5], ['tulipan', 1022, 868, 1.4, '#ff6f91'], ['tulipan', 644, 872, 1.4, '#b96be0']]) + flyt(708, 876, 1.35, æg(...ÆG[1], -14)) + flyt(730, 880, 1.45, æg(...ÆG[0], 10)) + flyt(924, 880, 1.3, kylling()) + flyt(955, 878, 1.05, kylling(-1)) + flyt(1046, 878, 1.35, æg(...ÆG[2], -8)) + flyt(1068, 882, 1.25, æg(...ÆG[3], 14))] },
      ekstra: flagTop() + drys(26, kronblad) }),

    himmelfart: (f) => {
      const [x, y] = f === 'hoej' ? [860, Z(-330)] : f === 'stor' ? [860, 150] : [860, 60];
      let s = `<defs><linearGradient id="stråle" gradientUnits="userSpaceOnUse" x1="${x}" y1="${y}" x2="${x}" y2="${y + (f === 'hoej' ? 1000 : 620)}"><stop offset="0" stop-color="#fff7d0" stop-opacity=".85"/><stop offset="1" stop-color="#fff7d0" stop-opacity="0"/></linearGradient></defs>`;
      const l = 1300;
      for (const a of [-50, -34, -18, -4, 11, 26, 42]) { const r = (d) => ((a + d) * Math.PI) / 180; s += `<path d="M${x} ${y}L${n(x + Math.sin(r(-4)) * l)} ${n(y + Math.cos(r(-4)) * l)}L${n(x + Math.sin(r(4)) * l)} ${n(y + Math.cos(r(4)) * l)}Z" fill="url(#stråle)" opacity=".62"/>`; }
      s += glød(x, y, 230, '#fff3b8', 0.95) + sky(x - 230, y - 50, 250) + sky(x - 10, y - 70, 260) + sky(x - 125, y - 10, 250, '#fff', 0.96);
      s += f === 'hoej' ? flyt(690, Z(40), 1, due()) + flyt(1010, Z(150), 0.8, due(-1)) + flyt(790, Z(210), 0.6, due()) : f === 'stor' ? flyt(640, 330, 0.9, due()) + flyt(1090, 350, 0.7, due(-1)) : flyt(560, 260, 1, due()) + flyt(1240, 300, 0.8, due(-1)) + flyt(420, 380, 0.6, due());
      const d = dag('forår', f, { regnmedsol: false, motiv: { stang: false, lag: MOTIV.forår }, ekstra: '' });
      return { ...d, over: s + vinger(f) + flagTop() };
    },

    pinse: (f) => {
      const [x, y, r] = f === 'hoej' ? [800, Z(-190), 66] : f === 'stor' ? [1060, 250, 54] : [1190, 170, 60];
      let s = glød(x, y, r * 4.6, '#fff0a0', 0.85);
      for (let i = 0; i < 20; i++) s += `<path d="M${n(-r * 0.15)} ${-r * 1.1}L0 ${n(-r * (i % 2 ? 1.65 : 2.05))}L${n(r * 0.15)} ${-r * 1.1}Z" fill="${i % 2 ? '#ffb52e' : '#ffd64a'}" transform="translate(${x} ${y}) rotate(${i * 18 + 6})"/>`;
      s += cirk(x, y, r, '#ffdf4f') + cirk(x - r * 0.12, y - r * 0.12, r * 0.8, '#ffe979') + cirk(x - r * 0.3, y - r * 0.12, r * 0.085, '#8a5510') + cirk(x + r * 0.3, y - r * 0.12, r * 0.085, '#8a5510') + `<path d="M${x - r * 0.38} ${y + r * 0.17}Q${x} ${y + r * 0.62} ${x + r * 0.38} ${y + r * 0.17}" fill="none" stroke="#8a5510" stroke-width="${n(r * 0.08)}" stroke-linecap="round"/>` + cirk(x - r * 0.52, y + r * 0.14, r * 0.13, '#ff9a5a', 0.55) + cirk(x + r * 0.52, y + r * 0.14, r * 0.13, '#ff9a5a', 0.55);
      s += f === 'hoej' ? sky(560, Z(-420), 180) + sky(960, Z(20), 190) + sky(570, Z(120), 160) + flyt(660, Z(40), 0.9, due()) + flyt(1070, Z(-330), 0.75, due(-1)) : f === 'stor' ? sky(500, 160, 190) + sky(720, 260, 150) + flyt(640, 330, 0.8, due()) : sky(140, 80, 240) + sky(640, 70, 230) + sky(1400, 260, 170) + flyt(520, 270, 0.95, due()) + flyt(940, 300, 0.7, due());
      const bøg = ['#4f9a34', '#84c944', '#c4ee7c'];
      const d = dag('forår', f, { regnmedsol: false, motiv: { stang: false, lag: [() => '',
        () => løvtræ(640, 752, 290, bøg) + flyt(1092, 756, 1.35, får()) + flyt(1142, 764, 0.8, får()) + flyt(1050, 768, 0.72, får(true)),
        () => [[664, 868], [684, 875], [706, 867], [728, 874], [752, 869], [902, 872], [924, 866], [946, 874], [970, 868], [994, 874]].map(([a, b], i) => flyt(a, b, 1.55, `<path d="M0 0Q1.500 -14 0 -28M0 0Q-7 -10 -9 -20M0 0Q6 -9 9 -17" fill="none" stroke="#4c8f3a" stroke-width="2.400" stroke-linecap="round"/>` + flyt(0, -29, 1, [0, 60, 120, 180, 240, 300].map((v) => `<ellipse cy="-5.400" rx="3.400" ry="5.400" fill="#fffef8" transform="rotate(${v})"/>`).join('') + cirk(0, 0, 3.4, '#ffd23c') + cirk(0, 0, 1.6, i % 2 ? '#e8632c' : '#f07b2c')))).join('')] } });
      return { ...d, over: s + vinger(f) + flagTop() };
    },

    grundlov: (f) => dag('sommer', f, {
      motiv: { stang: false, lag: [MOTIV.sommer[0],
        () => `<g transform="translate(628 752)">${ell(0, 2, 92, 9, '#10240f', 0, 0.2)}<path d="M-82 0V-30H82V0Z" fill="#c98f55"/><path d="M-82 -30H82V-24H-82Z" fill="#dba568"/><path d="M-82 -30Q-68 -8 -55 -30Q-41 -8 -27 -30Q-14 -8 0 -30Q14 -8 27 -30Q41 -8 55 -30Q68 -8 82 -30Z" fill="#cf1f33"/><path d="M-22 -30L-18 -96H18L22 -30Z" fill="#a87343"/><path d="M-24 -100H24V-91H-24Z" fill="#dba568"/><g transform="translate(-13 -82)">${dannebrog(26)}</g><path d="M0 -100Q2 -118 12 -122" stroke="#2b2f36" stroke-width="2.500" fill="none"/>${cirk(14, -123, 4.4, '#2b2f36')}${[-70, 70].map((x) => `<path d="M${x} -30V-168" stroke="#fdfbf5" stroke-width="4"/>${cirk(x, -170, 4, '#f2c14e')}<g transform="translate(${x + 2} -166)">${dannebrog(44)}</g>`).join('')}</g>` + flagallé() + MOTIV.sommer[1]().slice(MOTIV.sommer[1]().indexOf('<g transform="translate(1085 750)">')),
        () => bed([['valmue', 670, 872, 1.5], ['margerit', 688, 868, 1.4], ['valmue', 708, 876, 1.65], ['margerit', 728, 870, 1.5], ['valmue', 750, 874, 1.4], ['valmue', 905, 873, 1.5], ['margerit', 926, 869, 1.5], ['valmue', 948, 875, 1.6], ['margerit', 970, 870, 1.4], ['solsikke', 1130, 806, 1.3], ['solsikke', 1164, 802, 1.5]])] },
      ekstra: flagTop() }),

    sankthans: (f) => {
      const d = dag('sommer', f, { regnmedsol: false, motiv: { stang: true, lag: [MOTIV.sommer[0], () => '', () => bed([['margerit', 688, 872, 1.4], ['margerit', 968, 870, 1.4], ['margerit', 1000, 875, 1.2]])] } });
      const x = 660, y = 772;
      let ild = glød(x, y - 90, 330, '#ff8a2a', 0.75) + ell(x, y + 4, 175, 24, '#ffb04a', 0, 0.35);
      ild += [[-92, -8, 60, -52], [92, -8, -60, -52], [-70, 4, 30, -110], [70, 4, -30, -110], [-34, 6, 20, -128], [34, 6, -16, -124], [-80, 6, 82, 2]].map(([a, b, c, e]) => `<path d="M${x + a} ${y + b}L${x + c} ${y + e}" stroke="#4a2c1c" stroke-width="13" stroke-linecap="round"/><path d="M${x + a} ${y + b - 3}L${x + c} ${y + e - 3}" stroke="#8a4c28" stroke-width="4" stroke-linecap="round"/>`).join('');
      const flamme = (b, h, c) => `<path d="M${x - b} ${y}Q${n(x - b * 1.15)} ${n(y - h * 0.4)} ${n(x - b * 0.55)} ${n(y - h * 0.62)}Q${n(x - b * 0.5)} ${n(y - h * 0.4)} ${n(x - b * 0.3)} ${n(y - h * 0.46)}Q${n(x - b * 0.35)} ${n(y - h * 0.8)} ${n(x + b * 0.05)} ${y - h}Q${n(x)} ${n(y - h * 0.72)} ${n(x + b * 0.32)} ${n(y - h * 0.52)}Q${n(x + b * 0.45)} ${n(y - h * 0.62)} ${n(x + b * 0.5)} ${n(y - h * 0.74)}Q${n(x + b * 1.15)} ${n(y - h * 0.4)} ${x + b} ${y}Z" fill="${c}"/>`;
      ild += flamme(84, 214, '#e8431c') + flamme(66, 168, '#ff7d1f') + flamme(46, 118, '#ffb32b') + flamme(25, 66, '#fff0a6');
      // heksen er på vej til Bloksbjerg
      const [hx, hy, hk] = f === 'hoej' ? [900, Z(-120), 1.5] : f === 'stor' ? [880, 260, 1.15] : [420, 230, 1.5];
      ild += flyt(hx, hy, hk, heks());
      for (let i = 0; i < (f === 'hoej' ? 80 : 44); i++) { const t = rnd(); ild += cirk(x + rnd(-1, 1) * (30 + t * 150), y - 160 - t * (f === 'hoej' ? 900 : 420), rnd(1, 3.2) * (1.1 - t * 0.6), t < 0.4 ? '#ffd76a' : '#ff9a3c', n(0.95 - t * 0.6)); }
      ild += [[508, 800, 74], [472, 812, 70], [782, 814, 72], [816, 824, 56], [1000, 806, 70], [1034, 812, 60]].map(([a, b, h]) => flyt(a, b, 1, person(h))).join('');
      return { ...d, over: vinger(f) + nat(0.86, 0.66, 0.5) + stjerner(90, -480, 440) + måne(P[f].måne[0], Z(P[f].måne[1])) + tændteRuder() + ild };
    },

    halloween: (f) => {
      const d = dag('efterår', f, { regnmedsol: false, motiv: { stang: true, lag: [() => '', () => løvtræ(640, 752, 285, ['#7a3a18', '#a35a22', '#c98838'], null), () => ''] } });
      const M = f === 'hoej' ? [840, Z(-170), 92] : f === 'stor' ? [1040, 270, 66] : [1190, 180, 76];
      let s = måne(...M);
      const bats = f === 'hoej' ? [[760, -160, 1.3], [900, -240, 0.9], [980, -60, 1.1], [620, 40, 1], [1060, 130, 0.8], [700, 250, 0.75], [610, -340, 0.9]] : f === 'stor' ? [[1010, 250, 1.1], [860, 180, 0.8], [640, 220, 1], [560, 330, 0.7]] : [[1150, 160, 1.2], [1290, 260, 0.9], [980, 120, 1], [560, 220, 1.2], [320, 160, 0.9], [420, 330, 0.7]];
      const g = (x, y, k) => glød(x, y - 14 * k, 62 * k, '#ff9a2e', 0.75) + flyt(x, y, k, lygtegræskar());
      s = vinger(f) + nat(0.84, 0.66, 0.5) + stjerner(90, -480, 420) + s + bats.map(([x, y, k], i) => flyt(x, Z(y), k, flagermus(), (i % 2 ? 1 : -1) * 9)).join('') + tændteRuder();
      s += flyt(1088, 752, 1.25, spøgelse()) + flyt(1140, 760, 0.85, spøgelse()) + flyt(584, 742, 0.95, spøgelse());
      s += g(806, 742, 0.8) + g(900, 744, 0.85) + g(690, 872, 1.5) + g(750, 878, 1.05) + g(925, 874, 1.6) + g(990, 880, 1.1) + g(1046, 872, 0.9);
      return { ...d, over: s };
    },

    morten: (f) => dag('efterår', f, {
      motiv: { stang: true, lag: [() => '', () => MOTIV.efterår[1]().split('<g transform="translate(1085 752)">')[0] + flyt(1086, 758, 1.3, gås(-1)) + flyt(1138, 768, 1, gås(-1, true)),
        () => flyt(690, 880, 1.35, gås()) + flyt(752, 874, 1.05, gås(1, true)) + flyt(935, 882, 1.45, gås(-1)) + flyt(1002, 876, 1.1, gås(-1)) + [[770, 850], [850, 845], [880, 866], [1050, 850], [560, 790], [1080, 806]].map(([x, y], i) => flyt(x, y, 0.95, blad(LØV[i % 5]), i * 47)).join('')] },
      ekstra: drys(34, (i) => blad(LØV[i % 5])) }),

    jul: (f) => { // på den høje udgave flyttes månen op, så kanen flyver forbi den
      const svg = F.tegnJul();
      let s = stjerner(110, -490, 40) + lys.map(([x, y, r, c]) => cirk(x, y, r * 2.6, c, 0.2) + cirk(x, y, r * 0.42, '#fff', 0.85)).join('');
      const k = f === 'hoej' ? [800, Z(-230), 1.35] : f === 'stor' ? [836, 204, 0.85] : [815, 215, 1.1];
      if (f === 'hoej') s += måne(930, Z(-250), 64);
      s += glød(k[0] - 25 * k[2], k[1] - 12 * k[2], 130 * k[2], '#7f96e6', 0.5) + flyt(...k, kane());
      return { top: '#080d26', svg: f === 'hoej' ? svg.replace(/<circle cx="925" cy="150" r="200".*?opacity="\.5"\/><circle[^>]*\/>/, '') : svg, over: s + drys(130, snefnug, -480, 880) };
    },

    nytaar: (f) => {
      const svg = F.tegnNytår();
      const GULD = '#ffd98a', HVID = '#fff6df', PINK = '#ff6fb0', TYRKIS = '#62e0e4', LILLA = '#b893ff';
      const b = f === 'hoej' ? [[715, -290, 0.95, 'krysantemum', GULD, HVID], [1030, -170, 0.75, 'ring', TYRKIS, HVID], [660, 30, 0.72, 'krysantemum', PINK, GULD], [985, 130, 0.85, 'guldregn', GULD, HVID], [700, 300, 0.5, 'ring', GULD, PINK], [1090, 350, 0.4, 'krysantemum', LILLA, TYRKIS]]
        : f === 'stor' ? [[640, 270, 0.72, 'krysantemum', GULD, HVID], [900, 230, 0.6, 'ring', TYRKIS, HVID], [1120, 320, 0.62, 'krysantemum', PINK, GULD], [800, 420, 0.4, 'guldregn', GULD, HVID]]
          : [[330, 230, 0.95, 'krysantemum', GULD, HVID], [640, 190, 0.7, 'krysantemum', PINK, GULD], [900, 280, 0.72, 'guldregn', GULD, HVID], [1180, 180, 0.75, 'ring', TYRKIS, HVID], [1430, 280, 0.75, 'krysantemum', LILLA, TYRKIS], [100, 330, 0.5, 'ring', GULD, PINK]];
      return { top: '#05051a', svg, over: stjerner(90, -490, 40) + b.map(([x, y, k, ...r]) => glød(x, Z(y), 250 * k, r[1], 0.32) + kranse(x, Z(y), k, ...r)).join('') + lys.filter(([, y]) => y > 420).map(([x, y, r, c]) => cirk(x, y, r * 2.6, c, 0.2) + cirk(x, y, r * 0.42, '#fff', 0.85)).join('') };
    },
  };
  for (const [navn, tid] of [['foedselsdag-vinter', 'vinter'], ['foedselsdag-foraar', 'forår'], ['foedselsdag-sommer', 'sommer'], ['foedselsdag-efteraar', 'efterår']]) TEMA[navn] = (f) => {
    const b = f === 'hoej' ? [[600, -360, 1.7, 0], [720, -250, 1.5, 2], [1090, -390, 1.6, 3], [980, -120, 1.8, 4], [630, -40, 1.5, 5], [1100, 90, 1.4, 0], [760, 170, 1.3, 3], [590, 260, 1.3, 2]] : f === 'stor' ? [[530, 180, 1.3, 0], [640, 260, 1.2, 2], [1150, 200, 1.4, 3], [860, 200, 1.3, 4], [1190, 400, 1.1, 5]] : [[180, 180, 1.7, 0], [340, 320, 1.4, 2], [520, 160, 1.5, 3], [1250, 200, 1.7, 4], [1400, 340, 1.4, 5], [1530, 170, 1.5, 0]];
    return dag(tid, f, { navn: 'X', motiv: null, ekstra: flagTop() + b.map(([x, y, k, i]) => flyt(x, Z(y), k, ballon(FEST[i]))).join('') + drys(90, konfetti, -480, 620) + (tid === 'vinter' ? drys(60, snefnug, -480, 800) : '') + [0, 1, 2, 3, 4].map((i) => ell(628.2 + i * 12, 594, 3, 5.5, '#ffb52e') + ell(628.2 + i * 12, 595.5, 1.5, 3, '#fff6c8')).join('') });
  };

  const FORM = { hoej: [540, -490, 640, 1390], xl: [540, -134, 640, 1034], stor: [470, 104, 760, 796], bred: [0, 0, 1600, 900] };
  return {
    temaer: Object.keys(TEMA),
    tegn: (tema, form) => {
      F.startfrø(31);
      Z = form === 'xl' ? (y) => (y < 380 ? n(380 - (380 - y) * 0.591) : y) : (y) => y;
      const { top, svg, over } = TEMA[tema](form === 'xl' ? 'hoej' : form), [x, y, w, h] = FORM[form];
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" preserveAspectRatio="xMidYMax slice" width="100%" height="100%"><rect x="-50" y="-600" width="1700" height="610" fill="${top}"/>${svg.replace('<svg ', `<svg x="0" y="0" width="${W}" height="${H}" `)}${over}</svg>`;
    },
  };
};
