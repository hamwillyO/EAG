// Générateur de séries « trouver l’intrus » (niveaux moyen et difficile).
// Chaque question : 8 figures qui suivent une ou plusieurs règles, sauf une (l’intrus).
// Les séries sont reproductibles grâce à une graine (seed).
window.EAG = window.EAG || {};

EAG.abstrait = (function () {
  'use strict';

  // ---------- Hasard reproductible ----------
  function makeRng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const ri = (r, a, b) => a + Math.floor(r() * (b - a + 1));
  const pick = (r, arr) => arr[Math.floor(r() * arr.length)];
  const mod = (a, n) => ((a % n) + n) % n;
  function shuffle(r, arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  // ---------- Dessin (cadre 100 × 100) ----------
  const COL = { b: '#111', w: '#fff', g: '#9a9a9a' };
  const ST = 'stroke="#111" stroke-width="3"';

  function polyPts(sides, rad, cx, cy, rot) {
    const start = -90 + (sides % 2 === 0 ? 180 / sides : 0) + (rot || 0);
    const pts = [];
    for (let i = 0; i < sides; i++) {
      const a = (start + i * 360 / sides) * Math.PI / 180;
      pts.push((cx + rad * Math.cos(a)).toFixed(1) + ',' + (cy + rad * Math.sin(a)).toFixed(1));
    }
    return pts.join(' ');
  }
  function shape(s, fill, rad, cx, cy, rot) {
    rad = rad || 34; cx = cx || 50; cy = cy || 50;
    if (s === 0) return `<circle cx="${cx}" cy="${cy}" r="${rad * 0.95}" fill="${COL[fill]}" ${ST}/>`;
    // le triangle est un peu agrandi pour paraître de même taille
    const k = s === 3 ? 1.12 : 1;
    return `<polygon points="${polyPts(s, rad * k, cx, s === 3 ? cy + 4 : cy, rot)}" fill="${COL[fill]}" ${ST} stroke-linejoin="round"/>`;
  }
  function arrow(angle, scale, cx, cy) {
    scale = scale || 1; cx = cx || 50; cy = cy || 50;
    return `<g transform="translate(${cx} ${cy}) rotate(${angle}) scale(${scale})">` +
      `<rect x="-4.5" y="-10" width="9" height="40" fill="#111"/>` +
      `<polygon points="0,-34 -16,-8 16,-8" fill="#111"/></g>`;
  }
  const CORNERS = [[16, 16], [84, 16], [84, 84], [16, 84]]; // HG, HD, BD, BG (sens horaire)
  function dot(cx, cy, r, fill) {
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${COL[fill]}" stroke="#111" stroke-width="2.5"/>`;
  }
  function dots(n, fill) {
    let s = '';
    for (let i = 0; i < n; i++) {
      const x = 24 + (i % 3) * 26, y = 24 + Math.floor(i / 3) * 26;
      s += dot(x, y, 9, fill);
    }
    return s;
  }
  // grille 3×3, cells = {index: couleur}
  function grid(cells) {
    let s = '';
    for (let i = 0; i < 9; i++) {
      const x = 11 + (i % 3) * 26, y = 11 + Math.floor(i / 3) * 26;
      const f = cells[i] ? COL[cells[i]] : '#fff';
      s += `<rect x="${x}" y="${y}" width="26" height="26" fill="${f}" stroke="#777" stroke-width="2"/>`;
    }
    return s;
  }
  const PERIM = [0, 1, 2, 5, 8, 7, 6, 3]; // tour de la grille dans le sens horaire
  function rings(n, centerFill) {
    let s = '';
    const radii = [42, 32, 22, 12];
    for (let i = 0; i < n; i++) {
      const last = i === n - 1;
      s += `<circle cx="50" cy="50" r="${radii[i]}" fill="${last && centerFill ? COL[centerFill] : 'none'}" stroke="#111" stroke-width="3"/>`;
    }
    return s;
  }
  function clock(a1, a2) {
    const rad = d => (d - 90) * Math.PI / 180;
    const x1 = 50 + 32 * Math.cos(rad(a1)), y1 = 50 + 32 * Math.sin(rad(a1));
    const x2 = 50 + 20 * Math.cos(rad(a2)), y2 = 50 + 20 * Math.sin(rad(a2));
    return `<circle cx="50" cy="50" r="42" fill="#fff" stroke="#111" stroke-width="3"/>` +
      `<line x1="50" y1="50" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="#111" stroke-width="4" stroke-linecap="round"/>` +
      `<line x1="50" y1="50" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#111" stroke-width="8" stroke-linecap="round"/>` +
      `<circle cx="50" cy="50" r="4" fill="#111"/>`;
  }
  function frameDot(corner, fill) {
    const c = [[30, 30], [70, 30], [70, 70], [30, 70]][corner];
    return `<rect x="18" y="18" width="64" height="64" fill="#fff" stroke="#111" stroke-width="3"/>` + dot(c[0], c[1], 7, fill);
  }
  function smallDotsIn(n) {
    // petits points centrés (1 à 7) à l’intérieur d’une forme
    const layouts = {
      1: [[50, 54]], 2: [[42, 54], [58, 54]], 3: [[38, 54], [50, 54], [62, 54]],
      4: [[42, 46], [58, 46], [42, 62], [58, 62]], 5: [[38, 46], [50, 46], [62, 46], [44, 62], [56, 62]],
      6: [[38, 46], [50, 46], [62, 46], [38, 62], [50, 62], [62, 62]], 7: [[38, 42], [50, 42], [62, 42], [38, 56], [50, 56], [62, 56], [50, 70]]
    };
    return (layouts[n] || []).map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="#111"/>`).join('');
  }

  const SENS = s => s > 0 ? 'dans le sens des aiguilles d’une montre' : 'dans le sens inverse des aiguilles d’une montre';
  const NOMS = { 0: 'cercle', 3: 'triangle', 4: 'carré', 5: 'pentagone', 6: 'hexagone' };
  const COUL = { b: 'noir', w: 'blanc', g: 'gris' };

  // ---------- Générateurs de règles ----------
  // Chaque générateur renvoie { frames: [svg…8], k: index de l’intrus (0-7), regle, defaut }

  // Flèche qui tourne d’un angle constant
  function gArrowRot(r) {
    const step = pick(r, [45, -45, 90, -90]);
    const start = ri(r, 0, 7) * 45;
    const k = ri(r, 0, 7);
    const ang = i => start + step * i;
    let wrong = ang(k) + (Math.abs(step) === 45 ? pick(r, [90, 180, -90]) : pick(r, [45, 180, -45]));
    return {
      frames: [...Array(8)].map((_, i) => arrow(i === k ? wrong : ang(i))),
      k, regle: `La flèche tourne de ${Math.abs(step)}° ${SENS(step)} d’une figure à l’autre.`,
      defaut: 'sa flèche n’a pas la bonne orientation'
    };
  }

  // Nombre de points qui augmente/diminue + couleur qui alterne
  function gDotsCountFill(r) {
    const up = r() < 0.5;
    const start = up ? ri(r, 1, 2) : ri(r, 8, 9);
    const cnt = i => up ? start + i : start - i;
    const f0 = pick(r, ['b', 'w']);
    const fill = i => (i % 2 === 0 ? f0 : (f0 === 'b' ? 'w' : 'b'));
    const k = ri(r, 0, 7);
    const type = pick(r, ['n', 'f']);
    let wn = cnt(k), wf = fill(k);
    if (type === 'n') { wn = cnt(k) + (cnt(k) >= 9 ? -2 : cnt(k) <= 1 ? 2 : pick(r, [1, -1, 2])); if (wn > 9) wn = cnt(k) - 1; }
    else wf = wf === 'b' ? 'w' : 'b';
    return {
      frames: [...Array(8)].map((_, i) => i === k ? dots(wn, wf) : dots(cnt(i), fill(i))),
      k, regle: `Le nombre de points ${up ? 'augmente' : 'diminue'} de 1 à chaque figure et la couleur des points alterne (noir / blanc).`,
      defaut: type === 'n' ? 'elle n’a pas le bon nombre de points' : 'ses points n’ont pas la bonne couleur'
    };
  }

  // Case noire qui fait le tour de la grille
  function gGridMove(r) {
    const step = pick(r, [1, -1, 2, -2]);
    const start = ri(r, 0, 7);
    const k = ri(r, 0, 7);
    const p = i => mod(start + step * i, 8);
    let wrongCell;
    if (r() < 0.3) wrongCell = 4; // case centrale
    else wrongCell = PERIM[mod(p(k) + pick(r, [3, 4, -3]), 8)];
    return {
      frames: [...Array(8)].map((_, i) => grid({ [i === k ? wrongCell : PERIM[p(i)]]: 'b' })),
      k, regle: `La case noire avance de ${Math.abs(step)} case${Math.abs(step) > 1 ? 's' : ''} sur le tour de la grille, ${SENS(step)}.`,
      defaut: 'sa case noire n’est pas au bon endroit'
    };
  }

  // Cycle de 3 formes + couleur qui alterne
  function gShapeCycleFill(r, hard) {
    const cyc = shuffle(r, [0, 3, 4, 5, 6]).slice(0, 3);
    const f0 = pick(r, ['b', 'w']);
    const fill = i => (i % 2 === 0 ? f0 : (f0 === 'b' ? 'w' : 'b'));
    const type = pick(r, ['s', 'f']);
    // pour une erreur de forme, l’intrus doit être dans une position qui se répète 3 fois (cohérence du cycle)
    const k = type === 's' ? pick(r, [0, 1, 3, 4, 6, 7]) : ri(r, 0, 7);
    let ws = cyc[k % 3], wf = fill(k);
    if (type === 's') {
      const others = hard ? cyc.filter(x => x !== cyc[k % 3]) : [0, 3, 4, 5, 6].filter(x => !cyc.includes(x));
      ws = pick(r, others);
    } else wf = wf === 'b' ? 'w' : 'b';
    return {
      frames: [...Array(8)].map((_, i) => i === k ? shape(ws, wf) : shape(cyc[i % 3], fill(i))),
      k, regle: `Les formes se suivent dans l’ordre ${NOMS[cyc[0]]} → ${NOMS[cyc[1]]} → ${NOMS[cyc[2]]}, puis recommencent ; la couleur alterne (noir / blanc).`,
      defaut: type === 's' ? 'ce n’est pas la bonne forme dans le cycle' : 'elle n’a pas la bonne couleur'
    };
  }

  // Point dans un coin d’un carré qui tourne (+ couleur alternée au niveau difficile)
  function gCornerFrame(r, hard) {
    const step = pick(r, [1, -1]);
    const start = ri(r, 0, 3);
    const k = ri(r, 0, 7);
    const c = i => mod(start + step * i, 4);
    const f0 = pick(r, ['b', 'w']);
    const fill = i => hard ? (i % 2 === 0 ? f0 : (f0 === 'b' ? 'w' : 'b')) : 'b';
    const type = hard ? pick(r, ['c', 'f']) : 'c';
    let wc = c(k), wf = fill(k);
    if (type === 'c') wc = mod(c(k) + pick(r, [2, -step]), 4); else wf = wf === 'b' ? 'w' : 'b';
    return {
      frames: [...Array(8)].map((_, i) => i === k ? frameDot(wc, wf) : frameDot(c(i), fill(i))),
      k, regle: `Le point passe au coin suivant ${SENS(step)}` + (hard ? ' et sa couleur alterne (noir / blanc).' : '.'),
      defaut: type === 'c' ? 'son point n’est pas dans le bon coin' : 'son point n’a pas la bonne couleur'
    };
  }

  // Nombre de cercles : 1, 2, 3 (ou 1 à 4) puis on recommence (+ centre plein/vide au niveau difficile)
  function gRings(r, hard) {
    const m = pick(r, [3, 4]);
    const start = ri(r, 0, m - 1);
    const n = i => 1 + mod(start + i, m);
    const k = ri(r, 0, 7);
    const cf = i => hard ? (i % 2 === 0 ? 'b' : null) : null;
    const type = hard ? pick(r, ['n', 'c']) : 'n';
    let wn = n(k), wc = cf(k);
    if (type === 'n') { const opts = [1, 2, 3, 4].filter(x => x !== n(k)); wn = pick(r, opts); }
    else wc = wc ? null : 'b';
    return {
      frames: [...Array(8)].map((_, i) => i === k ? rings(wn, wc) : rings(n(i), cf(i))),
      k, regle: `Le nombre de cercles augmente de 1 jusqu’à ${m}, puis recommence à 1` + (hard ? ' ; le centre est plein une figure sur deux.' : '.'),
      defaut: type === 'n' ? 'elle n’a pas le bon nombre de cercles' : 'son centre n’a pas le bon remplissage'
    };
  }

  // Carré qui rétrécit + alternance droit / sur la pointe
  function gSizeRot(r) {
    const size = i => 34 - i * 3.4;
    const k = ri(r, 0, 7);
    const type = pick(r, ['s', 'o']);
    const rot0 = pick(r, [0, 45]);
    const rot = i => (i % 2 === 0 ? rot0 : 45 - rot0);
    let ws = size(k), wr = rot(k);
    if (type === 's') ws = size(k) + (k >= 5 ? 10 : k <= 1 ? -9 : pick(r, [9, -9]));
    else wr = 45 - wr;
    return {
      frames: [...Array(8)].map((_, i) => i === k ? shape(4, 'b', ws, 50, 50, wr) : shape(4, 'b', size(i), 50, 50, rot(i))),
      k, regle: 'Le carré rétrécit régulièrement et il est alternativement posé à plat puis sur la pointe.',
      defaut: type === 's' ? 'elle n’a pas la bonne taille' : 'elle n’a pas la bonne orientation'
    };
  }

  // Chaque forme apparaît deux fois (pleine puis vide), le nombre de côtés augmente
  function gPairsSides(r) {
    const s0 = ri(r, 3, 4);
    const sides = i => s0 + Math.floor(i / 2);
    const fill = i => (i % 2 === 0 ? 'b' : 'w');
    const k = ri(r, 0, 7);
    const type = pick(r, ['s', 'f']);
    let ws = sides(k), wf = fill(k);
    if (type === 's') ws = sides(k) + (k % 2 === 0 ? -1 : 1) * (sides(k) <= 3 ? -1 : 1);
    else wf = wf === 'b' ? 'w' : 'b';
    if (ws < 3) ws = sides(k) + 2;
    return {
      frames: [...Array(8)].map((_, i) => i === k ? shape(ws, wf) : shape(sides(i), fill(i))),
      k, regle: 'Chaque forme apparaît deux fois, d’abord pleine puis vide, et le nombre de côtés augmente de 1 à chaque nouvelle forme.',
      defaut: type === 's' ? 'elle n’a pas le bon nombre de côtés' : 'elle n’a pas le bon remplissage'
    };
  }

  // --- Difficile ---

  // Flèche qui tourne + point qui change de coin + couleur du point qui alterne
  function gArrowCornerColor(r) {
    const step = pick(r, [45, -45, 90, -90]);
    const start = ri(r, 0, 7) * 45;
    const cstep = pick(r, [1, -1]);
    const c0 = ri(r, 0, 3);
    const f0 = pick(r, ['b', 'w']);
    const ang = i => start + step * i;
    const c = i => mod(c0 + cstep * i, 4);
    const fill = i => (i % 2 === 0 ? f0 : (f0 === 'b' ? 'w' : 'b'));
    const k = ri(r, 0, 7);
    const type = pick(r, ['a', 'c', 'f']);
    let wa = ang(k), wc = c(k), wf = fill(k);
    if (type === 'a') wa = ang(k) + (Math.abs(step) === 45 ? pick(r, [90, 180]) : pick(r, [45, 180]));
    else if (type === 'c') wc = mod(c(k) + 2, 4);
    else wf = wf === 'b' ? 'w' : 'b';
    const fig = (a, cc, f) => arrow(a, 0.72, 50, 50) + dot(CORNERS[cc][0], CORNERS[cc][1], 7, f);
    return {
      frames: [...Array(8)].map((_, i) => i === k ? fig(wa, wc, wf) : fig(ang(i), c(i), fill(i))),
      k, regle: `Trois règles : la flèche tourne de ${Math.abs(step)}° ${SENS(step)} ; le petit rond passe au coin suivant ${SENS(cstep)} ; sa couleur alterne (noir / blanc).`,
      defaut: type === 'a' ? 'sa flèche n’a pas la bonne orientation' : type === 'c' ? 'son petit rond n’est pas dans le bon coin' : 'son petit rond n’a pas la bonne couleur'
    };
  }

  // Deux cases (noire et grise) qui tournent à des vitesses différentes
  function gTwoCells(r) {
    for (let tries = 0; tries < 50; tries++) {
      const s1 = pick(r, [1, -1]), s2 = pick(r, [2, -2, -1, 1]).valueOf();
      if (s1 === s2) continue;
      const a0 = ri(r, 0, 7), b0 = ri(r, 0, 7);
      const pa = i => mod(a0 + s1 * i, 8), pb = i => mod(b0 + s2 * i, 8);
      let clash = false;
      for (let i = 0; i < 8; i++) if (pa(i) === pb(i)) clash = true;
      if (clash) continue;
      const k = ri(r, 0, 7);
      const which = pick(r, ['b', 'g']);
      const cur = which === 'b' ? pa(k) : pb(k), other = which === 'b' ? pb(k) : pa(k);
      const opts = [0, 1, 2, 3, 4, 5, 6, 7].filter(x => x !== cur && x !== other && x !== mod(cur + (which === 'b' ? s1 : s2), 8) && x !== mod(cur - (which === 'b' ? s1 : s2), 8));
      const w = pick(r, opts);
      const fig = (a, b) => grid({ [PERIM[a]]: 'b', [PERIM[b]]: 'g' });
      const desc = s => `${Math.abs(s)} case${Math.abs(s) > 1 ? 's' : ''} ${s > 0 ? '(sens horaire)' : '(sens anti-horaire)'}`;
      return {
        frames: [...Array(8)].map((_, i) => i === k ? (which === 'b' ? fig(w, pb(i)) : fig(pa(i), w)) : fig(pa(i), pb(i))),
        k, regle: `Sur le tour de la grille, la case noire avance de ${desc(s1)} et la case grise de ${desc(s2)}.`,
        defaut: which === 'b' ? 'sa case noire n’est pas au bon endroit' : 'sa case grise n’est pas au bon endroit'
      };
    }
    return gGridMove(r);
  }

  // Deux suites de points entrelacées
  function gInterleaved(r) {
    const v = pick(r, [
      { a: 1, da: 1, b: 9, db: -1 }, { a: 2, da: 2, b: 7, db: -2 }, { a: 9, da: -1, b: 2, db: 2 }, { a: 1, da: 2, b: 8, db: -1 }
    ]);
    const n = i => i % 2 === 0 ? v.a + v.da * (i / 2) : v.b + v.db * ((i - 1) / 2);
    const k = ri(r, 0, 7);
    let w = n(k) + pick(r, [1, -1]);
    if (w < 1 || w > 9) w = n(k) + (w < 1 ? 1 : -1);
    if (w === n(k)) w = n(k) === 9 ? 8 : n(k) + 1;
    const f = pick(r, ['b', 'w']);
    return {
      frames: [...Array(8)].map((_, i) => dots(i === k ? w : n(i), f)),
      k, regle: `Deux suites s’alternent : figures 1, 3, 5, 7 (${[0, 2, 4, 6].map(n).join(', ')} points) et figures 2, 4, 6, 8 (${[1, 3, 5, 7].map(n).join(', ')} points).`,
      defaut: 'elle n’a pas le bon nombre de points'
    };
  }

  // Horloge à deux aiguilles qui tournent en sens contraires
  function gClock(r) {
    const s1 = pick(r, [90, -90]), s2 = s1 > 0 ? -45 : 45;
    const a0 = ri(r, 0, 3) * 90, b0 = ri(r, 0, 7) * 45;
    const A = i => a0 + s1 * i, B = i => b0 + s2 * i;
    const k = ri(r, 0, 7);
    const which = pick(r, ['l', 'c']);
    let wa = A(k), wb = B(k);
    if (which === 'l') wa = A(k) + 180; else wb = B(k) + pick(r, [90, 180]);
    return {
      frames: [...Array(8)].map((_, i) => i === k ? clock(wa, wb) : clock(A(i), B(i))),
      k, regle: `La grande aiguille (fine) tourne de 90° ${SENS(s1)} ; la petite aiguille (épaisse) tourne de 45° ${SENS(s2)}.`,
      defaut: which === 'l' ? 'sa grande aiguille n’a pas la bonne position' : 'sa petite aiguille n’a pas la bonne position'
    };
  }

  // Nombre de points = nombre de côtés
  function gSidesDots(r) {
    const sides = [...Array(8)].map(() => ri(r, 3, 6));
    // éviter deux formes identiques consécutives trop nombreuses
    for (let i = 1; i < 8; i++) if (sides[i] === sides[i - 1]) sides[i] = sides[i] === 6 ? 3 : sides[i] + 1;
    const k = ri(r, 0, 7);
    const w = sides[k] + pick(r, [1, -1]);
    const fig = (s, n) => `<polygon points="${polyPts(s, s === 3 ? 44 : 40, 50, s === 3 ? 56 : 52)}" fill="#fff" stroke="#111" stroke-width="3" stroke-linejoin="round"/>` + smallDotsIn(n);
    return {
      frames: sides.map((s, i) => fig(s, i === k ? w : s)),
      k, regle: 'Dans chaque figure, le nombre de points à l’intérieur est égal au nombre de côtés de la forme.',
      defaut: 'son nombre de points ne correspond pas au nombre de côtés'
    };
  }

  // Flèche qui tourne alternativement de 45° puis de 90°
  function gAltRot(r) {
    const dir = pick(r, [1, -1]);
    const start = ri(r, 0, 7) * 45;
    const ang = [start];
    for (let i = 1; i < 8; i++) ang.push(ang[i - 1] + dir * (i % 2 === 1 ? 45 : 90));
    const k = ri(r, 0, 7);
    const wrong = ang[k] + pick(r, [180, 135 * dir * -1]);
    return {
      frames: ang.map((a, i) => arrow(i === k ? wrong : a)),
      k, regle: `La flèche tourne ${SENS(dir)}, alternativement de 45° puis de 90°.`,
      defaut: 'sa flèche n’a pas la bonne orientation'
    };
  }

  // ---------- Assemblage d’une série ----------
  const MOYEN = [gArrowRot, gDotsCountFill, gGridMove, r => gShapeCycleFill(r, false), r => gCornerFrame(r, false), r => gRings(r, false), gSizeRot, gPairsSides, gGridMove];
  const DIFFICILE = [gArrowCornerColor, gTwoCells, gInterleaved, gClock, r => gShapeCycleFill(r, true), gSidesDots, gAltRot, r => gRings(r, true), r => gCornerFrame(r, true)];

  function generate(level, seed) {
    const r = makeRng(seed || Math.floor(Math.random() * 1e9));
    const pool = level === 'difficile' ? DIFFICILE : MOYEN;
    const list = shuffle(r, pool.concat(pool)).slice(0, 18);
    return list.map(g => {
      const q = g(r);
      return {
        svg: q.frames,
        a: q.k + 1,
        e: `${q.regle} La figure ${q.k + 1} est l’intrus : ${q.defaut}.`
      };
    });
  }

  function tile(inner) {
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img"><rect x="1.5" y="1.5" width="97" height="97" fill="#fff" stroke="#999" stroke-width="2"/>${inner}</svg>`;
  }

  return { generate, tile };
})();
