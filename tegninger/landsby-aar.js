// Årstider og fødselsdag til festtemaet. Hører sammen med modulet "Festtemaer til hele Home Assistant",
// som vælger tema efter datoen og giver tegneværktøjerne med ind her.
window.__aarstider = (værktøj) => {
  const { W, H, LET, n, rnd, startfrø, lys, url, gran, vindue, kirke, gård, hus, stakit, flag } = værktøj;

  // ==================== ÅRSTIDER OG FØDSELSDAG ====================
  const TRÆ = '#6b4a35';
  const cirk = (x, y, r, f, o = 1) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${f}"${o < 1 ? ` opacity="${o}"` : ''}/>`;
  const flyt = (x, y, k, s, v = 0) => `<g transform="translate(${n(x)} ${n(y)}) scale(${k})${v ? ` rotate(${v})` : ''}">${s}</g>`;

  const løvtræ = (x, y, h, [mørk, mellem, lyst], prikker, fin = true) => {
    const R = h * 0.33, cy = y - h * 0.64;
    let s = `<path d="M${n(x - h * 0.045)} ${y}Q${n(x - h * 0.02)} ${n(y - h * 0.2)} ${n(x - h * 0.022)} ${n(y - h * 0.5)}H${n(x + h * 0.022)}Q${n(x + h * 0.02)} ${n(y - h * 0.2)} ${n(x + h * 0.05)} ${y}Z" fill="${TRÆ}"/><path d="M${x} ${n(y - h * 0.32)}L${n(x - h * 0.13)} ${n(y - h * 0.52)}M${x} ${n(y - h * 0.28)}L${n(x + h * 0.12)} ${n(y - h * 0.5)}" stroke="${TRÆ}" stroke-width="${n(h * 0.02)}"/>`;
    const b = [[-0.62, 0.3, 0.46], [0.6, 0.32, 0.46], [-0.8, -0.14, 0.46], [0.78, -0.1, 0.48], [-0.42, -0.6, 0.48], [0.4, -0.64, 0.5], [0, -0.82, 0.42], [0, 0, 0.78], [0, 0.42, 0.44]].slice(0, fin ? 9 : 8);
    for (const [bx, by, r] of b) s += cirk(x + (bx + 0.05) * R, cy + (by + 0.1) * R, r * R, mørk);
    for (const [bx, by, r] of b) s += cirk(x + bx * R, cy + by * R, r * R * 0.93, mellem);
    for (const [bx, by, r] of b) s += cirk(x + (bx - 0.13) * R, cy + (by - 0.17) * R, r * R * 0.5, lyst, 0.7);
    if (prikker) for (let i = 0; i < 34; i++) {
      const a = rnd(6.283), q = Math.sqrt(rnd()) * R * 1.08;
      s += cirk(x + Math.cos(a) * q, cy + Math.sin(a) * q, h * rnd(0.009, 0.017), prikker[i % prikker.length]);
    }
    return s;
  };
  const granBar = (x, y, h, [a, b]) => {
    let s = `<rect x="${n(x - h * 0.025)}" y="${n(y - h * 0.08)}" width="${n(h * 0.05)}" height="${n(h * 0.09)}" fill="${TRÆ}"/>`;
    for (let i = 3; i >= 0; i--) {
      const t = y - h + i * h * 0.2, u = t + h * 0.34, w = h * (0.13 + i * 0.062);
      s += `<path d="M${n(x)} ${n(t)}Q${n(x + w * 0.35)} ${n(u - h * 0.08)} ${n(x + w)} ${n(u)}Q${n(x)} ${n(u + h * 0.045)} ${n(x - w)} ${n(u)}Q${n(x - w * 0.35)} ${n(u - h * 0.08)} ${n(x)} ${n(t)}Z" fill="${a}"/><path d="M${n(x)} ${n(t)}Q${n(x + w * 0.35)} ${n(u - h * 0.08)} ${n(x + w)} ${n(u)}Q${n(x + w * 0.5)} ${n(u + h * 0.03)} ${n(x + w * 0.12)} ${n(u + h * 0.02)}Z" fill="${b}"/>`;
    }
    return s;
  };
  const kronblade = (antal, f, rx, ry, midt, r) => {
    let s = '';
    for (let i = 0; i < antal; i++) s += `<ellipse cy="${-ry}" rx="${rx}" ry="${ry}" fill="${f}" transform="rotate(${n((i * 360) / antal)})"/>`;
    return s + cirk(0, 0, r, midt);
  };
  const stilk = (h) => `<path d="M0 0Q1.5 ${-h / 2} 0 ${-h}M0 0Q-7 ${n(-h * 0.35)} -9 ${n(-h * 0.7)}M0 0Q6 ${n(-h * 0.3)} 9 ${n(-h * 0.6)}" fill="none" stroke="#4c8f3a" stroke-width="2.4" stroke-linecap="round"/>`;
  const BLOMST = {
    påskelilje: () => stilk(28) + flyt(0, -29, 1, kronblade(6, '#ffe45c', 3.4, 5.4, '#ff9f1c', 4.2)),
    anemone: () => stilk(13) + flyt(0, -14, 1, kronblade(6, '#ffffff', 2.8, 4, '#f3d64e', 2.2)),
    margerit: () => stilk(24) + flyt(0, -25, 1, kronblade(10, '#ffffff', 1.9, 4.6, '#ffc928', 3.4)),
    valmue: () => stilk(27) + flyt(0, -28, 1, kronblade(4, '#e8402f', 5.6, 5, '#2b1a1a', 2.8)),
    solsikke: () => stilk(46) + flyt(0, -48, 1.5, kronblade(14, '#ffc21f', 2.1, 5.4, '#6a3d1c', 5)),
    erantis: () => stilk(8) + flyt(0, -10, 1, kronblade(6, '#ffd92e', 2.6, 3.4, '#f0a81c', 2)),
    vintergæk: () => `<path d="M0 0Q0 -14 5 -17q4 -1 4 3M0 0Q-4 -6 -5 -12" fill="none" stroke="#5c9a55" stroke-width="2" stroke-linecap="round"/><path d="M9 -15q-5 4 -3.5 10q2 -1.5 3.5 -4q1.5 2.5 3.5 4q1.5 -6 -3.5 -10Z" fill="#fff"/>`,
    tulipan: (f = '#ff6f91') => stilk(26) + `<path d="M-6 -36q0 -6 1.5 -7l3 4 1.5 -5 1.5 5 3 -4q1.5 1 1.5 7q0 10 -6 10t-6 -10Z" fill="${f}"/>`,
  };
  const bed = (liste) => liste.map(([slags, x, y, k, f]) => flyt(x, y, k, BLOMST[slags](f))).join('');

  // Huset uden sne: rødt tegltag og lyse mure
  const husBar = () => {
    let s = `<ellipse cx="855" cy="736" rx="165" ry="15" fill="#10240f" opacity=".18"/><rect x="905" y="482" width="30" height="58" fill="#a4503f"/><rect x="901" y="476" width="38" height="8" rx="1.5" fill="#7c3a35"/><rect x="725" y="608" width="256" height="122" fill="url(#mur)"/><rect x="725" y="719" width="256" height="11" fill="#8c8479"/><path d="M698 617L760 503H946L1008 617Z" fill="url(#tag)"/><g stroke="#5e1f16" stroke-width="1.6" opacity=".28">`;
    for (let y = 515; y < 612; y += 11) { const w = ((y - 503) / 114) * 62; s += `<path d="M${n(760 - w)} ${y}H${n(946 + w)}" stroke-dasharray="9 1.5"/>`; }
    return s + `</g><rect x="757" y="499" width="192" height="8" rx="4" fill="#8e3b2b"/><path d="M698 617H1008" stroke="#fbf7ee" stroke-width="6"/><path d="M818 568V540L853 514L888 540V568Z" fill="#f4ede1"/><path d="M804 548L853 507L902 548L895 554L853 521L811 554Z" fill="#8e3b2b"/>`;
  };
  const dør = (f, pynt = '') => `<rect x="830" y="640" width="46" height="90" fill="#fbf7ee"/><rect x="835" y="645" width="36" height="85" fill="${f}"/><rect x="841" y="652" width="24" height="16" fill="url(#rude)"/>${pynt}${cirk(866, 696, 1.8, '#ffd27a')}<path d="M822 730h62v8h-62Z" fill="#cfc8bb"/>`;
  const altankasse = (x, f) => { let s = `<rect x="${x}" y="690" width="56" height="9" rx="2" fill="#8a5a3c"/>`; for (let i = 0; i < 9; i++) s += cirk(x + 4 + i * 6, 689 - (i % 2) * 4, 4.4, i % 3 === 1 ? '#4f9a3f' : f[i % f.length]); return s; };
  const stang = (vimpel) => `<path d="M1030 738V392" stroke="#fdfbf5" stroke-width="5"/><path d="M1030 738V392" stroke="#b9b4aa" stroke-width="1.5" transform="translate(1.8 0)"/>${cirk(1030, 388, 6, '#f2c14e')}<rect x="1020" y="728" width="20" height="12" rx="2" fill="#9a958c"/>` + (vimpel ? `<path d="M1027 398L895 420L1027 412Z" fill="#c8202f"/><path d="M1027 403.5L895 420L1027 406.5Z" fill="#fff"/>` : '');

  // --- små motiver ---
  const får = (sort) => `<path d="M-14 -10V0M-6 -9V0M8 -9V0M15 -10V0" stroke="#3b3330" stroke-width="3.4"/>${[[-14, -20, 9], [-5, -25, 10], [7, -25, 10], [15, -19, 9], [0, -17, 12], [-10, -14, 8], [10, -14, 8]].map(([x, y, r]) => cirk(x, y, r, sort ? '#6d625c' : '#fbf8f0')).join('')}<ellipse cx="-25" cy="-24" rx="6" ry="8" fill="#3b3330" transform="rotate(20 -25 -24)"/><path d="M-20 -30l7 -2M-29 -30l-4 1" stroke="#3b3330" stroke-width="3" stroke-linecap="round"/>${cirk(-27, -26, 1.2, '#fff')}`;
  const græskar = () => `<ellipse rx="26" ry="5" cy="0" fill="#2c1b0f" opacity=".25"/>${[[-15, 9], [15, 9], [-8, 10.5], [8, 10.5], [0, 11]].map(([x, r], i) => `<ellipse cx="${x}" cy="-15" rx="${r}" ry="15" fill="${['#d9661b', '#d9661b', '#ee7d24', '#ee7d24', '#ff9836'][i]}"/>`).join('')}<path d="M-3 -28q0 -9 6 -11l3 3q-5 3 -4 8Z" fill="#5f7a34"/>`;
  const svamp = () => `<path d="M-4.5 0Q-3 -9 -4 -16H4Q3 -9 4.5 0Z" fill="#fff4e2"/><path d="M-15 -14Q-13 -30 0 -30T15 -14Q0 -9 -15 -14Z" fill="#d83a2c"/>${cirk(-6, -21, 2.2, '#fff')}${cirk(3, -25, 1.9, '#fff')}${cirk(8, -18, 2.2, '#fff')}${cirk(0, -17, 1.5, '#fff')}`;
  const blad = (f) => `<path d="M0 9V-9M0 -10Q8 -5 6 2Q3 7 0 7Q-3 7 -6 2Q-8 -5 0 -10Z" fill="${f}" stroke="#7a3d14" stroke-width=".8"/>`;
  const LØV = ['#e8792b', '#f2b134', '#c8402a', '#d9952c', '#f0883a'];
  const dompap = () => `<path d="M-9 0Q-10 -13 1 -15Q11 -14 10 -5L20 3L9 1Q2 6 -4 4Z" fill="#7f8ea3"/><path d="M-9 0Q-11 -11 -3 -13Q3 -6 1 4Q-5 6 -9 0Z" fill="#ef5a48"/><path d="M-10 -9Q-7 -17 1 -16Q5 -15 5 -12Q-2 -12 -10 -9Z" fill="#1d2230"/><path d="M-10 -10l-5 2 5 2Z" fill="#1d2230"/>${cirk(-5, -11.5, 1.1, '#fff')}<path d="M8 -2L20 3L9 1Z" fill="#1d2230"/>`;
  const gave = (w, h, f, b) => `<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" fill="${f}"/><rect x="${-w / 2 - 2}" y="${-h}" width="${w + 4}" height="${n(h * 0.24)}" fill="${f}"/><path d="M0 0V${-h}M${-w / 2 - 2} ${n(-h * 0.76)}H${w / 2 + 2}" stroke="${b}" stroke-width="5"/><path d="M0 ${-h}q-15 -2 -13 -10t13 10q15 -2 13 -10t-13 10Z" fill="none" stroke="${b}" stroke-width="4"/><path d="M${w / 2} 0V${-h}h-6V0Z" fill="#000" opacity=".1"/>`;
  const ballon = (f) => `<path d="M0 30Q5 60 -2 92" fill="none" stroke="#fff" stroke-width="1.3" opacity=".75"/><path d="M0 24l-4 7h8Z" fill="${f}"/><ellipse rx="20" ry="25" fill="${f}"/><ellipse cx="-7" cy="-9" rx="4.5" ry="7.5" fill="#fff" opacity=".45" transform="rotate(20 -7 -9)"/>`;
  const FEST = ['#e0263c', '#ffffff', '#ffc93c', '#3fa7e0', '#ff7fae', '#55c08a'];
  const dannebrog = (w, spejl) => { const h = (w * 28) / 37, e = w / 37; return `<g${spejl ? ` transform="translate(${n(w)} 0) scale(-1 1)"` : ''}><rect width="${n(w)}" height="${n(h)}" fill="#cf1f33"/><path d="M${n(12 * e)} 0h${n(4 * e)}v${n(h)}h${n(-4 * e)}ZM0 ${n(12 * e)}h${n(w)}v${n(4 * e)}H0Z" fill="#fff"/></g>`; };

  const LANDSKAB = {
    forår: {
      himmel: ['#2c76b6', '#5ba3d3', '#a5d2e6', '#f0dfc8'], bakke: '#7fb488', mark: ['#f4d742', '#d9b92c'], græs: ['#8cc95c', '#5da044'], for: ['#a0d868', '#62a848'], mur: ['#fdf3dc', '#efdcb8'], rude: ['#d3ebf5', '#9cc6da'], glød: 0,
      skov: ['#a8d06a', '#8fc257', '#bfdc7c'], sti: '#e3d2ae', dør: '#3f7f63', gardin: '#ff9cc2',
      kroner: [[['#5f9a3c', '#86c04f', '#b5dd78']], [['#e58cb0', '#f8b4cd', '#ffdbe7'], ['#ffffff', '#ffe9f1']]],
    },
    sommer: {
      himmel: ['#1767b4', '#3a94da', '#84c6ee', '#d9eff2'], bakke: '#6da86c', mark: ['#ecc764', '#cf9f3e'], græs: ['#6dbb4c', '#3f8f3a'], for: ['#86cd58', '#46993e'], mur: ['#fff6e2', '#f1dfbd'], rude: ['#d3ebf5', '#8fc0da'], glød: 0,
      skov: ['#4c9147', '#3f8340', '#5aa050'], sti: '#e8d6ae', dør: '#1f6f9f', gardin: '#ffd24a',
      kroner: [[['#2f7a35', '#4a9c42', '#7cc25a']], [['#35803a', '#55a848', '#86ca62'], ['#e23b30', '#f0584a']]],
    },
    efterår: {
      himmel: ['#41527f', '#80789a', '#d79c80', '#f8cb8c'], bakke: '#9a7a62', mark: ['#8f6240', '#6d472d'], græs: ['#a5a04c', '#6f7634'], for: ['#b7a952', '#77773a'], mur: ['#f7e6c8', '#e2c59a'], rude: ['#ffe7a6', '#ffb455'], glød: 0.55,
      skov: ['#c9772e', '#b5562a', '#d99a35', '#8f8a3c'], sti: '#cbb088', dør: '#7a3a24', gardin: '#d9662b',
      kroner: [[['#b04a1e', '#dd7429', '#f5a544']], [['#a8321f', '#cf4b2b', '#ee7e47']], [['#c08a1c', '#e5b233', '#f8d76a']]],
    },
    vinter: {
      himmel: ['#477aab', '#82aed2', '#c3dbed', '#f9e0d2'], bakke: '#a9bfdc', mark: ['#dfe9f6', '#b7cae3'], græs: ['#f2f7fd', '#bfd1e8'], for: ['#ffffff', '#c9d9ee'], mur: ['#eadfd6', '#d6c4b6'], rude: ['#ffe7a6', '#ffb455'], glød: 0.5,
      sti: '#cddaec', dør: '#2a5d86', gardin: '#6fa6d6',
    },
  };

  // Det, der er særligt for hver årstid. Kaldes ved [bagved huset, foran huset, helt forrest]
  const MOTIV = {
    forår: [
      () => '',
      () => løvtræ(640, 752, 275, ['#e58cb0', '#f9bbd2', '#ffe3ec'], ['#fff', '#ffeef4']) + `<g transform="translate(672 604)"><path d="M-13 -14L0 -26L13 -14V20H-13Z" fill="#b98453"/><path d="M-17 -12L0 -28L17 -12" fill="none" stroke="#7a4f2c" stroke-width="5"/>${cirk(0, -2, 5.5, '#3a2415')}<path d="M0 8v5" stroke="#7a4f2c" stroke-width="2.5"/></g>` + flyt(1092, 756, 1.35, får()) + flyt(1142, 764, 0.8, får()) + flyt(1050, 768, 0.72, får(true)),
      () => bed([['påskelilje', 672, 868, 1.5], ['tulipan', 694, 874, 1.5, '#ff6f91'], ['påskelilje', 716, 866, 1.65], ['tulipan', 740, 873, 1.5, '#ffb13d'], ['påskelilje', 762, 869, 1.4], ['tulipan', 905, 871, 1.5, '#b96be0'], ['påskelilje', 928, 866, 1.6], ['tulipan', 951, 872, 1.5, '#ff6f91']].concat([700, 790, 840, 870, 985, 1040, 430, 300].map((x, i) => ['anemone', x, 806 + (i % 3) * 14, 1.3]))),
    ],
    sommer: [
      () => `<rect y="566" width="1600" height="110" fill="url(#hav)"/><g stroke="#fff" stroke-width="2" opacity=".4"><path d="M470 590h40M560 604h50M640 584h30M1040 588h46M1110 602h36M1180 582h30"/></g>`,
      () => `<ellipse cx="640" cy="754" rx="105" ry="13" fill="#10240f" opacity=".2"/><path d="M640 752V560" stroke="#f3ead8" stroke-width="6"/><path d="M528 622Q640 480 752 622Q724 606 696 622Q668 606 640 622Q612 606 584 622Q556 606 528 622Z" fill="#fff6e6"/><path d="M640 551Q588 560 584 622Q556 606 528 622Q570 566 640 551ZM640 551Q640 580 640 622Q668 606 696 622Q692 566 640 551Z" fill="#ff7f66"/>${cirk(640, 549, 5, '#ffd24a')}<path d="M572 692H708L700 700H580ZM590 700L580 752M690 700L700 752" fill="#c98f55" stroke="#a87343" stroke-width="6"/><path d="M600 660h24l-3 32h-18Z" fill="#ffe27a" opacity=".9"/><path d="M624 667q10 0 7 10t-9 8" fill="none" stroke="#e8f6fb" stroke-width="3"/>${cirk(612, 662, 6, '#ffd21f')}<path d="M648 680H694L688 692H654Z" fill="#fff"/>${[[656, 678], [666, 674], [677, 678], [686, 675], [671, 668]].map(([x, y]) => cirk(x, y, 6, '#e2312f') + `<path d="M${x - 4} ${y - 5}l4 2 4 -2" stroke="#3f8f3a" stroke-width="2.4" fill="none"/>`).join('')}` + `<g transform="translate(1085 750)"><path d="M-14 -30L-24 0M14 -30L24 0M0 -28V-2" stroke="#4a4f57" stroke-width="4"/><path d="M-28 -50Q-26 -24 0 -24T28 -50Z" fill="#2b2f36"/><path d="M-28 -53Q-24 -78 0 -78T28 -53Z" fill="#3a4048"/><path d="M-7 -80h14v-5h-14Z" fill="#c98f55"/><path d="M-20 -62Q-16 -72 -6 -73" stroke="#8b939e" stroke-width="3" fill="none" stroke-linecap="round"/></g>`,
      () => `<g transform="translate(925 868)"><ellipse rx="62" ry="17" fill="#1f86c4"/><ellipse cy="-8" rx="62" ry="17" fill="#fff"/><ellipse cy="-8" rx="54" ry="12.5" fill="#4fc0ee"/><path d="M-36 -10q8 -4 16 0t16 0M4 -4q8 -4 16 0t16 0" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/><path d="M-62 -8q0 8 6 12v-2q-4 -4 -5 -10ZM62 -8q0 8 -6 12Z" fill="#ff7f66"/>${cirk(22, -22, 13, '#fff')}<path d="M22 -35Q10 -26 14 -12Q22 -8 22 -9Q17 -22 22 -35ZM22 -35Q36 -30 35 -20Q31 -12 28 -11Q30 -24 22 -35Z" fill="#ff5a4d"/></g>` + bed([['valmue', 670, 872, 1.5], ['margerit', 688, 868, 1.4], ['valmue', 708, 876, 1.65], ['margerit', 728, 870, 1.5], ['valmue', 750, 874, 1.4], ['solsikke', 1130, 806, 1.3], ['solsikke', 1164, 802, 1.5], ['solsikke', 1200, 806, 1.25], ['margerit', 780, 812, 0.9], ['margerit', 985, 806, 0.9]]),
    ],
    efterår: [
      () => '',
      () => {
        let s = løvtræ(640, 752, 285, ['#c25a1f', '#ec8a2f', '#fbbd5c'], ['#f7d060', '#cf4b2b']) + '<path d="M560 760Q590 716 640 728T724 760Z" fill="#c9672a"/>';
        for (let i = 0; i < 42; i++) { const t = rnd(-1, 1); s += flyt(642 + t * 82, 758 - (1 - t * t) * rnd(0, 30), n(rnd(0.6, 0.9)), blad(LØV[i % 5]), Math.round(rnd(360))); }
        s += `<path d="M742 758L706 668" stroke="#b58a56" stroke-width="4"/><path d="M728 762q14 -10 30 -4M731 760v8M738 757v9M746 756v9M754 757v8" stroke="#6a6a6a" stroke-width="2.4" fill="none"/>`;
        return s + `<g transform="translate(1085 752)"><ellipse cy="2" rx="58" ry="7" fill="#2c1b0f" opacity=".22"/>${cirk(-13, -33, 9, '#cf3b2c')}${cirk(3, -37, 10, '#e2512f')}${cirk(18, -34, 9, '#d9452c')}${cirk(-3, -46, 8, '#b9cf4a')}${cirk(11, -47, 8, '#cf3b2c')}<path d="M-34 -36H32L20 -10H-18Z" fill="#3f7a5a"/><path d="M30 -34L68 -44M20 -10L46 0" stroke="#7a4f2c" stroke-width="5" stroke-linecap="round"/>${cirk(-20, -7, 10, '#3a3330')}${cirk(-20, -7, 4, '#b9b2a8')}</g>`;
      },
      () => flyt(905, 872, 1.35, græskar()) + flyt(955, 876, 1, græskar()) + flyt(935, 882, 0.7, græskar()) + flyt(682, 874, 1.5, svamp()) + flyt(714, 880, 1.1, svamp()) + flyt(744, 872, 1.25, svamp()) + [[770, 850], [800, 862], [850, 845], [880, 866], [640, 846], [1010, 850], [560, 790], [1080, 806]].map(([x, y], i) => flyt(x, y, 0.95, blad(LØV[i % 5]), i * 47)).join(''),
    ],
    vinter: [
      () => '',
      () => gran(610, 752, 250, 0) + `<g transform="translate(700 752)"><path d="M0 0V-88" stroke="#7a5136" stroke-width="7"/><ellipse cy="2" rx="22" ry="5" fill="#b9cce6"/><path d="M-36 -88H36V-81H-36Z" fill="#9a6a44"/><path d="M-26 -88V-120M26 -88V-120" stroke="#7a5136" stroke-width="4"/><path d="M-42 -118L0 -146L42 -118Z" fill="#8a5a3c"/><path d="M-46 -117Q-20 -142 0 -152Q20 -142 46 -117Q30 -122 20 -119T0 -121T-22 -119T-46 -117Z" fill="#fff"/>${flyt(-14, -91, 0.95, dompap())}${flyt(17, -91, 0.8, dompap())}</g>` + `<g transform="translate(1085 748)"><ellipse cy="7" rx="42" ry="8" fill="#a9bfdc" opacity=".7"/>${cirk(0, -22, 30, '#fff')}${cirk(0, -66, 21, '#fff')}${cirk(0, -97, 15, '#fff')}<path d="M18 -44A30 30 0 0 1 10 6A34 34 0 0 0 18 -44Z" fill="#cfdcef"/><path d="M-16 -84q16 9 32 0v7q-16 9 -32 0Z" fill="#2f7fc0"/><path d="M6 -78l9 24h-9l-6 -22Z" fill="#256aa3"/><path d="M-16 -104Q-15 -124 0 -124T16 -104Z" fill="#e2574a"/><rect x="-18" y="-108" width="36" height="8" rx="4" fill="#fff4ee"/>${cirk(0, -126, 6, '#fff4ee')}${cirk(-5, -97, 1.9, '#1c1c28')}${cirk(5, -97, 1.9, '#1c1c28')}<path d="M0 -94l15 3l-15 2Z" fill="#ff8a3c"/><path d="M-5 -87q5 4 10 0" fill="none" stroke="#1c1c28" stroke-width="1.5"/>${cirk(0, -64, 2, '#1c1c28')}${cirk(0, -55, 2, '#1c1c28')}<path d="M-20 -70l-22 -12M20 -70l23 -15" stroke="#5a3d2c" stroke-width="3.4" stroke-linecap="round"/></g>`,
      () => `<g transform="translate(925 872)"><path d="M-52 -4Q-64 -6 -62 -22M-62 -4H46Q64 -6 66 -30" fill="none" stroke="#8a4a2c" stroke-width="5" stroke-linecap="round"/><path d="M-40 -4V-20M-4 -4V-20M34 -4V-20" stroke="#8a4a2c" stroke-width="5"/><path d="M-54 -26H48V-19H-54Z" fill="#d9924e"/><path d="M-54 -26H48V-23H-54Z" fill="#f0b476"/><path d="M66 -30Q86 -20 96 -4" fill="none" stroke="#d23a32" stroke-width="2.5"/></g>` + bed([['erantis', 668, 870, 1.5], ['vintergæk', 686, 876, 1.5], ['erantis', 704, 872, 1.6], ['vintergæk', 722, 870, 1.6], ['vintergæk', 742, 877, 1.5], ['erantis', 760, 872, 1.5]]),
    ],
  };
  const FESTMOTIV = [
    () => '',
    () => {
      let s = `<ellipse cx="640" cy="754" rx="104" ry="12" fill="#10240f" opacity=".2"/>` + [[566, 560, 0], [598, 528, 4], [628, 566, 2]].map(([x, y, i]) => `<path d="M${x} ${y + 24}Q${x + 6} ${y + 80} 572 676" stroke="#fff" stroke-width="1.3" fill="none" opacity=".8"/>` + flyt(x, y, 1.05, `<ellipse rx="20" ry="25" fill="${FEST[i]}"/><path d="M0 24l-4 7h8Z" fill="${FEST[i]}"/><ellipse cx="-7" cy="-9" rx="4.5" ry="7.5" fill="#fff" opacity=".45"/>`)).join('');
      s += `<path d="M552 678H728L738 754Q640 764 542 754Z" fill="#fffdf8"/><path d="M552 678l15 24 14 -24 15 24 14 -24 15 24 15 -24 15 24 14 -24 15 24 14 -24 15 24 15 -24Z" fill="#cf1f33"/><ellipse cx="640" cy="678" rx="89" ry="9" fill="#fff"/>`;
      // lagkage
      s += `<ellipse cx="652" cy="677" rx="52" ry="7" fill="#dfe6f2"/><path d="M608 628V670Q652 682 696 670V628Z" fill="#fff6e6"/><path d="M608 638Q652 650 696 638V646Q652 658 608 646ZM608 654Q652 666 696 654V661Q652 673 608 661Z" fill="#e8a55c"/><path d="M608 646Q652 658 696 646V649Q652 661 608 649Z" fill="#e2446a"/><ellipse cx="652" cy="628" rx="44" ry="9" fill="#fff"/>`;
      for (let i = 0; i < 7; i++) s += cirk(616 + i * 12, 630 + Math.sin((i / 6) * Math.PI) * 5, 5, '#e2312f');
      for (let i = 0; i < 5; i++) s += `<rect x="${626 + i * 12}" y="600" width="4.5" height="25" fill="${['#3fa7e0', '#ff7fae', '#ffc93c', '#55c08a', '#3fa7e0'][i]}"/><path d="M${626 + i * 12} 606l4.5 -3M${626 + i * 12} 614l4.5 -3" stroke="#fff" stroke-width="1.5"/>`;
      s += flag(716, 674, 10) + flag(592, 674, -8);
      // flagallé langs stien
      for (const [x, y, k] of [[806, 768, 1], [786, 806, 1.3], [902, 768, 1], [918, 806, 1.3]]) s += `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0V-50" stroke="#fdfbf5" stroke-width="3"/>${cirk(0, -51, 2.5, '#f2c14e')}<g transform="translate(${x < 850 ? -27 : 1} -49)">${dannebrog(26, x < 850)}</g></g>`;
      return s + flyt(1085, 754, 1, gave(58, 44, '#3fa7e0', '#fff')) + flyt(1124, 758, 1, gave(38, 32, '#ffc93c', '#cf1f33')) + flyt(1080, 710, 1, gave(36, 28, '#ff7fae', '#fff'));
    },
    () => flyt(694, 876, 1.1, gave(56, 46, '#cf1f33', '#ffe08a')) + flyt(744, 880, 1.1, gave(38, 34, '#55c08a', '#fff')) + flyt(925, 876, 1.1, gave(64, 40, '#7d6be0', '#ffc93c')) + flyt(918, 832, 1.1, gave(40, 28, '#ffffff', '#cf1f33')),
  ];

  const vimpler = (tekst, y, først) => {
    const b = 47, x0 = 800 - (tekst.length * b) / 2, x1 = 1600 - x0;
    const bue = (x) => { const t = (x - x0 + 40) / (x1 - x0 + 80); return y + 88 * t * (1 - t); };
    let s = `<path d="M${n(x0 - 40)} ${y}Q800 ${y + 44} ${n(x1 + 40)} ${y}" fill="none" stroke="#fff" stroke-width="3"/>`;
    [...tekst].forEach((c, i) => {
      const x = x0 + b * (i + 0.5), f = ['#cf1f33', '#ffffff', '#ffc93c', '#2f8fd0'][(i + først) % 4];
      if (c === ' ') return;
      s += `<g transform="translate(${n(x)} ${n(bue(x))}) rotate(${n((800 - x) * -0.012)})"><path d="M-21.5 0H21.5V42L0 56L-21.5 42Z" fill="${f}"/><path d="M-21.5 0H21.5V5H-21.5Z" fill="#000" opacity=".12"/><text y="35" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="33" fill="${f === '#ffffff' ? '#cf1f33' : f === '#ffc93c' ? '#5a2a00' : '#fff'}">${c}</text></g>`;
    });
    return s;
  };

  const MØLLER = [[534, 590, 1, 9], [1094, 572, 0.72, 7.5]]; // x, fod, størrelse, sekunder pr. omgang
  const tegnÅr = (tid, navn) => {
    startfrø(23);
    lys.length = 0;
    const L = LANDSKAB[tid], sne = tid === 'vinter';
    const stop = (id, f) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${f.map((c, i) => `<stop offset="${n(i / (f.length - 1))}" stop-color="${c}"/>`).join('')}</linearGradient>`;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><linearGradient id="himmel" x1="0" y1="0" x2="0" y2="1">${L.himmel.map((c, i) => `<stop offset="${[0, 0.3, 0.55, 0.72][i]}" stop-color="${c}"/>`).join('')}</linearGradient>${stop('bak', L.mark)}${stop('græs', L.græs)}${stop('for', L.for)}${stop('mur', L.mur)}${stop('rude', L.rude)}${stop('tag', ['#c4573f', '#a33f2c'])}${stop('hav', ['#2f86c4', '#6fbbe0'])}<radialGradient id="glød"><stop offset="0" stop-color="#ffcf7a" stop-opacity="${L.glød}"/><stop offset="1" stop-color="#ffb55a" stop-opacity="0"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#himmel)"/>`;
    s += MOTIV[tid][0]();
    const forrest = navn ? FESTMOTIV : MOTIV[tid];
    s += `<path d="${tid === 'sommer' ? 'M0 610Q150 560 330 612T520 664H1080Q1120 610 1240 590T1600 612V900H0Z' : 'M0 640Q200 560 430 610T820 600T1210 585T1600 625V900H0Z'}" fill="${L.bakke}"/>`;
    for (const [x, y, k] of MØLLER) s += `<path d="M${x - 2} ${n(y - 170 * k)}h4l3 ${n(170 * k + 40)}h-10Z" fill="#fdfdfb"/>`;
    // fjern skov
    for (let x = 10, i = 0; x < W; x += rnd(20, 36), i++) {
      if (tid === 'sommer' && x > 440 && x < 1150) continue;
      if (sne) { s += gran(x, 640 + rnd(-12, 14), rnd(46, 84), 1); continue; }
      const r = rnd(17, 30), y = 628 + rnd(-10, 10), f = L.skov[i % L.skov.length];
      s += cirk(x, y - r * 0.4, r, f) + cirk(x - r * 0.3, y - r * 0.75, r * 0.5, '#fff', 0.13);
    }
    // kirke og gård, uden sne på taget når der ikke er sne
    const bar = (t, par) => (sne ? t : par.reduce((a, [f, til]) => a.split(f).join(til), t));
    s += bar(kirke(), [['#cbc5d6', '#fbf6ec'], ['#b7b2c8', '#ece4d8'], ['#dbe5fa', '#b5533a'], ['#eef4ff', '#b5533a']]);
    s += `<path d="M0 690Q260 610 520 660T980 650T1330 625T1600 665V900H0Z" fill="url(#bak)"/>`;
    if (!sne) s += `<g fill="none" stroke="#fff" stroke-width="2.5" opacity=".16"><path d="M0 712Q260 634 520 680T980 672T1330 648T1600 688M0 736Q260 660 520 702T980 696T1330 674T1600 712"/></g>`;
    [[40, 705, 165], [120, 690, 130], [205, 700, 185], [470, 682, 120], [1160, 664, 105], [1440, 668, 150], [1530, 690, 190], [1585, 680, 140]].forEach(([x, y, h], i) => {
      s += sne ? gran(x, y, h, i % 2) : i % 3 === 1 ? granBar(x, y, h, ['#3b7a50', '#2b6240']) : løvtræ(x, y, h * 0.95, L.kroner[i % L.kroner.length][0], null, false);
    });
    s += bar(gård(), [['#8c86a3', '#f6ead6'], ['#d6e1f8', '#a5834f']]);
    s += `<path d="M0 760Q240 690 560 716T1040 712T1600 742V900H0Z" fill="url(#græs)"/>`;
    s += stang(!navn);
    s += sne ? hus() : husBar();
    s += vindue(840, 534, 26, 26, false, L.gardin) + vindue(746, 638, 50, 46, false, L.gardin) + vindue(908, 638, 50, 46, false, L.gardin);
    if (tid === 'forår' || tid === 'sommer') s += altankasse(743, tid === 'forår' ? ['#ffe45c', '#ff9cc2'] : ['#e8402f', '#ff7f66']) + altankasse(905, tid === 'forår' ? ['#ffe45c', '#ff9cc2'] : ['#e8402f', '#ff7f66']);
    s += dør(L.dør, tid === 'efterår' ? `<g transform="translate(853 688)">${[0, 60, 120, 180, 240, 300].map((v, i) => `<g transform="rotate(${v}) translate(0 -9) scale(.75)">${blad(LØV[i % 5])}</g>`).join('')}</g>` : tid === 'forår' ? flyt(853, 688, 1.2, kronblade(8, '#fff', 2.4, 4.5, '#ffd92e', 3.4)) : '');
    s += `<path d="M826 738Q800 790 700 900H900Q880 800 882 738Z" fill="${L.sti}" opacity=".9"/>`;
    s += forrest[1]();
    if (navn && sne) s += gran(1190, 762, 225, 0) + gran(440, 770, 235, 0);
    else if (sne) s += gran(1200, 762, 225, 0) + gran(440, 770, 235, 0);
    else { const k = L.kroner; s += løvtræ(1205, 764, 235, ...k[1 % k.length]) + løvtræ(440, 772, 245, ...k[k.length - 1]); }
    s += sne ? gran(1465, 780, 290, 0) + gran(275, 785, 300, 0) : løvtræ(1465, 782, 300, ...L.kroner[0]) + løvtræ(262, 787, 310, ...L.kroner[0]);
    s += `<path d="M0 815Q300 770 640 812Q720 822 790 824Q900 822 990 806Q1300 772 1600 818V900H0Z" fill="url(#for)"/>`;
    if (navn) for (const [a, b] of [[20, 660], [980, 1590]]) {
      s += hegn(a, b, tid);
      for (let x = a + 25, i = 0; x < b; x += 68, i++) s += flyt(x, 770, 0.8, ballon(FEST[i % 6]));
    } else s += hegn(20, 660, tid) + hegn(980, 1590, tid);
    s += `<path d="M0 872Q360 846 800 878T1600 866V900H0Z" fill="${L.for[0]}"/>`;
    s += forrest[2]();
    lys.length = 0;
    return s + '</svg>';
  };
  const hegn = (fra, til, tid) => {
    const fra0 = lys.length;
    let s = stakit(fra, til, { forår: '#5c9a45', sommer: '#4a8f3d', efterår: '#a8642c', vinter: 'none' }[tid]);
    if (tid === 'forår' || tid === 'sommer') s = s.split('#5d4a55').join('#fbf8f0').split('#4a3b46').join('#ddd6c8');
    if (tid !== 'vinter') lys.splice(fra0).forEach(([x, y], i) => {
      s += tid === 'efterår' ? flyt(x, y, 0.85, blad(LØV[i % 5]), i * 40) : flyt(x, y + 2, 1.2, tid === 'forår' ? kronblade(6, ['#ffffff', '#ffe45c', '#ffb3cd'][i % 3], 2.4, 3.4, '#f3b81c', 2) : kronblade(5, ['#ff5a6e', '#ffffff', '#ffc93c'][i % 3], 2.9, 3.6, '#ffd92e', 2));
    });
    return tid === 'efterår' ? s.split('fill="#fff"/>').join('fill="#7a6672"/>') : s;
  };

  // Guirlanden under toplinjen
  const PYNT = {
    forår: () => [[10, 6, 0], [42, 12, 1], [78, 7, 2], [120, 5, 0], [162, 12, 1], [198, 7, 2], [226, 5, 0]].map(([x, y, t]) => flyt(x, y + 5, [1, 0.95, 0.9][t], t === 2 ? `<path d="M-6 -6q0 -4 1.5 -5l3 3 1.5 -4 1.5 4 3 -3q1.5 1 1.5 5q0 9 -6 9t-6 -9Z" fill="#ff8fb5"/>` : t ? kronblade(6, '#ffe45c', 3, 4.6, '#ff9f1c', 3.4) : kronblade(6, '#fff', 2.6, 3.8, '#f3c92e', 2.2))),
    sommer: () => [[14, 7, 0], [46, 12, 1], [84, 8, 2], [120, 5, 0], [160, 12, 1], [196, 8, 2], [228, 5, 0]].map(([x, y, t]) => flyt(x, y + 5, 1, t === 0 ? kronblade(10, '#fff', 1.5, 3.6, '#ffc928', 2.6) : t === 1 ? kronblade(12, '#ffc21f', 1.7, 4.2, '#6a3d1c', 3.6) : `<path d="M0 9Q-7 3 -6 -3Q-3 -6 0 -4Q3 -6 6 -3Q7 3 0 9Z" fill="#ec3b34"/><path d="M-5 -4L0 -2L5 -4L2 -6V-8H-2V-6Z" fill="#4f9a3f"/><path d="M-3 0v1M3 0v1M0 3v1" stroke="#ffe08a" stroke-width="1.2"/>`)),
    efterår: () => [[8, 6], [34, 10], [58, 9], [86, 7], [122, 6], [150, 10], [178, 9], [206, 7]].map(([x, y], i) => i % 4 === 2 ? flyt(x, y + 5, 1, cirk(-4, 1, 3.6, '#d8332a') + cirk(4, 0, 3.6, '#c42a22') + cirk(0, 5, 3.6, '#e8473a')) : flyt(x, y + 5, 0.95, blad(LØV[i % 5]), i * 53 - 60)),
    vinter: () => [[6, 13], [18, 20], [29, 10], [52, 15], [64, 24], [75, 12], [98, 18], [110, 11], [128, 16], [139, 23], [150, 11], [172, 18], [184, 25], [195, 12], [218, 15], [230, 21]].map(([x, h]) => `<path d="M${x - 4.5} 0H${x + 4.5}L${x} ${h}Z" fill="url(#is)"/>`).concat([[40, 13], [120, 13], [206, 13]].map(([x, y]) => `<g transform="translate(${x} ${y})" stroke="#fff" stroke-width="1.5" stroke-linecap="round">${[0, 60, 120].map((v) => `<path d="M0 -7V7M-2.5 -5.5L0 -3.5L2.5 -5.5M-2.5 5.5L0 3.5L2.5 5.5" fill="none" transform="rotate(${v})"/>`).join('')}</g>`)),
    fødselsdag: () => [0, 1, 2, 3, 4, 5].map((i) => { const x = 5 + i * 40, y = [2, 7, 5, 2, 7, 5][i]; return i % 2 ? flyt(x + 14, y + 9, 1, `<path d="M-9 -8H9L0 9Z" fill="${['#ffc93c', '#3fa7e0', '#ff7fae'][(i - 1) / 2]}"/>`) : `<g transform="translate(${x} ${y})">${dannebrog(26)}</g>`; }),
  };
  const pyntekæde = (tema, glimt) => {
    let s = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="26">`;
    const snor = { forår: '#5c9a45', sommer: '#4a8f3d', efterår: '#8a5a30', fødselsdag: '#fff' }[tema];
    if (glimt) s += ({ forår: [[42, 17], [162, 17]], sommer: [[46, 17], [160, 17]], vinter: [[40, 13], [120, 13], [206, 13]] }[tema] || []).map(([x, y]) => cirk(x, y, 8, '#fff', 0.16) + `<path d="M${x} ${y - 5}V${y + 5}M${x - 5} ${y}H${x + 5}" stroke="#fff" stroke-width="1" opacity=".7"/>`).join('');
    else s += (snor ? `<path d="M0 0Q30 11 60 3T120 0Q150 11 180 3T240 0" fill="none" stroke="${snor}" stroke-width="${tema === 'fødselsdag' ? 1.6 : 2.6}"/>` : '<defs><linearGradient id="is" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#9fd4f7" stop-opacity=".75"/></linearGradient></defs><path d="M0 0H240V3Q228 6 216 3T192 3T168 3T144 3T120 3T96 3T72 3T48 3T24 3T0 3Z" fill="#fff"/>') + PYNT[tema]().join('');
    return url(s + '</svg>');
  };

  // [toplinje, baggrund, kort (rgb), fast kort, primær, tekst på primær, accent, tekst, svag tekst, ikon, slukket ikon, menu (rgb), emoji]
  const PALET = {
    forår: ['#25583f', '#0e2a22', '13,40,32', '#14382d', '#f6d860', '#22300c', '#ff9cc2', '#f4faf0', '#c3d9ca', '#a9dca0', '#8bae9a', '9,29,23', '🌷'],
    sommer: ['#0f5b86', '#0b2c42', '8,38,58', '#0f3a56', '#ffd24a', '#2a2205', '#ff8a70', '#f4fbff', '#c0dbe9', '#93d3f0', '#8bafc2', '6,28,44', '☀️'],
    efterår: ['#7a3413', '#2a1710', '45,23,14', '#3a2015', '#ffb44d', '#2e1604', '#ff8a5c', '#fff5ea', '#dfc7b3', '#f0b98a', '#b5947e', '29,15,9', '🍂'],
    vinter: ['#1f4a73', '#0e2033', '14,32,53', '#17304c', '#a6dcff', '#0c2236', '#ff8f86', '#f3f9ff', '#c0d3e4', '#9cc7ec', '#8ca6bf', '9,23,39', '❄️'],
    fødselsdag: ['#a81c30', '#24122c', '32,17,42', '#321c3e', '#ffd76a', '#331c05', '#ff8a9a', '#fff6f4', '#dccada', '#ffb3bd', '#ae95aa', '21,11,30', '🎂'],
  };
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const bland = (h, til, t) => '#' + rgb(h).map((c, i) => Math.round(c + (rgb(til)[i] - c) * t).toString(16).padStart(2, '0')).join('');
  const ÅRSFARVER = (tema) => {
    const [top, bund, kort, fast, p, påP, acc, tekst, svag, ikon, slukket, menu, emoji] = PALET[tema];
    const trin = [['05', '#000000', 0.88], ['10', '#000000', 0.79], ['20', '#000000', 0.63], ['30', '#000000', 0.43], ['40', '#000000', 0.22], ['50', '#000000', 0.1], ['60', p, 0], ['70', '#ffffff', 0.25], ['80', '#ffffff', 0.5], ['90', '#ffffff', 0.78], ['95', '#ffffff', 0.9]];
    const v = {
      'primary-color': p, 'rgb-primary-color': rgb(p), 'accent-color': acc, 'rgb-accent-color': rgb(acc), 'text-primary-color': påP, 'text-accent-color': påP,
      'primary-text-color': tekst, 'rgb-primary-text-color': rgb(tekst), 'secondary-text-color': svag, 'rgb-secondary-text-color': rgb(svag),
      'primary-background-color': bund, 'rgb-primary-background-color': rgb(bund), 'secondary-background-color': bland(fast, '#ffffff', 0.07), 'card-background-color': fast, 'rgb-card-background-color': rgb(fast), 'clear-background-color': bund,
      'ha-card-background': `rgba(${kort},.83)`, 'ha-card-border-color': `rgba(${rgb(p)},.24)`, 'divider-color': `rgba(${rgb(tekst)},.15)`, 'outline-color': `rgba(${rgb(tekst)},.19)`,
      'state-icon-color': ikon, 'state-inactive-color': slukket,
      'app-header-background-color': top, 'app-header-text-color': '#fffaf0', 'app-header-border-bottom': 'none', 'app-header-selection-bar-color': p, 'app-header-edit-background-color': bland(top, '#000000', 0.35),
      'sidebar-background-color': `rgba(${menu},.88)`, 'sidebar-text-color': tekst, 'sidebar-icon-color': bland(p, bund, 0.2), 'sidebar-selected-text-color': bland(p, '#ffffff', 0.25), 'sidebar-selected-icon-color': bland(p, '#ffffff', 0.25), 'sidebar-menu-button-background-color': top, 'sidebar-menu-button-text-color': '#fffaf0',
    };
    return `:root{--jul-on:transparent;--jul-vis:block;--jul-kaede:${pyntekæde(tema, false)};--jul-glimt:${pyntekæde(tema, true)};--jul-skygge:0 1px 2px rgba(${menu},1),0 0 5px rgba(${menu},.9),0 0 14px rgba(${menu},.85);--jul-top:"${emoji} ";--jul-soeg:rgba(${menu},.9);--jul-rod:${top};${Object.entries(v).map(([k, x]) => `--${k}:${x}!important`).join(';')};${trin.map(([k, til, t]) => `--ha-color-primary-${k}:${bland(p, til, t)}`).join(';')}}
@media (max-width:870px){:root{--sidebar-background-color:rgb(${menu})!important}}`;
  };

  const stjerner = () => {
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">`;
    for (let i = 0; i < 110; i++) { const y = rnd(0, 470); s += cirk(rnd(W), y, rnd(0.6, 1.8), '#fff', n(rnd(0.3, 0.95) * (1 - y / 640))); }
    return url(s + '</svg>');
  };
  const ÅRSSTIL = () => `
#jul-bag{background:var(--primary-background-color)}
.aar{position:absolute;background:center/100% 100% no-repeat}
.aar-dag,.aar-aften{transition:opacity 6s}.aar-aften,.nat .aar-dag{opacity:0}.nat .aar-aften{opacity:1}
.aar-moerke{inset:0;background:linear-gradient(rgba(5,8,34,.93),rgba(8,13,48,.8) 55%,rgba(8,14,46,.68))}
.aar-stjerner{inset:0;background-image:${stjerner()}}
.aar-rude{background:linear-gradient(90deg,transparent 47%,#f4efe6 47% 53%,transparent 53%),linear-gradient(transparent 39%,#f4efe6 39% 44%,transparent 44%),linear-gradient(#ffe7a6,#ffa63f);box-shadow:0 0 2.2vh 1vh rgba(255,181,90,.4)}
.aar-sky{animation:aar-sky linear infinite}
.aar-rund{animation:aar-rund linear infinite}
.aar-klip{animation:aar-klip 44s linear infinite}
.aar-gaas{animation:aar-gaas 75s linear infinite}
.aar-baad{animation:aar-baad 60s ease-in-out infinite alternate}
.aar-flag{transform-origin:100% 50%;animation:aar-flag 1.9s ease-in-out infinite alternate}
.aar-ballon{animation:aar-ballon linear infinite}
.aar-flagre{animation:aar-flagre 17s ease-in-out infinite}
.aar-flagre>div{position:absolute;inset:0;background:inherit;animation:aar-vinge .28s ease-in-out infinite alternate}
.aar-flagre{background-size:0 0}.aar-flagre>div{background-size:100% 100%}
.aar-flamme{transform-origin:50% 100%;border-radius:50% 50% 45% 45%/70% 70% 30% 30%;background:radial-gradient(closest-side at 50% 65%,#fff,#ffd24a 55%,#ff8a1f);box-shadow:0 0 1.6vh .5vh rgba(255,190,80,.55);animation:aar-flamme .5s ease-in-out infinite alternate}
@keyframes aar-sky{from{transform:translateX(-120%)}to{transform:translateX(700%)}}
@keyframes aar-rund{to{transform:rotate(360deg)}}
@keyframes aar-klip{0%{transform:translateX(0)}47%{transform:translateX(320%)}50%{transform:translateX(320%) scaleX(-1)}97%{transform:translateX(0) scaleX(-1)}100%{transform:translateX(0)}}
@keyframes aar-gaas{from{transform:translate(0,0)}to{transform:translate(-900%,-60%)}}
@keyframes aar-baad{from{transform:translateX(-10%) rotate(-1.5deg)}to{transform:translateX(50%) rotate(1.5deg)}}
@keyframes aar-flag{from{transform:skewY(-3.5deg) scaleX(1)}to{transform:skewY(3deg) scaleX(.94)}}
@keyframes aar-ballon{0%{transform:translate(0,0)}25%{transform:translate(30%,-260%)}50%{transform:translate(-15%,-520%)}75%{transform:translate(25%,-780%)}100%{transform:translate(0,-1050%)}}
@keyframes aar-flagre{0%,100%{transform:translate(0,0)}20%{transform:translate(260%,-180%)}40%{transform:translate(520%,-40%)}60%{transform:translate(380%,160%)}80%{transform:translate(120%,60%)}}
@keyframes aar-vinge{from{transform:scaleX(1)}to{transform:scaleX(.5)}}
@keyframes aar-flamme{from{transform:scale(1,1) rotate(-3deg)}to{transform:scale(.86,1.12) rotate(3deg)}}
@media (prefers-reduced-motion:reduce){.aar,.aar>div{animation:none!important}}`;

  // Det, der bevæger sig. Alt ligger i samme koordinater som tegningen.
  const liv = (scene, tid, navn) => {
    const ting = (klasse, x, y, w, h, svg, stil = '') => {
      const el = document.createElement('div');
      el.className = `aar ${klasse}`;
      el.style.cssText = `left:${((x * 100) / W).toFixed(2)}%;top:${((y * 100) / H).toFixed(2)}%;width:${((w * 100) / W).toFixed(2)}%;height:${((h * 100) / H).toFixed(2)}%;${stil}`;
      if (svg) el.style.backgroundImage = url(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${svg}</svg>`);
      scene.append(el);
      return el;
    };
    const lag = (klasse) => { const el = document.createElement('div'); el.className = `aar ${klasse}`; scene.append(el); };
    const sol = { forår: ['#fff3b8', 34], sommer: ['#ffe45c', 42], efterår: ['#ffd9a0', 38], vinter: ['#fff6e0', 30] }[tid];
    const solY = { forår: 190, sommer: 130, efterår: 400, vinter: 330 }[tid];
    ting('aar-dag', 1010, solY - 150, 300, 300, `<defs><radialGradient id="g"><stop offset="0" stop-color="${sol[0]}" stop-opacity=".8"/><stop offset=".35" stop-color="${sol[0]}" stop-opacity=".25"/><stop offset="1" stop-color="${sol[0]}" stop-opacity="0"/></radialGradient></defs><circle cx="150" cy="150" r="150" fill="url(#g)"/><circle cx="150" cy="150" r="${sol[1]}" fill="${sol[0]}"/>`);
    const sky = tid === 'efterår' ? ['#f3d3c0', 0.75] : ['#ffffff', tid === 'vinter' ? 0.75 : 0.9];
    for (const [y, w, s, f] of LET ? [[120, 220, 260, 0.45]] : [[90, 230, 260, 0.1], [190, 170, 200, 0.45], [60, 280, 320, 0.75]]) ting('aar-sky', 0, y, w, w * 0.4, `<g fill="${sky[0]}" opacity="${sky[1]}" transform="scale(${w / 200})"><ellipse cx="100" cy="62" rx="92" ry="16"/><circle cx="62" cy="46" r="24"/><circle cx="100" cy="34" r="32"/><circle cx="138" cy="46" r="23"/></g>`, `animation-duration:${s}s;animation-delay:-${n(s * f)}s`);
    // vindmøller
    for (const [x, y, k, d] of MØLLER) {
      const h = 170 * k, r = 72 * k;
      ting('aar-rund', x - r, y - h - r, 2 * r, 2 * r, `<g fill="#fff" transform="translate(${r} ${r})">${[0, 120, 240].map((v) => `<path d="M-2 0Q-7 ${-r * 0.35} 0 ${-r}Q3 ${-r * 0.4} 2.5 0Z" transform="rotate(${v})"/>`).join('')}<circle r="4" fill="#d9dde2"/></g>`, `animation-duration:${d}s`);
    }
    if (tid === 'sommer') ting('aar-baad', 1042, 546, 70, 60, '<path d="M8 46H60L52 57H16Z" fill="#fff"/><path d="M33 4V44H12Q24 28 33 4Z" fill="#fff"/><path d="M36 10V44H55Q50 26 36 10Z" fill="#ff7f66"/>');
    if (tid === 'sommer' && !navn) ting('aar-klip', 690, 782, 70, 33, '<g transform="scale(1.35)"><ellipse cx="26" cy="22" rx="24" ry="2" fill="#10240f" opacity=".3"/><path d="M4 18Q4 7 16 5H36Q48 7 49 18Z" fill="#3a4048"/><path d="M12 9Q24 3 38 8L34 11H16Z" fill="#ff8a2a"/><circle cx="13" cy="18" r="5" fill="#1d2025"/><circle cx="40" cy="18" r="4" fill="#1d2025"/></g>');
    if (tid === 'efterår' && !LET) ting('aar-gaas aar-dag', 1560, 250, 170, 90, `<g fill="none" stroke="#3a3040" stroke-width="3" stroke-linecap="round">${[[10, 45], [40, 32], [42, 58], [72, 20], [75, 70], [104, 9], [108, 82]].map(([x, y]) => `<path d="M${x} ${y}q5 -8 11 -1q6 -7 12 0"/>`).join('')}</g>`);
    // flaget tages ned ved solnedgang
    if (navn) ting('aar-flag aar-dag', 929, 398, 98, 74.2, dannebrog(98, true));
    if ((tid === 'forår' || tid === 'sommer') && !LET) for (const [x, y, f, d] of [[690, 690, '#ffb03a', 0], [960, 770, tid === 'forår' ? '#ffffff' : '#5fb4ff', 7], [330, 720, '#ffe45c', 11]]) ting('aar-flagre aar-dag', x, y, 32, 26.7, `<g transform="scale(1.333)"><path d="M12 10Q4 -4 1 4T12 11Q20 18 23 4T12 10ZM12 11Q4 12 5 17T12 12Q19 20 19 17T12 11Z" fill="${f}"/><path d="M12 5V16" stroke="#3a2a20" stroke-width="1.6"/></g>`, `animation-delay:-${d}s`).append(document.createElement('div'));
    lag('aar-aften aar-moerke');
    lag('aar-aften aar-stjerner');
    ting('aar-aften', navn ? 1090 : 850, 60, 200, 200, '<defs><radialGradient id="g"><stop offset="0" stop-color="#dfe8ff" stop-opacity=".5"/><stop offset="1" stop-color="#a9bcff" stop-opacity="0"/></radialGradient></defs><circle cx="100" cy="100" r="100" fill="url(#g)"/><circle cx="100" cy="100" r="30" fill="#f6f1dc"/><circle cx="91" cy="93" r="6" fill="#ddd6bd" opacity=".6"/><circle cx="109" cy="108" r="8" fill="#ddd6bd" opacity=".5"/>');
    for (const [x, y, w, h] of [[746, 638, 50, 46], [908, 638, 50, 46], [840, 534, 26, 26], [841, 652, 24, 16], [342, 644, 12, 13], [368, 644, 12, 13], [396, 644, 12, 13], [1257, 548, 14, 18], [1303, 568, 12, 22], [1327, 568, 12, 22], [1351, 568, 12, 22]]) ting('aar-aften aar-rude', x, y, w, h, '');
    if (navn) {
      ting('', 0, 130, W, 200, `<g transform="translate(0 -130)">${vimpler('TILLYKKE', 150, 0)}${vimpler(navn.toUpperCase().replace(/[^A-ZÆØÅÉ -]/g, '').slice(0, 12), 236, 2)}</g>`);
      for (let i = 0; i < 5; i++) ting('aar-flamme', 624.5 + i * 12, 587, 7.5, 13, '', `animation-delay:-${n(i * 0.17)}s`);
      const synlig = Math.min(1, innerWidth / Math.max(1, innerHeight * 1.7778)), antal = LET ? 3 : 7;
      for (let i = 0; i < antal; i++) ting('aar-ballon', W * (0.5 + ((i + 0.5) / antal - 0.5) * synlig) - 20, 940, 46, 125, `<g transform="translate(23 27)">${ballon(FEST[i % 6])}</g>`, `animation-duration:${18 + ((i * 5) % 9)}s;animation-delay:-${(i * 7.3) % 24}s`);
    }
  };
  const drys = (slags, t, antal, styrke) => {
    let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${t}">`;
    for (let i = 0; i < antal; i++) {
      const v = Math.round(rnd(360)), x = rnd(16, t - 16), y = rnd(16, t - 16);
      s += `<g opacity="${styrke}">${flyt(x, y, n(rnd(0.7, 1.1)), slags === 'blade' ? blad(LØV[i % 5]) : `<path d="M0 -5Q5 -2 3 4Q0 6 -3 4Q-5 -2 0 -5Z" fill="${['#ffc4d8', '#ffffff', '#ffdbe7'][i % 3]}"/>`, v)}</g>`;
    }
    return url(s + '</svg>');
  };

  return { farver: ÅRSFARVER, stil: ÅRSSTIL, tegn: tegnÅr, liv, drys };
};
window.dispatchEvent(new Event('aarstider-klar'));

