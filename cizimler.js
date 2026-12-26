/* Tekstil Bilgi – çizimler
   Bütün görseller burada kodla çizilir (SVG); resim dosyası yoktur, bu yüzden
   uygulama hızlı açılır ve görseller büyütülünce bozulmaz. */
window.CIZIM = (() => {
  const K = {
    ink: '#1f2a44', soft: '#5b6579', line: '#c4cad3', bg: '#f1f2ef', ak: '#ffffff',
    pamuk: '#fbf7ea', pamukG: '#d9cfb4', keten: '#d2b985', ketenG: '#9c8048',
    yun: '#eddcb8', yunG: '#b3935a', ipek: '#f3dc93', ipekG: '#c39a3a',
    kim: '#bcd3ea', kimG: '#5f87b3', yes: '#5a8f5c', yesK: '#33633f', kah: '#7a4f30', kahK: '#4e3019', mavi: '#2f55a4'
  };
  let no = 0;
  const kimlik = () => 'c' + (++no);
  const r1 = n => Math.round(n * 10) / 10;
  const zar = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const svg = (w, h, ic, ad) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${ad || ''}" xmlns="http://www.w3.org/2000/svg">${ic}</svg>`;
  const yazi = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-size="${o.b || 13}" text-anchor="${o.a || 'middle'}" fill="${o.r || K.ink}" font-weight="${o.k || 600}">${t}</text>`;
  const cizgi = (d, o = {}) => `<path d="${d}" fill="${o.f || 'none'}" stroke="${o.s || K.ink}" stroke-width="${o.w || 2}" stroke-linecap="${o.uc || 'round'}" stroke-linejoin="round"${o.d ? ` stroke-dasharray="${o.d}"` : ''}${o.t ? ` transform="${o.t}"` : ''}/>`;
  const daire = (x, y, r, f, s, w) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w || 2}"` : ''}/>`;
  const elips = (x, y, a, b, f, s, w, don) => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${a}" ry="${b}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w || 2}"` : ''}${don ? ` transform="rotate(${don} ${r1(x)} ${r1(y)})"` : ''}/>`;
  const grup = (x, y, ic, o = 1, don = 0) => `<g transform="translate(${x} ${y}) scale(${o}) rotate(${don})">${ic}</g>`;

  /* --- lif çizme araçları --- */
  // Dalgalı bir çizgi üzerindeki noktalar: başlangıç, açı(°), uzunluk, dalga yüksekliği, dalga boyu
  const yol = (x, y, aci, uz, gen = 0, boy = 80, faz = 0, adim = 5) => {
    const a = aci * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), p = [];
    for (let t = 0; t <= uz; t += adim) {
      const v = gen * Math.sin(2 * Math.PI * t / boy + faz);
      p.push([x + c * t - s * v, y + s * t + c * v]);
    }
    return p;
  };
  const d = p => 'M' + p.map(q => r1(q[0]) + ' ' + r1(q[1])).join('L');
  const dik = (p, i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], x = b[0] - a[0], y = b[1] - a[1], u = Math.hypot(x, y) || 1;
    return [-y / u, x / u, x / u, y / u];
  };
  // Boru biçimli lif (keten, yün, ipek, kimyasal)
  const tup = (p, w, renk, golge, o = {}) => {
    const y = d(p); let s = cizgi(y, { s: golge, w: w + 2.4, uc: o.uc }) + cizgi(y, { s: renk, w, uc: o.uc });
    s += `<path d="${y}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="${r1(w * .18)}" stroke-linecap="round" transform="translate(${r1(-w * .12)} ${r1(-w * .22)})"/>`;
    let e = '';
    if (o.pul) for (let i = 2; i < p.length - 1; i += o.pul) { // yün pulları
      const [nx, ny, tx, ty] = dik(p, i), h = w / 2, q = p[i];
      e += `M${r1(q[0] + nx * h)} ${r1(q[1] + ny * h)}Q${r1(q[0] + tx * h * 1.1)} ${r1(q[1] + ty * h * 1.1)} ${r1(q[0] - nx * h)} ${r1(q[1] - ny * h)}`;
    }
    if (o.dugum) for (let i = 3; i < p.length - 1; i += o.dugum) { // keten boğumları
      const [nx, ny, tx, ty] = dik(p, i), h = w / 2 + 1.6, q = p[i];
      for (const k of [-1.7, 1.7]) e += `M${r1(q[0] + nx * h + tx * k)} ${r1(q[1] + ny * h + ty * k)}L${r1(q[0] - nx * h + tx * k)} ${r1(q[1] - ny * h + ty * k)}`;
    }
    if (o.cizgi) for (let k = 1; k <= o.cizgi; k++) { // boyuna çizgiler
      const v = (k / (o.cizgi + 1) - .5) * w;
      e += 'M' + p.map((q, i) => { const n = dik(p, i); return r1(q[0] + n[0] * v) + ' ' + r1(q[1] + n[1] * v); }).join('L');
    }
    return s + (e ? cizgi(e, { s: golge, w: o.ince || 1.3 }) : '');
  };
  // Kendi çevresinde dönen şerit (pamuk)
  const serit = (p, w, tur) => {
    const sol = [], sag = []; let s = '', son = 1; const par = [[]];
    p.forEach((q, i) => {
      const n = dik(p, i), v = w / 2 * Math.cos(Math.PI * i / tur), yon = Math.sign(v) || 1;
      if (yon !== son) { par[par.length - 1].push([q, n, 0]); par.push([[q, n, 0]]); son = yon; }
      par[par.length - 1].push([q, n, v]);
    });
    par.forEach((b, k) => {
      const a = b.map(([q, n, v]) => [q[0] + n[0] * v, q[1] + n[1] * v]), c = b.map(([q, n, v]) => [q[0] - n[0] * v, q[1] - n[1] * v]).reverse();
      s += `<path d="${d(a.concat(c))}Z" fill="${k % 2 ? '#ece3c9' : K.pamuk}" stroke="${K.pamukG}" stroke-width="1.6" stroke-linejoin="round"/>`;
      const i = b.map(([q, n, v]) => [q[0] + n[0] * v * .62, q[1] + n[1] * v * .62]);
      s += cizgi(d(i), { s: '#cbbf9e', w: 1.1 });
    });
    return s;
  };
  // Mikroskop merceği
  const mercek = (x, y, r, ic, zem) => {
    const i = kimlik();
    return `<clipPath id="${i}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath>${daire(x, y, r, zem || '#26314d')}<g clip-path="url(#${i})">${ic}</g>${daire(x, y, r, 'none', K.ink, 3)}${daire(x, y, r + 4.5, 'none', K.line, 1.5)}`;
  };
  const kilavuz = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${K.ink}" stroke-width="1.3" fill="none"/>${daire(x1, y1, 2.4, K.ink)}`;

  /* --- küçük nesneler --- */
  const pufs = (cx, cy, r, tohum = 7, n = 13) => {
    const z = zar(tohum), t = [];
    for (let i = 0; i < n; i++) { const a = i / n * 6.283 + z() * .4, u = r * (.42 + z() * .2); t.push([cx + Math.cos(a) * u, cy + Math.sin(a) * u, r * (.36 + z() * .14)]); }
    t.push([cx, cy, r * .6]);
    return t.map(q => daire(q[0], q[1], q[2] + 1.6, K.pamukG)).join('') + t.map(q => daire(q[0], q[1], q[2], K.pamuk)).join('')
      + t.slice(0, n).filter((_, i) => i % 3 === 0).map(q => cizgi(`M${r1(q[0] - q[2] * .5)} ${r1(q[1] + q[2] * .2)}q${r1(q[2] * .5)} ${r1(q[2] * .5)} ${r1(q[2])} 0`, { s: K.pamukG, w: 1.3 })).join('');
  };
  const yaprak = (x, y, u, don, f = K.yes) => `<g transform="translate(${x} ${y}) rotate(${don})"><path d="M0 0C${u * .3} ${-u * .34} ${u * .75} ${-u * .26} ${u} 0C${u * .75} ${u * .26} ${u * .3} ${u * .34} 0 0Z" fill="${f}" stroke="${K.yesK}" stroke-width="1.5"/><path d="M0 0L${u * .82} 0" stroke="${K.yesK}" stroke-width="1.1"/></g>`;
  const tohum = (x, y, b = 1, don = 0, f = K.kah) => `<g transform="translate(${x} ${y}) rotate(${don}) scale(${b})"><path d="M-9 0C-9 -7 3 -8 10 0C3 8 -9 7 -9 0Z" fill="${f}" stroke="${K.kahK}" stroke-width="1.6"/><path d="M-4 -3C0 -5 3 -4 5 -2" stroke="#fff" stroke-opacity=".45" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>`;
  const bobin = (x, y, b = 1, renk = K.pamuk, golge = K.pamukG) => {
    let h = ''; for (let i = 0; i < 9; i++) { const t = i / 9, w1 = 15 + t * 9, w2 = 15 + (t + .16) * 9; h += `M${r1(-w1)} ${r1(-26 + t * 56)}L${r1(w2)} ${r1(-26 + (t + .1) * 56)}M${r1(w1)} ${r1(-26 + t * 56)}L${r1(-w2)} ${r1(-26 + (t + .1) * 56)}`; }
    return grup(x, y, `<path d="M-8 -36h16l2 10h-20z" fill="#8b6a45" stroke="${K.ink}" stroke-width="1.6"/><path d="M-15 -28Q0 -33 15 -28L24 30Q0 38 -24 30Z" fill="${renk}" stroke="${K.ink}" stroke-width="1.8" stroke-linejoin="round"/>${cizgi(h, { s: golge, w: 1.2 })}<path d="M-15 -28Q0 -33 15 -28L24 30Q0 38 -24 30Z" fill="none" stroke="${K.ink}" stroke-width="1.8" stroke-linejoin="round"/>`, b);
  };
  const demet = (x, y, w, h, n, renk, golge, t = 3, gen = 7) => { // dik duran elyaf tutamı
    const z = zar(t); let s = '';
    for (let i = 0; i < n; i++) {
      const a = x - w / 2 + w * i / (n - 1), p = [];
      for (let k = 0; k <= 8; k++) p.push([a + (z() - .5) * gen + Math.sin(k * .9 + i) * 2.5, y - h / 2 + (z() - .5) * (k % 8 ? 2 : 14) + h * k / 8]);
      s += cizgi('M' + r1(p[0][0]) + ' ' + r1(p[0][1]) + p.slice(1).map((q, k) => `Q${r1(p[k][0] + 2)} ${r1((p[k][1] + q[1]) / 2)} ${r1(q[0])} ${r1(q[1])}`).join(''), { s: i % 3 ? renk : golge, w: 1.7 });
    }
    return s;
  };
  const koza = (x, y, b = 1, don = 0) => `<g transform="translate(${x} ${y}) rotate(${don}) scale(${b})"><ellipse rx="24" ry="14.5" fill="${K.ipek}" stroke="${K.ipekG}" stroke-width="1.8"/><path d="M-17 -6Q0 -13 17 -6M-20 0Q0 -6 20 0M-17 7Q0 2 17 7" stroke="${K.ipekG}" stroke-width="1" fill="none"/><path d="M-14 -7Q-6 -11 3 -11" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/></g>`;
  const tirtil = (x, y, b, don = 0, kavis = 0) => {
    let s = ''; const n = 8;
    for (let i = 0; i < n; i++) { const t = i / (n - 1) - .5; s += daire(t * 46, kavis * (t * t * 4 - 1) * 9, i ? 6.6 - Math.abs(t) * 2 : 6.4, i % 2 ? '#f4efdf' : '#e3dbc2', '#8d8468', 1.4); }
    return `<g transform="translate(${x} ${y}) rotate(${don}) scale(${b})">${s}${daire(-24, 0, 1.4, K.ink)}</g>`;
  };
  const kelebek = (x, y, b = 1, don = 0) => `<g transform="translate(${x} ${y}) rotate(${don}) scale(${b})">
    <path d="M-3 -8C-24 -32 -52 -30 -56 -12C-54 4 -26 8 -4 4Z" fill="#f3ecd9" stroke="#8d8468" stroke-width="1.8"/><path d="M3 -8C24 -32 52 -30 56 -12C54 4 26 8 4 4Z" fill="#f3ecd9" stroke="#8d8468" stroke-width="1.8"/>
    <path d="M-4 2C-24 6 -38 18 -30 28C-18 34 -6 20 -2 10Z" fill="#e7ddc3" stroke="#8d8468" stroke-width="1.8"/><path d="M4 2C24 6 38 18 30 28C18 34 6 20 2 10Z" fill="#e7ddc3" stroke="#8d8468" stroke-width="1.8"/>
    <path d="M-48 -14Q-28 -14 -8 -3M-42 -22Q-24 -18 -8 -5M48 -14Q28 -14 8 -3M42 -22Q24 -18 8 -5" stroke="#b9ae8f" stroke-width="1.1" fill="none"/>
    <ellipse cx="0" cy="8" rx="7.5" ry="19" fill="#f8f3e4" stroke="#8d8468" stroke-width="1.8"/><path d="M-6.5 4h13M-7 10h14M-6.5 16h13M-5 22h10" stroke="#b9ae8f" stroke-width="1.2"/>
    ${daire(0, -13, 6, '#f8f3e4', '#8d8468', 1.8)}<path d="M-3 -18Q-10 -26 -18 -27M3 -18Q10 -26 18 -27M-8 -23l-3 -5M-13 -26l-2 -5M8 -23l3 -5M13 -26l2 -5" stroke="#8d8468" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>`;

  /* --- dokular: her lifin kendi görünümü (liste ve başlıklarda) --- */
  const doku = (tip, w = 360, h = 150) => {
    const z = zar(11); let s = ''; const ekle = (n, fn) => { for (let i = 0; i < n; i++) s += fn(i, z); };
    const u = Math.hypot(w, h) + 60, zem = { pamuk: '#a9b7a4', keten: '#6f7f8c', yun: '#7d6a5c', ipek: '#7f3b46', bitkisel: '#5d7a63', kil: '#5b5563', kimyasal: '#33517c', viskoz: '#3f6593', modal: '#2f6f86', asetat: '#6a5b96', sentetik: '#2b3a5e', temel: '#36507a' }[tip] || '#8b93a3';
    if (tip === 'pamuk') ekle(5, (i, z) => serit(yol(-20, h * (i / 4) - 10 + z() * 14, -9 + z() * 18, u, 8 + z() * 8, 150 + z() * 60, z() * 6), 24, 11 + z() * 4));
    if (tip === 'keten') ekle(6, (i, z) => tup(yol(-20, h * (i / 5) - 8 + z() * 10, -8 + z() * 6, u), 15 + z() * 5, K.keten, K.ketenG, { dugum: 13 + (z() * 5 | 0), cizgi: 1, ince: 1.1 }));
    if (tip === 'yun') ekle(6, (i, z) => tup(yol(-20, h * (i / 5) - 4, -5 + z() * 10, u, 9, 62 + z() * 12, z() * 6, 3), 15, K.yun, K.yunG, { pul: 3 }));
    if (tip === 'ipek') ekle(5, (i, z) => { const p = yol(-20, h * (i / 4) - 6, -4 + z() * 8, u, 12, 230 + z() * 60, z() * 6); return tup(p, 9, K.ipek, K.ipekG) + tup(p.map(q => [q[0], q[1] + 10]), 9, '#f9e9b5', K.ipekG); });
    if (tip === 'bitkisel') ekle(9, (i, z) => tup(yol(-20, h * (i / 8) - 6, -14 + z() * 12, u, 2, 90), 9 + z() * 5, i % 2 ? '#c9b48a' : '#b79c6a', '#7d653a', { dugum: 16 + (z() * 6 | 0) }));
    if (tip === 'kil') ekle(9, (i, z) => tup(yol(-20, h * (i / 8), -14 + z() * 28, u, 8 + z() * 10, 130 + z() * 100, z() * 6), 4 + z() * 8, ['#efe6d6', '#c9a77e', '#8a5e3f', '#a9a4a0'][i % 4], ['#a59880', '#8d6b45', '#54341f', '#6d6864'][i % 4], { pul: 6 }));
    if (tip === 'viskoz' || tip === 'kimyasal') ekle(6, (i, z) => tup(yol(-20, h * (i / 5), -7 + z() * 5, u), 17, tip === 'viskoz' ? '#dfe9f3' : K.kim, K.kimG, { cizgi: 4, ince: 1 }));
    if (tip === 'modal') ekle(6, (i, z) => tup(yol(-20, h * (i / 5), -7 + z() * 5, u, 5, 220, z() * 6), 15, '#d3ebee', '#4e93a3', { cizgi: 2, ince: 1 }));
    if (tip === 'asetat') ekle(5, (i, z) => tup(yol(-20, h * (i / 4), 6 - z() * 5, u, 7, 240, z() * 6), 17, '#ebe4f5', '#9382bd', { cizgi: 1, ince: 1 }));
    if (tip === 'sentetik') ekle(9, (i) => tup(yol(-20, h * (i / 8) + 14, -10, u), 8, ['#e8eef7', '#a9c1e4', '#f0c6b4', '#c6dccb'][i % 4], K.kimG));
    if (tip === 'temel') { ekle(3, (i, z) => tup(yol(-20, h * (.2 + i * .3), -3, u, 9, 120, i * 2.09), 13, K.pamuk, K.pamukG)); }
    return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="${w}" height="${h}" fill="${zem}"/>${s}</svg>`;
  };

  /* --- açıklayıcı görseller --- */
  const G = {};
  const ok = (x, y) => cizgi(`M${x} ${y}h22m-7 -6l7 6l-7 6`, { w: 2.2 });
  G.lifIplik = () => svg(360, 156, cizgi(d(yol(56, 26, 90, 92, 4, 48)), { s: K.pamukG, w: 5 }) + cizgi(d(yol(56, 26, 90, 92, 4, 48)), { s: K.pamuk, w: 2.6 }) + ok(88, 72)
    + demet(178, 72, 62, 92, 26, '#e9dfc4', '#b8a981') + ok(232, 72) + bobin(304, 74, 1.36)
    + yazi(56, 146, 'Lif', { b: 15, k: 700 }) + yazi(178, 146, 'Elyaf', { b: 15, k: 700 }) + yazi(304, 146, 'İplik', { b: 15, k: 700 }), 'Lif, elyaf ve iplik');

  const hucre = (i, w, h, ic, ad, ara = 34) => { const x = (i % 2) * (w + 8), y = Math.floor(i / 2) * (h + ara); return grup(x, y, `<rect width="${w}" height="${h}" rx="6" fill="#fff"/>${ic}${[].concat(ad).map((t, k) => yazi(w / 2, h + 18 + k * 16, t)).join('')}`); };
  const pcicek = () => {
    let s = cizgi('M88 118V84', { s: K.yesK, w: 5 }) + yaprak(88, 112, 40, -28) + yaprak(88, 114, 40, 206);
    for (const a of [-72, -36, 0, 36, 72]) s += `<path d="M0 0C-26 -14 -30 -50 -8 -58Q0 -50 8 -58C30 -50 26 -14 0 0Z" transform="translate(88 88) rotate(${a})" fill="${a % 72 ? '#f7ecb0' : '#fbf3c8'}" stroke="#c7ae4e" stroke-width="1.6"/>`;
    s += `<path d="M60 90Q88 64 116 90Q88 108 60 90Z" fill="${K.yes}" stroke="${K.yesK}" stroke-width="1.6"/>` + cizgi('M88 78V54', { s: '#e0bf4a', w: 6 });
    for (let i = 0; i < 9; i++) s += daire(82 + (i % 3) * 6, 48 + Math.floor(i / 3) * 6, 2.5, '#e6a93a', '#b67d1f', .8); return s;
  };
  const pkoza = () => cizgi('M88 118V98', { s: K.yesK, w: 5 }) + yaprak(88, 114, 36, -14) + pufs(88, 56, 26, 5, 10)
    + `<path d="M88 100C52 98 46 62 66 30C70 56 78 70 84 100Z" fill="#8fae6a" stroke="${K.yesK}" stroke-width="1.8"/><path d="M88 100C124 98 130 62 110 30C106 56 98 70 92 100Z" fill="#7d9f5c" stroke="${K.yesK}" stroke-width="1.8"/><path d="M52 100Q70 84 88 102Q106 84 124 100Q106 116 88 108Q70 116 52 100Z" fill="${K.yes}" stroke="${K.yesK}" stroke-width="1.6"/>`;
  const pacik = () => { let s = cizgi('M88 118V84', { s: K.kahK, w: 5 }); for (let i = 0; i < 5; i++) s += `<path d="M-13 -14L0 -58L13 -14Z" transform="translate(88 64) rotate(${i * 72 + 36})" fill="#a5784e" stroke="${K.kahK}" stroke-width="1.6" stroke-linejoin="round"/>`; for (let i = 0; i < 5; i++) { const a = (i * 72 - 90) * Math.PI / 180; s += pufs(88 + Math.cos(a) * 27, 62 + Math.sin(a) * 27, 20, i + 3, 9); } return s; };
  const ptohum = (cx = 88, cy = 62, r = 48) => { const z = zar(21); let s = ''; for (let i = 0; i < 54; i++) { const a = i / 54 * 6.283, u = r * (.75 + z() * .35), k = (z() - .5) * 26; s += `M${r1(cx + Math.cos(a) * 7)} ${r1(cy + Math.sin(a) * 6)}q${r1(Math.cos(a) * u * .5 - Math.sin(a) * k)} ${r1(Math.sin(a) * u * .5 + Math.cos(a) * k)} ${r1(Math.cos(a) * u)} ${r1(Math.sin(a) * u)}`; } return cizgi(s, { s: '#d3c7a4', w: 1.3 }) + tohum(cx, cy, 1.25, 12); };
  G.pamukAsama = () => svg(360, 312, hucre(0, 176, 122, pcicek(), '1. Pamuk çiçeği') + hucre(1, 176, 122, pkoza(), '2. Olgun pamuk kozası') + hucre(2, 176, 122, pacik(), '3. Patlamış pamuk kozası') + hucre(3, 176, 122, ptohum(82, 60) + tohum(148, 28, .85, -30) + tohum(26, 100, .85, 25) + tohum(150, 98, .85, 60), '4. Tohum ve tohum lifi'), 'Pamuğun çiçekten tohuma aşamaları');

  const bobrek = (x, y, b, don) => `<g transform="translate(${x} ${y}) rotate(${don}) scale(${b})"><path d="M-22 4C-26 -14 -6 -18 2 -12C12 -20 28 -10 24 6C20 18 8 8 0 9C-8 10 -18 18 -22 4Z" fill="${K.pamuk}" stroke="${K.pamukG}" stroke-width="2"/><path d="M-13 0Q0 -7 14 -1" stroke="${K.ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`;
  G.pamukMikro = () => svg(360, 198, mercek(88, 86, 76, serit(yol(0, 52, 12, 200, 7, 130), 34, 12) + serit(yol(0, 118, 4, 200, 8, 120, 2), 34, 11)) + mercek(272, 86, 76, bobrek(246, 56, 1, -14) + bobrek(300, 66, .9, 60) + bobrek(252, 108, 1.05, 22) + bobrek(306, 118, .95, -30) + bobrek(212, 86, .7, 80) + bobrek(276, 146, .8, 5) + bobrek(332, 88, .7, 100) + bobrek(274, 24, .75, 170))
    + yazi(88, 190, 'Boyuna görünüm', { b: 14, k: 700 }) + yazi(272, 190, 'Enine kesit', { b: 14, k: 700 }), 'Pamuk lifi mikroskop altında');

  const kcicek = (x, y, b, don = 0) => { let s = ''; for (let i = 0; i < 5; i++) s += `<path d="M0 0C-15 -10 -17 -30 0 -34C17 -30 15 -10 0 0Z" transform="rotate(${i * 72})" fill="#8fb0e6" stroke="#3f63ab" stroke-width="1.5"/><path d="M0 -6V-24" transform="rotate(${i * 72})" stroke="#5f84c9" stroke-width="1.1"/>`; return `<g transform="translate(${x} ${y}) rotate(${don}) scale(${b})">${s}${daire(0, 0, 5, '#f1dd86', '#b58f22', 1.4)}</g>`; };
  const kbitki = (x, y, h, kok = true) => { let s = cizgi(`M${x} ${y}V${y - h}`, { s: K.yesK, w: 3 }); for (let i = 0; i < 6; i++) s += yaprak(x, y - h * (.12 + i * .1), 17, i % 2 ? -52 : 232); for (const [a, b] of [[-18, 24], [18, 20], [-9, 8], [10, 4]]) s += cizgi(`M${x} ${y - h * .74}Q${x + a * .3} ${y - h * .9} ${x + a} ${y - h - 14 + b}`, { s: K.yesK, w: 1.8 }) + kcicek(x + a, y - h - 16 + b, .28); if (kok) s += cizgi(`M${x} ${y}v26M${x} ${y + 4}q-10 6 -14 18M${x} ${y + 4}q10 6 14 18M${x} ${y + 12}q-6 6 -7 16M${x} ${y + 12}q6 6 8 14`, { s: '#8a6b45', w: 1.7 }); return s; };
  G.ketenBitki = () => { const z = zar(5); let t = ''; for (let i = 0; i < 26; i++) { const x = 6 + i * 4.1, h = 74 + z() * 26, y = 172; t += cizgi(`M${r1(x)} ${y}L${r1(x + (z() - .5) * 6)} ${r1(y - h)}`, { s: i % 2 ? K.yes : K.yesK, w: 1.6 }) + daire(x + (z() - .5) * 6, y - h, 3 + z() * 1.4, i % 3 ? '#7da1de' : '#a9c3ee'); }
    return svg(360, 204, `<rect width="114" height="172" rx="6" fill="#fff"/><rect y="138" width="114" height="34" fill="#efe7da"/>${cizgi('M0 138H114', { s: '#b79c74', w: 1.6 })}${kbitki(57, 138, 96)}` + grup(123, 0, `<rect width="114" height="172" rx="6" fill="#e4eef6"/>${t}`) + grup(246, 0, `<rect width="114" height="172" rx="6" fill="#fff"/>${cizgi('M44 172Q46 120 44 72M76 172Q72 146 78 122', { s: K.yesK, w: 3 })}${yaprak(45, 146, 26, 210)}${yaprak(74, 152, 26, -30)}${kcicek(44, 56, 1.12, 8)}${kcicek(80, 116, .82, 30)}`)
      + yazi(57, 192, 'Keten bitkisi', { b: 12.5 }) + yazi(180, 192, 'Çiçekli tarla', { b: 12.5 }) + yazi(303, 192, 'Keten çiçeği', { b: 12.5 }), 'Keten bitkisi, keten tarlası ve keten çiçeği'); };
  const cokgen = (x, y, r, t) => { const z = zar(t), p = []; for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283 + z() * .5, u = r * (.86 + z() * .24); p.push([x + Math.cos(a) * u, y + Math.sin(a) * u]); } const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; let s = 'M' + m(p[5], p[0]).map(r1).join(' '); p.forEach((q, i) => { s += `Q${q.map(r1).join(' ')} ${m(q, p[(i + 1) % 6]).map(r1).join(' ')}`; }); return `<path d="${s}Z" fill="${K.keten}" stroke="${K.ketenG}" stroke-width="1.8"/>` + elips(x, y, r * .24, r * .1, K.ink, 0, 0, z() * 180); };
  const kumeler = (cx, cy, r, sat) => { let s = '', k = 2; for (const [n, u] of sat) for (let i = 0; i < n; i++) { const a = i / n * 6.283 + u * .02; s += cokgen(cx + Math.cos(a) * u, cy + Math.sin(a) * u, r, k++); } return s; };
  G.ketenMikro = () => {
    const sap = (cx, cy) => { let s = daire(cx, cy, 62, '#a9bf8b', K.yesK, 3), i; for (i = 0; i < 12; i++) { const a = i / 12 * 6.283, x = cx + Math.cos(a) * 50, y = cy + Math.sin(a) * 50; s += daire(x - 3, y - 1, 4.2, K.keten, K.ketenG, 1.1) + daire(x + 3, y - 1, 4.2, K.keten, K.ketenG, 1.1) + daire(x, y + 4, 4.2, K.keten, K.ketenG, 1.1); } s += daire(cx, cy, 38, '#e6d3ae', '#8a6b45', 1.6); let t = ''; for (i = 0; i < 40; i++) { const a = i / 40 * 6.283; t += `M${r1(cx + Math.cos(a) * 18)} ${r1(cy + Math.sin(a) * 18)}L${r1(cx + Math.cos(a) * 36)} ${r1(cy + Math.sin(a) * 36)}`; } return s + cizgi(t, { s: '#a7885a', w: 1.3 }) + daire(cx, cy, 17, '#fbf7ec', '#8a6b45', 1.6); };
    let dm = ''; for (let i = 0; i < 5; i++) dm += tup(yol(194 + i * 15, 176, -62, 108), 16, K.keten, K.ketenG, { dugum: 11 + i });
    return svg(360, 380, mercek(88, 74, 66, tup(yol(30, 142, -50, 190), 34, K.keten, K.ketenG, { dugum: 13, cizgi: 1 })) + mercek(272, 74, 66, dm + kumeler(277, 78, 11, [[1, 0], [6, 20]]))
      + yazi(88, 164, 'Keten lifi', { b: 14, k: 700 }) + yazi(88, 181, 'bambu gibi boğumlu', { r: K.soft, k: 500, b: 12.5 }) + yazi(272, 164, 'Lif demeti', { b: 14, k: 700 }) + yazi(272, 181, 'tek liflerden oluşur', { r: K.soft, k: 500, b: 12.5 })
      + sap(74, 276) + kilavuz(74, 218, 146, 218) + yazi(150, 222, 'Kabuk', { a: 'start' }) + kilavuz(118, 252, 146, 252) + yazi(150, 256, 'Lif demeti', { a: 'start' }) + kilavuz(102, 284, 146, 290) + yazi(150, 294, 'Odunsu kısım', { a: 'start' }) + kilavuz(76, 282, 146, 326) + yazi(150, 330, 'İlik', { a: 'start' })
      + kumeler(298, 276, 13, [[1, 0], [6, 24], [11, 47]]) + yazi(74, 366, 'Keten sapı kesiti', { b: 14, k: 700 }) + yazi(298, 366, 'Enine kesit', { b: 14, k: 700 }), 'Keten lifi, lif demeti, sap kesiti ve enine kesit');
  };

  // Yün: kıvrım şekilleri
  G.kivrim = tip => { const a = { merinos: [[7, 15, 28]], melez: [[7, 24, 20], [6, 46, 52]], sevyot: [[6, 92, 28]] }[tip]; const h = a.length > 1 ? 72 : 56; return svg(320, h, a.map(([g, b, y]) => tup(yol(12, y, 0, 296, g, b, 0, 2), tip === 'merinos' ? 5 : tip === 'melez' ? 7 : 10, K.yun, K.yunG)).join(''), 'Yün kıvrımı'); };
  G.yapagi = () => {
    const dis = 'M377 47C330 47 295 80 275 125C255 170 240 195 205 215C180 232 155 235 130 240C100 245 98 290 125 305C165 320 205 360 200 420C198 445 170 455 170 480C170 500 190 510 190 550C188 610 150 660 115 705C85 745 100 775 140 773C200 770 240 712 295 712C340 712 345 765 377 765';
    const B = { 3: 'M370 92C320 92 280 130 257 200C285 185 320 180 348 182C349 140 358 110 370 92Z', '2b': 'M257 200C285 185 320 180 348 182L348 268C310 258 280 232 257 200Z', 1: 'M257 200C230 225 205 235 185 252C165 272 185 290 200 320C215 345 225 370 225 393C260 412 300 425 348 427L348 268C310 258 280 232 257 200Z', '2a': 'M225 393C222 430 208 460 208 490C212 530 215 570 205 605C190 655 160 690 151 720C148 738 165 738 185 728C230 710 265 690 295 690C320 690 335 693 348 698L348 427C300 425 260 412 225 393Z' };
    const R = { 1: '#1f3f7d', '2a': '#3f66a8', '2b': '#3f66a8', 3: '#7596c8', 4: '#a3bbdc', 5: '#c9d7ea', 6: '#e8e4da' }, ayna = 'translate(754 0) scale(-1 1)';
    const yarim = t => `<g transform="${t}"><path d="${dis}Z" fill="${R[6]}"/>${Object.entries(B).map(([k, p]) => `<path d="${p}" fill="${R[k]}" stroke="#fff" stroke-width="3"/>`).join('')}<path d="${dis}" fill="none" stroke="${K.ink}" stroke-width="6" stroke-linecap="round"/></g>`;
    const n = (x, y, t, r = '#fff') => yazi(x, y, t, { b: 34, k: 700, r });
    let s = yarim('') + yarim(ayna) + `<path d="M370 92C358 110 349 140 348 182V268C365 276 389 276 406 268V182C405 140 396 110 384 92Z" fill="${R[4]}" stroke="#fff" stroke-width="3"/><path d="M348 268C365 276 389 276 406 268V698C390 712 364 712 348 698Z" fill="${R[5]}" stroke="#fff" stroke-width="3"/>`;
    s += n(284, 348, '1') + n(470, 348, '1') + n(284, 570, '2a') + n(470, 570, '2a') + n(306, 236, '2b') + n(448, 236, '2b') + n(318, 162, '3') + n(436, 162, '3') + n(377, 208, '4', K.ink) + n(377, 480, '5', K.ink) + n(377, 84, '6', K.ink) + n(140, 284, '6', K.ink) + n(614, 284, '6', K.ink) + n(377, 748, '6', K.ink);
    s += ['1', '2a', '3', '4', '5', '6'].map((k, i) => `<rect x="${106 + i * 90}" y="816" width="90" height="34" fill="${R[k]}"/>`).join('') + `<rect x="106" y="816" width="540" height="34" fill="none" stroke="${K.ink}" stroke-width="3"/>` + yazi(106, 886, '1 en iyi kalite', { b: 27, a: 'start' }) + yazi(646, 886, '6 en düşük kalite', { b: 27, a: 'end' });
    return `<svg viewBox="60 20 634 880" role="img" aria-label="Yapağının kalitesine göre bölgeleri" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
  };
  G.yunModel = () => {
    const S = (y, ic, ad, alt) => daire(44, y, 28, '#fff', K.ink, 2.2) + ic + yazi(84, y - (alt ? 2 : -4), ad, { a: 'start', b: 13.5 }) + (alt ? yazi(84, y + 15, alt, { a: 'start', b: 12, r: K.soft, k: 500 }) : '');
    let z1 = ''; for (let i = 0; i < 3; i++) z1 += cizgi(d(yol(26, 34 + i * 10, 0, 37, 4, 9, i, 1)), { s: ['#c4762f', '#3f66a8', '#5a8f5c'][i], w: 2 });
    const top = (cx, cy, n, r, u, f, g) => { let s = daire(cx, cy, r, f, g, 1.2); for (let i = 0; i < n; i++) { const a = i / n * 6.283; s += daire(cx + Math.cos(a) * u, cy + Math.sin(a) * u, r, f, g, 1.2); } return s; };
    let z3 = ''; for (let i = 0; i < 7; i++) { const a = i / 6 * 6.283, x = 44 + (i ? Math.cos(a) * 16 : 0), y = 194 + (i ? Math.sin(a) * 16 : 0); z3 += daire(x, y, 7.4, '#f8efda', K.yunG, 1.2) + top(x, y, 5, 1.7, 4, K.yunG, K.yunG); }
    const p = yol(270, 74, 86, 250, 10, 260, 0, 4); let s = '';
    s += tup(p, 74, K.yun, K.yunG, { pul: 6, ince: 2, uc: 'butt' });
    let u = ''; const z = zar(9); for (let i = 0; i < 26; i++) { const a = z() * 6.283, q = Math.sqrt(z()) * 30, x = 270 + Math.cos(a) * q, y = 72 + Math.sin(a) * q * .42; u += elips(x, y, 4.2, 2.6, x < 272 ? '#d79a58' : '#f8efda', K.ink, .8); }
    s += elips(270, 72, 38, 17, '#fff7e6', K.ink, 2) + `<path d="M270 55A38 17 0 0 0 270 89Z" fill="#e9bd86"/>` + u + elips(270, 72, 38, 17, 'none', K.ink, 2);
    return svg(360, 346, cizgi('M20 56L20 96M68 56L68 96M20 136L20 166M68 136L68 166M20 214L20 244M68 214L68 244', { s: K.line, w: 1.6, d: '3 5' }) + S(42, z1, 'Protein molekül', 'zincirleri') + S(118, top(44, 118, 6, 6, 14, '#e9bd86', K.yunG), 'Fibriller') + S(194, z3, 'Fibril demeti') + S(270, `<path d="M44 246C60 256 58 286 44 294C30 286 28 256 44 246Z" fill="${K.yun}" stroke="${K.yunG}" stroke-width="1.8"/>` + cizgi('M34 262Q44 258 54 262M32 272Q44 267 56 272M35 282Q44 278 53 282', { s: K.yunG, w: 1.4 }), 'Sarmal hücre') + s + yazi(270, 22, 'Yün lifi', { b: 14, k: 700 }) + yazi(270, 42, 'ikili yapı', { b: 12.5, r: K.soft, k: 500 }) + kilavuz(244, 236, 212, 236) + yazi(206, 240, 'Pullar', { a: 'end' }) + `<rect x="0" y="328" width="1" height="1" fill="none"/>`, 'Yün lifinin modeli');
  };
  G.ipekMikro = () => { const a = yol(-10, 62, 0, 390, 13, 330, .4), b = a.map((q, i) => [q[0], q[1] + 25 + 5 * Math.sin(i / 7)]), i = kimlik(), j = kimlik();
    const kut = (y, id, ic) => `<clipPath id="${id}"><rect y="${y}" width="360" height="104" rx="6"/></clipPath><rect y="${y}" width="360" height="104" rx="6" fill="#26314d"/><g clip-path="url(#${id})">${ic}</g>`;
    return svg(360, 268, kut(0, i, cizgi(d(a.map(q => [q[0], q[1] - 11])), { s: '#c39a3a', w: 66 }) .replace('stroke-width="66"', 'stroke-width="66" stroke-opacity=".55"').replace('/>', ' transform="translate(0 12)"/>') + tup(a.map(q => [q[0], q[1] - 13]), 20, K.ipek, K.ipekG) + tup(b.map(q => [q[0], q[1] - 13]), 20, K.ipek, K.ipekG)) + yazi(0, 122, 'Ham ipek: çift lif, çevresinde ipek tutkalı', { a: 'start', b: 13 }) + kut(140, j, tup(yol(-10, 192, 0, 390, 11, 420, .3), 22, '#fbeebd', K.ipekG)) + yazi(0, 262, 'Pişirilmiş ipek: tek lif, tutkalsız ve düz', { a: 'start', b: 13 }), 'Ham ve pişirilmiş ipek mikroskop altında'); };
  G.ipekAsama = () => {
    const dal = cizgi('M10 96Q80 74 166 92', { s: '#8a6b45', w: 3 }) + yaprak(60, 82, 44, -38) + yaprak(108, 82, 44, -24) + yaprak(40, 90, 36, 28);
    let yum = ''; for (let i = 0; i < 9; i++) yum += daire(122 + (i % 4) * 9, 84 + Math.floor(i / 4) * 8, 3.2, '#f1e4b4', '#a58c3c', 1);
    const z = zar(4); let ag = ''; for (let i = 0; i < 26; i++) { const a = z() * 6.283, b = z() * 6.283; ag += `M${r1(88 + Math.cos(a) * 58)} ${r1(56 + Math.sin(a) * 40)}Q${r1(88 + (z() - .5) * 60)} ${r1(56 + (z() - .5) * 40)} ${r1(88 + Math.cos(b) * 58)} ${r1(56 + Math.sin(b) * 40)}`; }
    let tel = ''; for (const [x, y] of [[54, 60], [96, 46], [136, 70]]) for (let i = 0; i < 9; i++) tel += `M${x} ${y}Q${r1(x + (z() - .5) * 40)} ${r1(y - 20 + z() * 30)} ${r1(x + (z() - .5) * 66)} ${r1(y - 34 + z() * 60)}`;
    return svg(360, 476, hucre(0, 176, 112, kelebek(76, 48, 1.05, -12) + yum, '1. Yumurtlayan dişi kelebek', 50) + hucre(1, 176, 112, dal + tirtil(24, 24, .28) + tirtil(48, 26, .42, 5) + tirtil(80, 26, .6, 0, .5) + tirtil(124, 30, .85, 6, .6) + tirtil(96, 62, 1.15, -4, .7), '2. Tırtılın gelişimi', 50)
      + hucre(2, 176, 112, elips(88, 56, 60, 41, '#f8edc8', K.ipekG, 1.6) + tirtil(88, 60, 1.5, 0, 1.5) + cizgi(ag, { s: '#cfae57', w: 1 }), '3. Koza ören tırtıl', 50) + hucre(3, 176, 112, cizgi('M26 112Q34 50 22 8M74 112Q80 60 76 6M118 112Q116 56 122 6M156 112Q150 60 160 12', { s: '#8a6b45', w: 3 }) + cizgi(tel, { s: '#d9c07a', w: 1 }) + koza(54, 62, .92, 78) + koza(98, 48, .95, 96) + koza(136, 72, .92, 84), ['4. Parça ipek ile', 'asılmış kozalar'], 50)
      + hucre(4, 176, 112, koza(88, 74, 1.4, 90) + elips(88, 50, 12, 6.5, '#6b4a2a', '#4e3019', 1.4) + kelebek(88, 30, .78), ['5. Kozadan yeni', 'çıkmış kelebek'], 50) + hucre(5, 176, 112, `<path d="M0 6a6 6 0 0 1 6 -6h164a6 6 0 0 1 6 6v100a6 6 0 0 1 -6 6h-164a6 6 0 0 1 -6 -6z" fill="#a63d4c"/><path d="M0 36Q60 10 110 44T176 40V74Q120 84 80 62T0 78Z" fill="#bd5563"/><path d="M0 96Q70 70 176 104" stroke="#8a2f3d" stroke-width="4" fill="none"/>` + koza(46, 34, .8, 20) + koza(80, 48, .8, -50) + koza(126, 32, .8, -12) + koza(58, 84, .8, -20) + koza(132, 82, .8, 35), ['6. İpek dokuma', 'üzerinde kozalar'], 50), 'İpek böceğinin gelişimi');
  };
  G.yapayMikro = () => { const z = zar(8); let nk = ''; for (let i = 0; i < 60; i++) { const t = z() * 190 - 20, v = (z() - .5) * 40, a = -38 * Math.PI / 180; nk += daire(26 + Math.cos(a) * t - Math.sin(a) * v, 148 + Math.sin(a) * t + Math.cos(a) * v, 1.5, K.ink); }
    return svg(360, 198, mercek(88, 86, 76, tup(yol(10, 160, -38, 220), 52, '#dfe9f3', K.kimG, { cizgi: 8, ince: 1.6 }) + nk) + mercek(272, 86, 76, tup(yol(194, 160, -38, 220), 40, '#ebe4f5', '#9382bd', { cizgi: 1, ince: 1.8 })) + yazi(88, 190, 'Viskoz / Modal', { b: 14, k: 700 }) + yazi(272, 190, 'Asetat / Triasetat', { b: 14, k: 700 }), 'Viskoz, modal, asetat ve triasetat mikroskop altında'); };

  /* --- adım ve kart simgeleri (64x64) --- */
  const koyun = (hasta) => (hasta ? '' : cizgi('M22 46v10M29 48v9M42 48v9M49 46v10', { w: 3.4 })) + pufs(35, hasta ? 42 : 34, 22, 9, 12) + `<path d="M${hasta ? '6 44c0 -8 14 -9 15 0c0 9 -5 12 -9 12c-4 0 -6 -5 -6 -12' : '5 24c0 -9 15 -10 16 0c0 9 -5 14 -9 14c-4 0 -7 -6 -7 -14'}z" fill="#f0dcc0" stroke="${K.ink}" stroke-width="1.8"/>` + (hasta ? cizgi('M9 46h3M15 46h3', { w: 1.6 }) : daire(10, 25, 1.4, K.ink) + daire(16, 25, 1.4, K.ink));
  const S = {
    pamukBitki: () => cizgi('M32 62V30M32 46L18 34M32 42L46 30', { s: K.kah, w: 3 }) + yaprak(32, 52, 18, 20) + yaprak(32, 52, 16, 165) + pufs(32, 18, 12, 3, 8) + pufs(15, 30, 10, 4, 8) + pufs(49, 26, 10, 5, 8),
    koza: () => grup(-16, -6, pacik(), .55),
    tohumlar: () => tohum(22, 22, 1.1, 20) + tohum(44, 26, 1.1, -30) + tohum(28, 44, 1.1, -10) + tohum(48, 48, 1, 60),
    circir: () => `<rect x="8" y="14" width="48" height="40" rx="4" fill="#dfe4ea" stroke="${K.ink}" stroke-width="2"/>${daire(24, 32, 11, '#fff', K.ink, 2)}${daire(42, 32, 7, '#fff', K.ink, 2)}` + cizgi('M24 21v22M13 32h22M16 24l16 16M32 24L16 40', { w: 1.3 }) + daire(24, 32, 3, K.ink) + pufs(48, 54, 8, 2, 7) + tohum(16, 56, .6),
    uzunLif: () => [16, 26, 36, 46].map((y, i) => cizgi(d(yol(6, y, 0, 52, 4, 30, i)), { s: K.pamukG, w: 5 }) + cizgi(d(yol(6, y, 0, 52, 4, 30, i)), { s: K.pamuk, w: 2.8 })).join(''),
    kisaTohum: () => ptohum(32, 32, 20),
    balya: () => `<path d="M6 24L32 12L58 22V46L32 58L6 48Z" fill="${K.pamuk}" stroke="${K.ink}" stroke-width="2" stroke-linejoin="round"/>` + cizgi('M6 24L32 34L58 22M32 34V58', { w: 1.6 }) + cizgi('M15 19L41 29V54M49 18.500L23 30.500V55', { s: K.kah, w: 3 }),
    linter: () => { const z = zar(6); let s = ''; for (let i = 0; i < 22; i++) { const a = z() * 6.28, x = 32 + (z() - .5) * 38, y = 34 + (z() - .5) * 26; s += `M${r1(x)} ${r1(y)}q${r1(Math.cos(a) * 6)} ${r1(Math.sin(a) * 6 - 4)} ${r1(Math.cos(a) * 13)} ${r1(Math.sin(a) * 11)}`; } return cizgi(s, { s: '#a5966d', w: 3.6 }) + cizgi(s, { s: K.pamuk, w: 1.8 }); },
    fabrika: () => `<path d="M6 56V34L20 26V34L34 26V34L48 26V14H56V56Z" fill="#c9d3df" stroke="${K.ink}" stroke-width="2" stroke-linejoin="round"/>` + cizgi('M14 44h6M28 44h6M42 44h6', { w: 5, s: K.mavi }) + cizgi('M52 10q-4 -4 0 -7', { s: K.soft, w: 2 }),
    kagit: () => `<path d="M14 8H40L52 20V56H14Z" fill="#fff" stroke="${K.ink}" stroke-width="2" stroke-linejoin="round"/>` + cizgi('M40 8V20H52', { w: 2 }) + cizgi('M22 30h22M22 38h22M22 46h14', { s: K.line, w: 3 }),
    iplik: () => bobin(32, 34, .76),
    ketenIplik: () => bobin(32, 34, .76, K.keten, K.ketenG),
    keten: () => grup(4, 10, kbitki(32, 60, 40, false), .86),
    sokum: () => grup(6, 9, kbitki(32, 38, 30), .8),
    caylama: () => `<path d="M4 36Q12 30 20 36T36 36T52 36T60 34V58H4Z" fill="#a9cbe6" stroke="${K.mavi}" stroke-width="2"/>` + cizgi('M12 30L50 44M10 38L52 36M16 46L48 28', { s: K.yesK, w: 4 }) + cizgi('M12 52q5 -4 10 0t10 0t10 0t10 0', { s: '#fff', w: 2 }),
    kirma: () => daire(22, 24, 13, '#dfe4ea', K.ink, 2) + daire(44, 40, 13, '#dfe4ea', K.ink, 2) + [0, 45, 90, 135].map(a => `<path d="M22 11v26" transform="rotate(${a} 22 24)" stroke="${K.ink}" stroke-width="1.4"/><path d="M44 27v26" transform="rotate(${a + 20} 44 40)" stroke="${K.ink}" stroke-width="1.4"/>`).join('') + cizgi('M6 50L58 12', { s: K.ketenG, w: 4 }),
    cirpma: () => cizgi('M10 58V16H54V58M10 28H54', { s: K.kah, w: 5 }) + demet(32, 42, 26, 28, 8, K.keten, K.ketenG, 4, 3) + cizgi('M14 10L30 24', { s: K.kahK, w: 5 }),
    tarak: () => `<path d="M6 16H50Q58 16 58 22T50 28H6Z" fill="#a5784e" stroke="${K.ink}" stroke-width="2"/>` + cizgi('M11 28V44M18 28V44M25 28V44M32 28V44M39 28V44M46 28V44', { w: 2.6 }) + cizgi('M6 52q12 -5 24 0t28 0', { s: K.ketenG, w: 3 }),
    koton: () => pufs(32, 34, 24, 12, 13),
    kenevir: () => { let s = cizgi('M32 60V40', { s: K.yesK, w: 3 }); for (const [a, u] of [[-90, 34], [-50, 29], [-130, 29], [-14, 22], [-166, 22], [18, 14], [162, 14]]) s += `<path d="M0 0C${u * .35} ${-u * .16} ${u * .7} ${-u * .13} ${u} 0C${u * .7} ${u * .13} ${u * .35} ${u * .16} 0 0Z" transform="translate(32 42) rotate(${a})" fill="${K.yes}" stroke="${K.yesK}" stroke-width="1.3"/>`; return s; },
    rami: () => cizgi('M32 62V12', { s: K.yesK, w: 3 }) + [[50, 24], [36, 20], [22, 15]].map(([y, u]) => yaprak(32, y, u, -28) + yaprak(32, y, u, 208)).join('') + yaprak(32, 14, 11, -90),
    jut: () => [18, 26, 38, 46].map((x, i) => cizgi(`M${x} 60L${x + (i - 1.5) * 3} 10`, { s: '#a08a55', w: 3 })).join('') + [[18, 16], [46, 14], [32, 8]].map(([x, y]) => yaprak(x, y + 6, 15, -40) + yaprak(x, y + 6, 15, 220)).join('') + `<path d="M14 40H50V47H14Z" fill="${K.kah}"/>`,
    kapok: () => `<path d="M8 40C8 22 26 8 40 10C48 26 34 48 14 50Z" fill="#a5784e" stroke="${K.kahK}" stroke-width="2"/>` + pufs(38, 40, 16, 8, 10) + tohum(34, 42, .5) + tohum(44, 36, .5, 40),
    hindistan: () => daire(24, 30, 19, K.kah, K.kahK, 2) + cizgi('M12 22q6 -6 12 -6M10 32q8 -8 18 -8M14 42q8 -8 20 -10', { s: '#b58a62', w: 1.6 }) + `<path d="M26 44A17 17 0 0 1 60 44A17 17 0 0 1 26 44Z" fill="${K.kah}" stroke="${K.kahK}" stroke-width="2"/>` + elips(43, 42, 13, 11, '#fff', '#d9cfb4', 2),
    manila: () => cizgi('M32 62V34', { s: K.yesK, w: 6 }) + [[-90, 32], [-140, 30], [-40, 30], [-175, 25], [-5, 25]].map(([a, u]) => yaprak(32, 38, u, a)).join(''),
    sisal: () => [-165, -15, -145, -35, -125, -55, -90].map((a, i) => `<path d="M0 -5L${i < 2 ? 26 : 34} 0L0 5Z" transform="translate(32 54) rotate(${a})" fill="${i % 2 ? '#6fa58a' : '#5c9078'}" stroke="${K.yesK}" stroke-width="1.4" stroke-linejoin="round"/>`).join(''),
    koyun: () => koyun(false), koyunHasta: () => koyun(true),
    makas: () => cizgi('M20 40L52 8M22 26L56 30', { w: 5, s: '#8b97a6' }) + daire(15, 46, 8, 'none', K.ink, 4) + daire(15, 24, 8, 'none', K.ink, 4) + daire(33, 28, 2.4, K.ink),
    yun: () => pufs(32, 36, 24, 14, 14),
    gomlek: () => `<path d="M32 6C24 6 22 16 16 18L6 22C6 28 16 30 16 38C16 46 8 50 8 58C18 58 24 52 32 56C40 52 46 58 56 58C56 50 48 46 48 38C48 30 58 28 58 22L48 18C42 16 40 6 32 6Z" fill="${K.yun}" stroke="${K.ink}" stroke-width="2" stroke-linejoin="round"/>` + cizgi('M32 12V52', { s: K.yunG, w: 1.6, d: '3 4' }),
    tabak: () => `<path d="M8 28H56L50 56H14Z" fill="#c9a77e" stroke="${K.ink}" stroke-width="2"/>` + pufs(32, 24, 15, 6, 10),
    ayir: () => pufs(16, 20, 11, 3, 8) + daire(34, 20, 10, '#b9b2a5', K.ink, 1.6) + daire(50, 20, 8, '#7d746a', K.ink, 1.6) + cizgi('M6 42h14v14H6zM25 42h14v14H25zM44 42h14v14H44z', { f: '#dfe4ea', w: 2 }),
    yika: () => `<path d="M6 32H58L52 54Q32 60 12 54Z" fill="#a9b6c4" stroke="${K.ink}" stroke-width="2"/>` + pufs(22, 28, 9, 2, 8) + pufs(40, 28, 10, 5, 8) + cizgi('M22 12q-4 -4 0 -8M32 12q-4 -4 0 -8M42 12q-4 -4 0 -8', { s: K.soft, w: 2 }),
    cikrik: () => daire(26, 28, 20, 'none', K.kah, 4) + [0, 45, 90, 135].map(a => `<path d="M26 9v38" transform="rotate(${a} 26 28)" stroke="${K.kah}" stroke-width="2"/>`).join('') + daire(26, 28, 4, K.kahK) + cizgi('M26 28L14 60M26 28L40 60', { s: K.kahK, w: 3.4 }) + `<rect x="50" y="34" width="8" height="20" rx="2" fill="${K.yun}" stroke="${K.ink}" stroke-width="1.6"/>` + cizgi('M45 24L54 34', { s: K.yunG, w: 2 }),
    strayhgarn: () => cizgi('M12 34C12 12 52 12 52 34S12 56 12 34Z', { s: K.ink, w: 15 }) + cizgi('M12 34C12 12 52 12 52 34S12 56 12 34Z', { s: '#a7ab86', w: 12 }) + cizgi('M9 30l7 -5M20 19l3 7M32 13v8M43 17l-3 7M50 28l6 5M48 44l6 -2M36 48l1 8M24 48l-4 6M14 42l-6 3', { s: '#6d7152', w: 2 }),
    kamgarn: () => bobin(32, 34, .76, '#eab7bf', '#b96f7b'),
    yumurta: () => grup(8, 8, '', 1) + [[18, 22], [30, 18], [42, 24], [24, 34], [37, 36], [48, 38], [20, 46], [32, 50]].map(([x, y]) => daire(x, y, 5, '#f1e4b4', '#a58c3c', 1.6)).join(''),
    tirtil: () => yaprak(8, 46, 50, -10) + tirtil(32, 30, .92, -8, .8), kozaIpek: () => koza(32, 34, 1.05, -20), krizalit: () => koza(32, 34, 1.12, -20) + elips(32, 34, 15, 7, '#a5703c', K.kahK, 1.6, -20) + cizgi('M25 30l4 9M31 28l4 9M37 26l3 8', { s: K.kahK, w: 1.3 }), kelebek: () => kelebek(32, 34, .52),
    kazan: () => `<path d="M8 26H56V46Q56 58 44 58H20Q8 58 8 46Z" fill="#a9b6c4" stroke="${K.ink}" stroke-width="2"/><path d="M8 32Q20 26 32 32T56 32V26H8Z" fill="#a9cbe6"/>` + koza(24, 30, .4) + koza(42, 32, .4, 20) + cizgi('M22 16q-4 -4 0 -9M32 16q-4 -4 0 -9M42 16q-4 -4 0 -9', { s: K.soft, w: 2 }),
    beher: () => `<path d="M20 6V24L8 50Q6 58 14 58H50Q58 58 56 50L44 24V6Z" fill="#fff" stroke="${K.ink}" stroke-width="2" stroke-linejoin="round"/><path d="M15 38H49L54 50Q55 56 50 56H14Q9 56 10 50Z" fill="#e2b45c"/>` + cizgi('M16 6H48', { w: 3 }) + daire(26, 46, 3, '#fff') + daire(38, 50, 2.4, '#fff'),
    odun: () => `<path d="M10 26L44 14L56 24L22 38Z" fill="#c79b6b" stroke="${K.ink}" stroke-width="2" stroke-linejoin="round"/><path d="M22 38L56 24V40L22 54Z" fill="#a5784e" stroke="${K.ink}" stroke-width="2" stroke-linejoin="round"/>` + elips(16, 40, 9, 14, '#e6cfa6', K.ink, 2) + elips(16, 40, 4, 7, 'none', K.kah, 1.4),
    saat: () => daire(32, 32, 24, '#fff', K.ink, 2.4) + cizgi('M32 16V32L44 40', { w: 3 }) + cizgi('M32 10v3M32 51v3M10 32h3M51 32h3', { w: 2 }),
    duze: () => `<path d="M12 44H52L46 56H18Z" fill="#8b97a6" stroke="${K.ink}" stroke-width="2"/>` + cizgi('M20 42C20 24 28 20 30 6M28 42C28 26 32 20 32 6M36 42C36 26 32 20 33 6M44 42C44 24 36 20 34 6', { s: K.kimG, w: 2.4 })
  };
  const simge = ad => S[ad] ? `<svg viewBox="0 0 64 64" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${S[ad]()}</svg>` : '';
  // Diğer bölümlerin çizim dosyaları (ör. cizimler-orme.js) bu araçları kullanır ve kendi çizimlerini ekler
  const D = {}, ekle = (g, sm, dk) => { Object.assign(G, g); Object.assign(S, sm); Object.assign(D, dk); };
  const arac = { K, svg, yazi, cizgi, daire, elips, grup, yol, d, tup, kilavuz, r1, zar, kimlik, bobin, ok };
  return { doku: (t, w, h) => D[t] ? D[t](w || 360, h || 150) : doku(t, w, h), simge, gorsel: (ad, x) => G[ad] ? G[ad](x) : '', adlar: { G: Object.keys(G), S: Object.keys(S) }, arac, ekle, liste: () => ({ G: Object.keys(G), S: Object.keys(S), D: Object.keys(D) }) };
})();
