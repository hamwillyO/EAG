// EAG A2 – Entraînement : application hors-ligne (aucun serveur, données sur le téléphone)
(function () {
  'use strict';

  const app = document.getElementById('app');

  // ---------- Référentiel ----------
  const LEVELS = [
    { id: 'facile', nom: 'Facile', desc: 'Les exercices du document, à l’identique.' },
    { id: 'moyen', nom: 'Moyen', desc: 'Même format, calculs croisés et pièges plus fins.' },
    { id: 'difficile', nom: 'Difficile', desc: 'Plus d’annexes, seuils exacts, règles combinées.' }
  ];
  const TESTS = [
    { id: 'numerique', nom: 'Raisonnement numérique', court: 'Numérique', min: 8, type: 'vf', unite: 'affirmations' },
    { id: 'verbal', nom: 'Raisonnement verbal', court: 'Verbal', min: 8, type: 'vf', unite: 'affirmations' },
    { id: 'abstrait', nom: 'Raisonnement abstrait', court: 'Abstrait', min: 5, type: 'abs', unite: 'questions' },
    { id: 'jugement', nom: 'Conseiller et client', court: 'Jugement situationnel', min: 30, type: 'qcm', unite: 'situations' },
    { id: 'planification', nom: 'Planification', court: 'Planification', min: 30, type: 'plan', unite: 'tâches' }
  ];
  const VF = [{ v: 'V', l: 'Vrai' }, { v: 'F', l: 'Faux' }, { v: 'I', l: 'Indéterminée' }];
  const VFL = { V: 'Vrai', F: 'Faux', I: 'Indéterminée' };
  const JOURS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];
  const JC = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'];
  const HEURES = ['08h00 – 09h00', '09h00 – 10h00', '10h00 – 11h00', '11h00 – 12h00'];
  const LETTRES = 'ABCD';

  // ---------- Stockage local ----------
  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* stockage plein ou désactivé */ } };
  const defMinutes = () => Object.fromEntries(TESTS.map(t => [t.id, t.min]));
  let settings = load('eag-settings', null) || { chrono: true, minutes: defMinutes(), level: 'facile' };
  settings.minutes = Object.assign(defMinutes(), settings.minutes || {});
  let historique = load('eag-historique', []);

  // ---------- Utilitaires ----------
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmtTime = s => { s = Math.max(0, Math.round(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const testDef = id => TESTS.find(t => t.id === id);
  const levelDef = id => LEVELS.find(l => l.id === id);
  function shuffleIdx(n) { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  let S = null; // session de test en cours
  let timerId = null;

  // ---------- Navigation (le bouton « retour » du téléphone revient à l’accueil) ----------
  function go(view, push = true) {
    if (push) history.pushState({ v: view }, '');
    window.scrollTo(0, 0);
    ({ home: renderHome, reglages: renderReglages, conseils: renderConseils, historique: renderHistorique }[view] || renderHome)();
  }
  window.addEventListener('popstate', () => {
    if (S && !S.fini) {
      if (confirm('Quitter le test en cours ? Tes réponses seront perdues.')) { stopTimer(); S = null; go('home', false); }
      else history.pushState({ v: 'run' }, '');
      return;
    }
    S = null; go('home', false);
  });

  // ---------- Contenus « conseils » (repris du document) ----------
  const DISCLAIMER = 'Format réel : l’abstrait est une ligne de figures avec un intrus ; le verbal et le numérique ont 5 annexes minimum avec des affirmations Vrai / Faux / Indéterminée, et pas assez de temps pour tout faire ; la planification est un agenda avec 26 mails visibles dès le départ ; le jugement situationnel est composé de mini études de cas. Ce n’est pas une information officielle de GovJobs.';

  const CONSEILS_GENERAUX = `
    <h3>Le format (groupe A2) – dans l’ordre de l’examen – durée totale : 2 heures</h3>
    <div class="table-wrap"><table class="t">
      <tr><th>Épreuve</th><th>Format</th><th>Durée indicative</th></tr>
      <tr><td>Raisonnement numérique</td><td>5 annexes minimum (CA, bilan, utilisation des fonds, parts de marché…) + 18 affirmations V / F / I</td><td>6 à 8 min : trop court pour tout faire ; calculatrice de l’ordinateur</td></tr>
      <tr><td>Raisonnement verbal</td><td>5 annexes minimum + 18 affirmations V / F / Indéterminée</td><td>6 à 8 min : trop court pour tout faire</td></tr>
      <tr><td>Raisonnement abstrait</td><td>Une ligne de figures (7 à 8), trouver l’intrus ; 18 questions</td><td>≈ 5 min (indiqué par un site de préparation)</td></tr>
      <tr><td>Conseiller et client (jugement situationnel)</td><td>Mini études de cas avec 3 ou 4 réponses longues, choisir la meilleure</td><td>≈ 30 min</td></tr>
      <tr><td>Planification</td><td>26 mails visibles + agenda du lundi au vendredi, tâches d’1 h, après-midis bloqués</td><td>≈ 30 min</td></tr>
    </table></div>
    <p class="note"><b>Score :</b> chaque épreuve est notée sur une échelle de 1 à 9 (Stanine) et toutes ont le même poids. Il faut 5 sur 9 de moyenne. Une épreuve ratée peut donc être compensée par une autre : ne laisse aucune épreuve de côté, et ne panique pas si l’une se passe mal.</p>
    <p><b>Conseil de rythme :</b> verbal et numérique, c’est 18 questions en 6 à 8 minutes, et l’énoncé dit qu’il n’y a pas le temps de tout faire. Commence par les questions rapides et ne passe pas plus de 20 à 25 secondes sur une question.</p>
    <h3>Stratégie pour le verbal et le numérique (trop de questions, pas assez de temps)</h3>
    <ul>
      <li>Parcours d’abord les titres des annexes (10 secondes), sans les lire en détail.</li>
      <li>Lis l’affirmation d’abord, puis va chercher l’information dans l’annexe concernée. Ne lis pas toutes les annexes avant de répondre.</li>
      <li>Commence par les questions faciles : une seule annexe, pas de calcul, ou un mot-piège repérable (« toujours », « exclusivement », une cause non donnée, une prévision).</li>
      <li>Garde les gros calculs pour la fin (pourcentages, variations, ratios).</li>
      <li>Ne passe pas plus de 20 à 25 secondes sur une question. Si ça bloque, passe à la suivante.</li>
      <li>Regarde dans les consignes si une mauvaise réponse fait perdre des points. Si ce n’est pas précisé, ne laisse pas de questions vides à la fin si tu as encore quelques secondes.</li>
      <li>Ne te laisse pas démoraliser si tu vois que tu n’avances pas : les autres épreuves comptent autant.</li>
    </ul>`;

  const CONSEILS = {
    numerique: `
      <p class="note">Format réel : 5 annexes (chiffre d’affaires, bilan comptable, utilisation des fonds, parts de marché, employés et clients…), 18 affirmations à classer Vrai / Faux / Indéterminée. Dans le vrai test, il n’y a pas le temps de tout faire. Fais d’abord la série sans chrono, puis refais-la en 6 à 8 minutes en choisissant les questions les plus rapides.</p>
      <div class="table-wrap"><table class="t">
        <tr><th>Calcul fréquent</th><th>Méthode</th></tr>
        <tr><td>Variation en %</td><td>(nouveau − ancien) ÷ ancien</td></tr>
        <tr><td>Part d’un total</td><td>partie ÷ total (× 100)</td></tr>
        <tr><td>Marge nette</td><td>résultat net ÷ chiffre d’affaires</td></tr>
        <tr><td>« Plus de X % »</td><td>calcule le seuil : valeur × X ÷ 100, puis compare</td></tr>
        <tr><td>Bilan</td><td>le total de l’actif est toujours égal au total du passif</td></tr>
      </table></div>
      <p>Les questions ne disent pas dans quelle annexe chercher : c’est à toi de retrouver l’information. Comme dans le vrai test, tu passes d’une annexe à l’autre avec des onglets. Tu peux utiliser la calculatrice du téléphone.</p>`,
    verbal: `
      <p class="note">Format réel : 5 annexes (présentation de l’entreprise, dirigeants et leur métier, qui prend les décisions…), 18 affirmations à classer Vrai / Faux / Indéterminée, en 6 à 8 minutes. Fais d’abord la série sans chrono, puis refais-la en temps limité.</p>
      <p><b>Rappels :</b> « prévoit / à l’étude / envisage » n’est pas « fera ». Les nombres exacts demandent de lire attentivement les tranches (« supérieur à », « inférieur à », « entre »). Une cause qui n’est pas écrite : Indéterminée.</p>`,
    abstrait: `
      <p><b>Principe :</b> une rangée de 8 figures. Elles suivent une règle (nombre qui augmente, rotation, alternance de couleurs, cycle de formes…) sauf une : l’intrus. Donne son numéro (1 à 8).</p>
      <ul>
        <li>Cherche la progression : le nombre d’éléments augmente-t-il de 1 ? la flèche tourne-t-elle de 45° ou 90° ? la couleur alterne-t-elle ?</li>
        <li>Repère la figure qui casse le rythme, par exemple 1, 2, 3, 3, 5 : la 4ᵉ répète la 3ᵉ au lieu de montrer 4.</li>
        <li>Compare deux figures voisines : si l’écart n’est pas le même qu’ailleurs, regarde juste avant et juste après.</li>
        <li>Il peut y avoir deux règles à la fois (par exemple l’angle d’une flèche et la couleur d’un petit rond).</li>
        <li>Compte ton temps : environ 15 secondes par question. Si tu n’y arrives pas, passe.</li>
      </ul>`,
    jugement: `
      <p class="note">Format réel : des situations courtes avec 3 ou 4 réponses rédigées en longues phrases. Il faut choisir la meilleure.</p>
      <p><b>Les idées clés :</b> accueillir poliment, ne jamais inventer ni promettre l’impossible, être honnête sur les délais, orienter, expliquer, respecter l’égalité de traitement.</p>`,
    planification: `
      <p class="note">Format réel : tu reviens de vacances lundi 8h00. Les 26 mails sont tous visibles dès le départ, dans le désordre. Chaque tâche dure 1 h (une case), et les après-midis sont bloqués : il y a 20 cases libres (matins du lundi au vendredi). Rien n’indique ce qui est urgent : c’est à toi de le déduire. Dans le vrai test, les mails et l’agenda sont sur deux pages différentes : prends donc des notes sur ton brouillon.</p>
      <h3>Méthode</h3>
      <ul>
        <li>Lis les 26 mails en entier avant de placer quoi que ce soit. Regarde en particulier les mails qui retirent ou modifient des tâches (souvent le dernier).</li>
        <li>Note une ligne par tâche sur ton brouillon : jour, créneau ou échéance, dépendance (« après X »).</li>
        <li>Place d’abord les heures fixes, puis les tâches qui n’ont qu’un seul créneau possible, puis les autres.</li>
        <li>Compte les cases : s’il y a plus de tâches que de cases, sacrifie la tâche la moins importante pour l’événement (celle qui est « si tu as un moment », un petit plus).</li>
        <li>Un mail d’urgence (incendie, assurance sans laquelle l’événement n’a pas lieu) passe avant le reste.</li>
      </ul>`
  };

  // ---------- Écran d’accueil ----------
  function renderHome() {
    const lv = settings.level;
    app.innerHTML = `
      <header class="top"><h1>EAG A2 <span>Entraînement</span></h1>
        <button class="icon-btn" data-go="reglages" aria-label="Réglages">⚙️</button></header>
      <main class="wrap">
        <p class="lead">Abstrait • Verbal • Numérique • Planification • Jugement situationnel</p>
        <div class="levels" role="tablist">
          ${LEVELS.map(l => `<button class="lvl ${l.id === lv ? 'on' : ''}" data-level="${l.id}" role="tab" aria-selected="${l.id === lv}">${l.nom}</button>`).join('')}
        </div>
        <p class="muted small">${esc(levelDef(lv).desc)}</p>
        <div class="chrono-line">
          <label class="switch"><input type="checkbox" id="chronoToggle" ${settings.chrono ? 'checked' : ''}><span></span></label>
          <span>${settings.chrono ? 'Chronomètre activé' : 'Sans chrono (entraînement libre)'}</span>
        </div>
        <div class="cards">
          ${TESTS.map((t, i) => {
            const series = EAG.data[lv][t.id] || [];
            return `<section class="card">
              <div class="card-h"><span class="num">${i + 1}</span><div><h2>${t.nom}</h2>
              <p class="muted small">${settings.chrono ? fmtDuree(settings.minutes[t.id]) : 'sans limite de temps'}</p></div></div>
              <div class="series">${series.map((s, si) => `<button class="btn" data-start="${t.id}" data-si="${si}">${esc(s.nom)}</button>`).join('')}</div>
            </section>`;
          }).join('')}
        </div>
        <div class="links">
          <button class="btn ghost" data-go="conseils">📘 Format & conseils</button>
          <button class="btn ghost" data-go="historique">📈 Mes résultats</button>
        </div>
        <p class="muted tiny">${esc(DISCLAIMER)}</p>
      </main>`;
    app.querySelectorAll('[data-level]').forEach(b => b.onclick = () => { settings.level = b.dataset.level; save('eag-settings', settings); renderHome(); });
    app.querySelector('#chronoToggle').onchange = e => { settings.chrono = e.target.checked; save('eag-settings', settings); renderHome(); };
    bindGo();
    app.querySelectorAll('[data-start]').forEach(b => b.onclick = () => renderIntro(lv, b.dataset.start, +b.dataset.si));
  }
  const fmtDuree = m => `${m} min`;
  function bindGo() { app.querySelectorAll('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go)); }

  // ---------- Réglages ----------
  function renderReglages() {
    app.innerHTML = `
      <header class="top"><button class="icon-btn" data-go="home" aria-label="Retour">←</button><h1>Réglages</h1><span></span></header>
      <main class="wrap">
        <section class="card">
          <div class="chrono-line">
            <label class="switch"><input type="checkbox" id="chr" ${settings.chrono ? 'checked' : ''}><span></span></label>
            <span>Chronomètre activé</span>
          </div>
          <p class="muted small">Désactive le chronomètre pour faire les tests sans contrainte de temps.</p>
        </section>
        <section class="card">
          <h2>Durée de chaque test (minutes)</h2>
          ${TESTS.map(t => `<label class="row-input"><span>${t.nom}</span>
            <input type="number" min="1" max="120" step="1" inputmode="numeric" data-min="${t.id}" value="${settings.minutes[t.id]}"></label>`).join('')}
          <button class="btn ghost" id="reset">Rétablir les durées du document</button>
          <p class="muted small">Durées du document : numérique et verbal 6 à 8 min (8 par défaut), abstrait ≈ 5 min, conseiller et client ≈ 30 min, planification ≈ 30 min.</p>
        </section>
        <section class="card">
          <h2>Données</h2>
          <p class="muted small">Tout est enregistré uniquement sur cet appareil.</p>
          <button class="btn danger" id="wipe">Effacer l’historique des résultats</button>
        </section>
      </main>`;
    bindGo();
    app.querySelector('#chr').onchange = e => { settings.chrono = e.target.checked; save('eag-settings', settings); };
    app.querySelectorAll('[data-min]').forEach(inp => inp.onchange = () => {
      const v = Math.min(120, Math.max(1, parseInt(inp.value, 10) || testDef(inp.dataset.min).min));
      inp.value = v; settings.minutes[inp.dataset.min] = v; save('eag-settings', settings);
    });
    app.querySelector('#reset').onclick = () => { settings.minutes = defMinutes(); save('eag-settings', settings); renderReglages(); };
    app.querySelector('#wipe').onclick = () => { if (confirm('Effacer tous les résultats enregistrés ?')) { historique = []; save('eag-historique', historique); alert('Historique effacé.'); } };
  }

  // ---------- Conseils ----------
  function renderConseils() {
    app.innerHTML = `
      <header class="top"><button class="icon-btn" data-go="home" aria-label="Retour">←</button><h1>Format & conseils</h1><span></span></header>
      <main class="wrap prose">
        <p class="note">${esc(DISCLAIMER)}</p>
        ${CONSEILS_GENERAUX}
        ${TESTS.map((t, i) => `<h2>Épreuve ${i + 1} – ${t.nom}</h2>${CONSEILS[t.id]}`).join('')}
      </main>`;
    bindGo();
  }

  // ---------- Historique ----------
  function renderHistorique() {
    const rows = historique.slice().reverse();
    app.innerHTML = `
      <header class="top"><button class="icon-btn" data-go="home" aria-label="Retour">←</button><h1>Mes résultats</h1><span></span></header>
      <main class="wrap">
        ${rows.length ? `<div class="table-wrap"><table class="t hist">
          <tr><th>Date</th><th>Épreuve</th><th>Niveau</th><th>Score</th><th>Temps</th></tr>
          ${rows.map(h => `<tr><td>${new Date(h.d).toLocaleDateString('fr-FR')} ${new Date(h.d).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</td>
            <td>${esc(testDef(h.t).court)}<br><span class="muted small">${esc(h.s)}</span></td>
            <td>${esc(levelDef(h.l).nom)}</td>
            <td><b>${h.sc}/${h.tot}</b><br><span class="muted small">${Math.round(100 * h.sc / h.tot)} %</span></td>
            <td>${fmtTime(h.tps)}${h.chrono ? '' : '<br><span class="muted small">sans chrono</span>'}</td></tr>`).join('')}
        </table></div>` : '<p class="muted">Aucun résultat pour l’instant. Lance un test depuis l’accueil.</p>'}
      </main>`;
    bindGo();
  }

  // ---------- Écran d’introduction d’un test ----------
  function renderIntro(level, testId, si) {
    history.pushState({ v: 'intro' }, '');
    window.scrollTo(0, 0);
    const t = testDef(testId);
    const serie = EAG.data[level][testId][si];
    const n = testId === 'planification' ? '26 mails, 20 cases' : testId === 'jugement' ? `${serie.situations.length} situations` : `18 ${t.unite}`;
    app.innerHTML = `
      <header class="top"><button class="icon-btn" data-go="home" aria-label="Retour">←</button><h1>${t.court}</h1><span></span></header>
      <main class="wrap prose">
        <p class="tag">${levelDef(level).nom} · ${esc(serie.nom)} · ${n}</p>
        <h2>${t.nom}</h2>
        ${CONSEILS[testId]}
        ${serie.intro ? `<p class="note"><b>Situation :</b> ${esc(serie.intro)}</p>` : ''}
        <div class="startbox">
          <p>${settings.chrono ? `⏱️ Temps : <b>${settings.minutes[testId]} min</b> (modifiable dans les réglages)` : '⏱️ Sans chrono : prends ton temps.'}</p>
          <button class="btn primary big" id="go">Commencer</button>
        </div>
      </main>`;
    bindGo();
    app.querySelector('#go').onclick = () => startTest(level, testId, si);
  }

  // ---------- Démarrage d’une session ----------
  function startTest(level, testId, si) {
    const t = testDef(testId);
    const serie = EAG.data[level][testId][si];
    let items;
    if (t.type === 'vf') items = serie.questions;
    else if (t.type === 'abs') {
      if (serie.images) items = serie.reponses.map((a, i) => ({ img: `img/abstrait/${serie.images}q${i + 1}.png`, a }));
      else items = EAG.abstrait.generate(level, serie.seed || Math.floor(Math.random() * 1e9));
    } else if (t.type === 'qcm') {
      items = serie.situations.map(s => Object.assign({}, s, { perm: serie.melanger ? shuffleIdx(s.o.length) : [...s.o.keys()] }));
    } else items = [];
    S = {
      level, testId, si, t, serie, items,
      answers: new Array(items.length).fill(null),
      cur: 0, annexe: 0, onglet: 'mails',
      grid: [...Array(5)].map(() => [null, null, null, null]),
      debut: Date.now(), limite: settings.chrono ? settings.minutes[testId] * 60 : null, fini: false
    };
    window.scrollTo(0, 0);
    renderRun();
    startTimer();
  }

  // ---------- Chronomètre ----------
  function startTimer() {
    stopTimer();
    timerId = setInterval(tick, 500);
    tick();
  }
  function stopTimer() { if (timerId) clearInterval(timerId); timerId = null; }
  function tick() {
    if (!S || S.fini) return stopTimer();
    const el = document.getElementById('timer');
    const ecoule = (Date.now() - S.debut) / 1000;
    if (S.limite != null) {
      const reste = S.limite - ecoule;
      if (el) { el.textContent = '⏱ ' + fmtTime(reste); el.classList.toggle('warn', reste <= Math.min(60, S.limite * 0.2)); }
      if (reste <= 0) { finish(true); }
    } else if (el) el.textContent = '⏱ ' + fmtTime(ecoule);
  }

  // ---------- Écran de test ----------
  function header() {
    return `<header class="top run-top">
      <button class="icon-btn" id="quit" aria-label="Quitter">✕</button>
      <div class="run-title">${S.t.court}<span>${levelDef(S.level).nom} · ${esc(S.serie.nom)}</span></div>
      <div id="timer" class="timer">⏱</div>
    </header>`;
  }
  function bindRunCommon() {
    app.querySelector('#quit').onclick = () => { if (confirm('Quitter le test ? Tes réponses seront perdues.')) { stopTimer(); S = null; go('home'); } };
    const fin = app.querySelector('#finish');
    if (fin) fin.onclick = () => {
      const vides = S.t.type === 'plan' ? 0 : S.answers.filter(a => a == null).length;
      if (confirm(vides ? `Il reste ${vides} question(s) sans réponse. Terminer quand même ?` : 'Terminer et voir ton score ?')) finish(false);
    };
  }

  function renderRun() {
    if (S.t.type === 'vf') renderVF();
    else if (S.t.type === 'abs') renderAbs();
    else if (S.t.type === 'qcm') renderQcm();
    else renderPlan();
    tick();
  }

  function qgrid() {
    return `<div class="qgrid">${S.items.map((_, i) => `<button class="chip ${S.answers[i] != null ? 'done' : ''} ${i === S.cur ? 'cur' : ''}" data-q="${i}">${i + 1}</button>`).join('')}</div>`;
  }
  function bindQgrid(rerender) {
    app.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { S.cur = +b.dataset.q; rerender(); });
    const p = app.querySelector('#prev'), n = app.querySelector('#next');
    if (p) p.onclick = () => { if (S.cur > 0) { S.cur--; rerender(); } };
    if (n) n.onclick = () => { if (S.cur < S.items.length - 1) { S.cur++; rerender(); } };
  }
  function navBtns() {
    return `<div class="navq"><button class="btn ghost" id="prev" ${S.cur === 0 ? 'disabled' : ''}>◀ Précédente</button>
      <button class="btn ghost" id="next" ${S.cur === S.items.length - 1 ? 'disabled' : ''}>Suivante ▶</button></div>`;
  }

  // --- Annexes ---
  function annexeHtml(a) {
    if (a.type === 'text') return `<p class="annexe-text">${esc(a.texte)}</p>`;
    if (a.type === 'pie') return pieSvg(a.data);
    const last = a.rows.length - 1;
    return `<div class="table-wrap"><table class="t annexe">
      <tr>${a.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr>
      ${a.rows.map((r, i) => `<tr class="${a.totalRow && i === last ? 'total' : ''}">${r.map((c, j) => `<td class="${j > 0 && /^[-–\d\s,.%€MkK]+$/.test(c) ? 'num' : ''}">${esc(c)}</td>`).join('')}</tr>`).join('')}
    </table></div>`;
  }
  function pieSvg(data) {
    const colors = ['#2F5597', '#C55A11', '#7F7F7F', '#BF9000', '#538135', '#7030A0'];
    const tot = data.reduce((s, d) => s + d[1], 0);
    let a0 = -Math.PI / 2, out = '';
    const cx = 200, cy = 150, R = 95;
    data.forEach((d, i) => {
      const a1 = a0 + 2 * Math.PI * d[1] / tot;
      const large = a1 - a0 > Math.PI ? 1 : 0;
      const p = (a, r) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
      const [x0, y0] = p(a0, R), [x1, y1] = p(a1, R);
      out += `<path d="M${cx},${cy} L${x0.toFixed(1)},${y0.toFixed(1)} A${R},${R} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} Z" fill="${colors[i % colors.length]}" stroke="#fff" stroke-width="1.5"/>`;
      const am = (a0 + a1) / 2, [lx, ly] = p(am, R + 30);
      const anchor = Math.cos(am) > 0.25 ? 'start' : Math.cos(am) < -0.25 ? 'end' : 'middle';
      out += `<text x="${lx.toFixed(1)}" y="${(ly - 4).toFixed(1)}" text-anchor="${anchor}" font-size="14">${esc(d[0])}</text><text x="${lx.toFixed(1)}" y="${(ly + 13).toFixed(1)}" text-anchor="${anchor}" font-size="14">${d[1]} %</text>`;
      a0 = a1;
    });
    return `<svg class="pie" viewBox="0 0 400 300" role="img" aria-label="Diagramme circulaire des parts">${out}</svg>`;
  }

  // --- Vrai / Faux / Indéterminée ---
  function renderVF() {
    const ser = S.serie;
    app.innerHTML = `${header()}
      <main class="wrap run vf">
        <section class="annexes card">
          ${ser.contexte ? `<p class="muted small">${esc(ser.contexte)}</p>` : ''}
          <div class="tabs">${ser.annexes.map((a, i) => `<button class="tab ${i === S.annexe ? 'on' : ''}" data-ann="${i}">Annexe ${i + 1}</button>`).join('')}</div>
          <div class="annexe-body" id="annexe"></div>
        </section>
        <section class="questions" id="qzone"></section>
        <button class="btn primary big" id="finish">Terminer le test</button>
      </main>`;
    const showAnnexe = () => {
      const a = ser.annexes[S.annexe];
      app.querySelector('#annexe').innerHTML = `<h3>${esc(a.titre)}</h3>${annexeHtml(a)}`;
      app.querySelectorAll('[data-ann]').forEach(b => b.classList.toggle('on', +b.dataset.ann === S.annexe));
    };
    app.querySelectorAll('[data-ann]').forEach(b => b.onclick = () => { S.annexe = +b.dataset.ann; showAnnexe(); });
    showAnnexe();
    const showQ = () => {
      const q = S.items[S.cur];
      app.querySelector('#qzone').innerHTML = `
        ${qgrid()}
        <div class="card qcard">
          <p class="qnum">Affirmation ${S.cur + 1} / ${S.items.length}</p>
          <p class="qtext">${esc(q.q)}</p>
          <div class="choices3">${VF.map(c => `<button class="choice ${S.answers[S.cur] === c.v ? 'sel' : ''}" data-v="${c.v}">${c.l}</button>`).join('')}</div>
          ${navBtns()}
        </div>`;
      app.querySelectorAll('[data-v]').forEach(b => b.onclick = () => {
        S.answers[S.cur] = S.answers[S.cur] === b.dataset.v ? null : b.dataset.v;
        if (S.answers[S.cur] != null && S.cur < S.items.length - 1) S.cur++;
        showQ();
      });
      bindQgrid(showQ);
    };
    showQ();
    bindRunCommon();
  }

  // --- Abstrait ---
  function figRow(item, opts = {}) {
    if (item.img) return `<img class="absimg" src="${item.img}" alt="Ligne de 8 figures numérotées de 1 à 8">`;
    return `<div class="figrow">${item.svg.map((s, i) => `<div class="fig ${opts.mark === i + 1 ? 'mark-ok' : ''} ${opts.bad === i + 1 ? 'mark-bad' : ''}">${EAG.abstrait.tile(s)}<span>${i + 1}</span></div>`).join('')}</div>`;
  }
  function renderAbs() {
    app.innerHTML = `${header()}<main class="wrap run" id="qzone"></main>`;
    const showQ = () => {
      const it = S.items[S.cur];
      app.querySelector('#qzone').innerHTML = `
        ${qgrid()}
        <div class="card qcard">
          <p class="qnum">Question ${S.cur + 1} / ${S.items.length} — quelle figure est l’intrus ?</p>
          ${figRow(it)}
          <div class="choices8">${[1, 2, 3, 4, 5, 6, 7, 8].map(n => `<button class="choice ${S.answers[S.cur] === n ? 'sel' : ''}" data-n="${n}">${n}</button>`).join('')}</div>
          ${navBtns()}
        </div>
        <button class="btn primary big" id="finish">Terminer le test</button>`;
      app.querySelectorAll('[data-n]').forEach(b => b.onclick = () => {
        const n = +b.dataset.n;
        S.answers[S.cur] = S.answers[S.cur] === n ? null : n;
        if (S.answers[S.cur] != null && S.cur < S.items.length - 1) S.cur++;
        showQ();
      });
      bindQgrid(showQ);
      bindRunCommon();
    };
    showQ();
  }

  // --- Conseiller et client ---
  function renderQcm() {
    app.innerHTML = `${header()}<main class="wrap run" id="qzone"></main>`;
    const showQ = () => {
      const it = S.items[S.cur];
      app.querySelector('#qzone').innerHTML = `
        ${qgrid()}
        <div class="card qcard">
          <p class="qnum">Situation ${S.cur + 1} / ${S.items.length}</p>
          <p class="qtext">${esc(it.s)}</p>
          <div class="choicesL">${it.perm.map((oi, pos) => `<button class="choice long ${S.answers[S.cur] === oi ? 'sel' : ''}" data-o="${oi}"><b>${LETTRES[pos]}.</b> ${esc(it.o[oi])}</button>`).join('')}</div>
          ${navBtns()}
        </div>
        <button class="btn primary big" id="finish">Terminer le test</button>`;
      app.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
        const o = +b.dataset.o;
        S.answers[S.cur] = S.answers[S.cur] === o ? null : o;
        showQ();
      });
      bindQgrid(showQ);
      bindRunCommon();
    };
    showQ();
  }

  // --- Planification ---
  function mailLabel(sc, n) {
    const t = sc.taches.find(x => x.id === n);
    if (t) return t.l;
    const m = sc.mails.find(x => x.n === n);
    const txt = m.t.replace(/\s*\(.*?\)\s*/g, ' ');
    return txt.length > 42 ? txt.slice(0, 40).trim() + '…' : txt;
  }
  function renderPlan() {
    const sc = S.serie;
    app.innerHTML = `${header()}
      <main class="wrap run plan">
        <div class="tabs big-tabs">
          <button class="tab ${S.onglet === 'mails' ? 'on' : ''}" data-tab="mails">✉️ Mails (26)</button>
          <button class="tab ${S.onglet === 'agenda' ? 'on' : ''}" data-tab="agenda">📅 Agenda <span id="cnt"></span></button>
        </div>
        <div id="pzone"></div>
        <button class="btn primary big" id="finish">Terminer et corriger</button>
      </main>`;
    const placed = () => S.grid.flat().filter(x => x != null).length;
    const showTab = () => {
      app.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('on', b.dataset.tab === S.onglet));
      app.querySelector('#cnt').textContent = `(${placed()}/20)`;
      const z = app.querySelector('#pzone');
      if (S.onglet === 'mails') {
        z.innerHTML = `<p class="note small">${esc(sc.intro)}</p>
          <ol class="mails">${sc.mails.map(m => `<li><span class="mn">${m.n}</span><div><b>${esc(m.de)}</b><p>${esc(m.t)}</p></div></li>`).join('')}</ol>`;
      } else {
        const used = {};
        S.grid.flat().forEach(x => { if (x != null) used[x] = (used[x] || 0) + 1; });
        const opts = cur => `<option value="">— libre —</option>` + sc.mails.map(m =>
          `<option value="${m.n}" ${cur === m.n ? 'selected' : ''}>${used[m.n] && cur !== m.n ? '✓ ' : ''}Mail ${m.n} – ${esc(mailLabel(sc, m.n))}</option>`).join('');
        z.innerHTML = `<p class="muted small">Pour chaque créneau, choisis le mail (la tâche) que tu y places. Une tâche = une case. ✓ = déjà placé.</p>
          <div class="days">${JOURS.map((j, d) => `<section class="card day"><h3>${j}</h3>
            ${HEURES.map((h, hh) => `<label class="slot"><span>${h}</span><select data-d="${d}" data-h="${hh}">${opts(S.grid[d][hh])}</select></label>`).join('')}
            <div class="slot blocked"><span>Après-midi</span><em>Bloqué</em></div></section>`).join('')}</div>`;
        z.querySelectorAll('select').forEach(sel => sel.onchange = () => {
          S.grid[+sel.dataset.d][+sel.dataset.h] = sel.value ? +sel.value : null;
          showTab();
        });
      }
    };
    app.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { S.onglet = b.dataset.tab; showTab(); });
    showTab();
    bindRunCommon();
  }

  // ---------- Correction de la planification ----------
  const lim = (d, h) => d * 4 + (h - 8);
  const fmtBefore = b => `avant ${JOURS[b[0]].toLowerCase()} ${String(b[1]).padStart(2, '0')}h00`;
  function evalPlanning(sc, grid) {
    const pos = {};
    grid.forEach((day, d) => day.forEach((id, h) => { if (id != null) (pos[id] = pos[id] || []).push(d * 4 + h); }));
    const lab = id => mailLabel(sc, id);
    const res = [];
    let total = 0, score = 0;
    sc.taches.forEach(t => {
      const st = t.statut || 'req';
      const p = pos[t.id] || [];
      if (st === 'req') {
        total++;
        const why = [];
        if (!p.length) why.push('non placée dans l’agenda');
        else if (p.length > 1) why.push(`placée ${p.length} fois (une tâche = une case)`);
        else {
          const s = p[0], d = Math.floor(s / 4);
          if (t.fixed && s !== lim(t.fixed[0], t.fixed[1])) why.push(`heure fixe : ${JOURS[t.fixed[0]].toLowerCase()} ${String(t.fixed[1]).padStart(2, '0')}h00` + (t.note ? ` (${t.note})` : ''));
          if (t.days && !t.days.includes(d)) why.push(`jour possible : ${t.days.map(x => JOURS[x].toLowerCase()).join(' ou ')}`);
          if (t.notDays && t.notDays.includes(d)) why.push(t.noteJour || 'jour impossible');
          if (t.before && !(s < lim(t.before[0], t.before[1]))) why.push(`doit être terminée ${fmtBefore(t.before)}`);
          (t.after || []).forEach(a => {
            const pa = pos[a];
            if (!pa) why.push(`doit venir après « ${lab(a)} » (mail ${a}), qui n’est pas placée`);
            else if (!(Math.min(...pa) < s)) why.push(`doit venir après « ${lab(a)} » (mail ${a})`);
          });
        }
        if (!why.length) score++;
        res.push({ t, ok: !why.length, why, slots: p });
      } else if (p.length) {
        res.push({ t, ok: false, extra: true, slots: p, why: [st === 'retiree' ? `tâche à ne pas planifier : ${t.note}` : 'tâche facultative (« si tu as un moment / le temps ») : elle prend la case d’une tâche nécessaire à l’événement'] });
      }
    });
    Object.keys(pos).forEach(id => {
      id = +id;
      if (!sc.taches.find(t => t.id === id)) res.push({ t: { id, l: lab(id) }, ok: false, extra: true, slots: pos[id], why: ['ce mail ne demande aucune action à planifier'] });
    });
    return { score, total, res };
  }

  // ---------- Fin du test et score ----------
  function finish(tempsEcoule) {
    if (!S || S.fini) return;
    S.fini = true;
    stopTimer();
    const tps = Math.min((Date.now() - S.debut) / 1000, S.limite || Infinity);
    let score = 0, total = 0, plan = null;
    if (S.t.type === 'plan') { plan = evalPlanning(S.serie, S.grid); score = plan.score; total = plan.total; }
    else {
      total = S.items.length;
      S.items.forEach((it, i) => { if (S.answers[i] != null && S.answers[i] === it.a) score++; });
    }
    S.res = { score, total, tps, tempsEcoule, plan };
    historique.push({ d: new Date().toISOString(), l: S.level, t: S.testId, s: S.serie.nom, sc: score, tot: total, tps: Math.round(tps), chrono: S.limite != null });
    if (historique.length > 200) historique = historique.slice(-200);
    save('eag-historique', historique);
    renderResult(false);
  }

  function renderResult(toutes) {
    const { score, total, tps, tempsEcoule, plan } = S.res;
    const pct = Math.round(100 * score / total);
    const nb = S.t.type === 'plan' ? null : S.answers.filter(a => a != null).length;
    window.scrollTo(0, 0);
    app.innerHTML = `
      <header class="top"><button class="icon-btn" id="home" aria-label="Accueil">⌂</button><h1>Résultat</h1><span></span></header>
      <main class="wrap">
        ${tempsEcoule ? '<p class="note warn-note">⏱️ Temps écoulé ! Le test s’est arrêté automatiquement.</p>' : ''}
        <section class="card score">
          <p class="muted">${S.t.nom} · ${levelDef(S.level).nom} · ${esc(S.serie.nom)}</p>
          <div class="ring" style="--p:${pct}"><span>${score}<small>/${total}</small></span></div>
          <p class="big-pct">${pct} %</p>
          <p class="muted small">Temps : ${fmtTime(tps)}${S.limite ? ` sur ${fmtTime(S.limite)}` : ' (sans chrono)'}${nb != null ? ` · ${nb}/${total} réponses données` : ''}</p>
          <p class="small">${commentaire(pct)}</p>
        </section>
        <div class="links">
          <button class="btn primary" id="again">Refaire ce test</button>
          <button class="btn ghost" id="home2">Accueil</button>
        </div>
        <section id="review"></section>
      </main>`;
    app.querySelector('#home').onclick = app.querySelector('#home2').onclick = () => { S = null; go('home'); };
    app.querySelector('#again').onclick = () => { const { level, testId, si } = S; startTest(level, testId, si); };
    renderReview(toutes);
  }
  function commentaire(p) {
    if (p >= 85) return 'Excellent ! Essaie le niveau supérieur ou réduis le temps.';
    if (p >= 70) return 'Très bien. Revois les erreurs ci-dessous pour viser le sans-faute.';
    if (p >= 50) return 'Correct. Relis les explications des réponses fausses et refais la série.';
    return 'Courage : refais d’abord la série sans chrono, puis en temps limité. Une épreuve ratée peut être compensée par une autre.';
  }

  function renderReview(toutes) {
    const z = app.querySelector('#review');
    if (S.t.type === 'plan') return renderPlanReview(z);
    const items = S.items.map((it, i) => ({ it, i, rep: S.answers[i], ok: S.answers[i] != null && S.answers[i] === it.a }));
    const list = toutes ? items : items.filter(x => !x.ok);
    const nErr = items.filter(x => !x.ok).length;
    z.innerHTML = `
      <div class="review-h"><h2>${toutes ? 'Toutes les réponses' : `Réponses fausses ou sans réponse (${nErr})`}</h2>
        <button class="btn ghost small" id="toggle">${toutes ? 'Voir seulement les erreurs' : 'Voir toutes les réponses'}</button></div>
      ${!list.length ? '<p class="note ok-note">Aucune erreur, bravo ! 🎉</p>' : ''}
      ${list.map(x => reviewItem(x)).join('')}`;
    z.querySelector('#toggle').onclick = () => renderReview(!toutes);
  }
  function reviewItem({ it, i, rep, ok }) {
    const etat = ok ? '<span class="badge ok">Juste</span>' : rep == null ? '<span class="badge none">Sans réponse</span>' : '<span class="badge ko">Faux</span>';
    if (S.t.type === 'vf') {
      return `<article class="card rev ${ok ? 'is-ok' : 'is-ko'}"><p class="qnum">Affirmation ${i + 1} ${etat}</p>
        <p class="qtext">${esc(it.q)}</p>
        <p>Ta réponse : <b>${rep ? VFL[rep] : '—'}</b> · Bonne réponse : <b class="good">${VFL[it.a]}</b></p>
        <p class="expl">${esc(it.e)}</p></article>`;
    }
    if (S.t.type === 'abs') {
      return `<article class="card rev ${ok ? 'is-ok' : 'is-ko'}"><p class="qnum">Question ${i + 1} ${etat}</p>
        ${figRow(it, { mark: it.a, bad: ok ? null : rep })}
        <p>Ta réponse : <b>${rep || '—'}</b> · Bonne réponse : <b class="good">${it.a}</b></p>
        ${it.e ? `<p class="expl">${esc(it.e)}</p>` : ''}</article>`;
    }
    // qcm
    const letter = oi => LETTRES[it.perm.indexOf(oi)];
    return `<article class="card rev ${ok ? 'is-ok' : 'is-ko'}"><p class="qnum">Situation ${i + 1} ${etat}</p>
      <p class="qtext">${esc(it.s)}</p>
      ${rep != null && !ok ? `<p class="bad-ans"><b>Ta réponse (${letter(rep)}) :</b> ${esc(it.o[rep])}</p>` : ''}
      <p class="good-ans"><b>Meilleure réponse (${letter(it.a)}) :</b> ${esc(it.o[it.a])}</p>
      <p class="expl">${esc(it.e)}</p></article>`;
  }
  function renderPlanReview(z) {
    const sc = S.serie, { res } = S.res.plan;
    const pos = id => res.find(r => r.t.id === id);
    const slotTxt = s => s.map(x => `${JC[Math.floor(x / 4)]} ${8 + x % 4}h`).join(', ');
    const ko = res.filter(r => !r.ok);
    z.innerHTML = `
      <h2>Ton agenda</h2>
      ${gridTable(S.grid, sc, id => { const r = pos(id); return r && r.ok ? 'c-ok' : 'c-ko'; })}
      <h2>Ce qui ne va pas (${ko.length})</h2>
      ${!ko.length ? '<p class="note ok-note">Planning parfait, bravo ! 🎉</p>' : ko.map(r => `<article class="card rev is-ko">
        <p class="qnum">Mail ${r.t.id} – ${esc(r.t.l)} ${r.extra ? '<span class="badge none">En trop</span>' : '<span class="badge ko">À corriger</span>'}</p>
        ${r.slots && r.slots.length ? `<p class="small muted">Placée : ${slotTxt(r.slots)}</p>` : ''}
        <ul>${r.why.map(w => `<li>${esc(w)}</li>`).join('')}</ul></article>`).join('')}
      <h2>Corrigé : contraintes finales</h2>
      <div class="table-wrap"><table class="t">
        <tr><th>Tâche</th><th>Contrainte finale</th></tr>
        ${sc.taches.map(t => `<tr><td>${esc(t.l)} (mail ${t.id})</td><td>${esc(contrainte(sc, t))}</td></tr>`).join('')}
      </table></div>
      <h2>Une solution valide (plusieurs existent)</h2>
      ${gridTable(sc.solution, sc)}
      <p class="note"><b>À retenir :</b> ${esc(sc.aRetenir)}</p>`;
  }
  function contrainte(sc, t) {
    if (t.statut === 'retiree' || t.statut === 'opt') return t.note;
    const p = [];
    if (t.fixed) p.push(`${JOURS[t.fixed[0]].toLowerCase()} ${t.fixed[1]}h00 – ${t.fixed[1] + 1}h00 (fixe)` + (t.note ? ` – ${t.note}` : ''));
    if (t.days) p.push(t.days.length === 1 ? `${JOURS[t.days[0]].toLowerCase()} uniquement` : t.days.map(d => JOURS[d].toLowerCase()).join(' ou '));
    if (t.notDays) p.push(`pas le ${t.notDays.map(d => JOURS[d].toLowerCase()).join(', ')}` + (t.noteJour ? ` (${t.noteJour})` : ''));
    if (t.after) p.push(`après ${t.after.map(a => `« ${mailLabel(sc, a)} »`).join(' et ')}`);
    if (t.before && !(t.days && t.days.length === 1 && t.before[0] === t.days[0] && t.before[1] === 12)) p.push(fmtBefore(t.before));
    return p.length ? p.join(', ') : 'dans la semaine';
  }
  function gridTable(grid, sc, cls) {
    return `<div class="table-wrap"><table class="t agenda">
      <tr><th>Heure</th>${JC.map(j => `<th>${j}</th>`).join('')}</tr>
      ${HEURES.map((h, hh) => `<tr><td class="h">${h.replace(' – ', '–')}</td>${grid.map(day => {
        const id = day[hh];
        return `<td class="${id != null && cls ? cls(id) : ''}">${id != null ? `<b>${id}</b> ${esc(mailLabel(sc, id))}` : '<span class="muted">—</span>'}</td>`;
      }).join('')}</tr>`).join('')}
      <tr class="blocked"><td class="h">Après-midi</td>${JC.map(() => '<td>Bloqué</td>').join('')}</tr>
    </table></div>`;
  }

  // ---------- Lancement ----------
  EAG._evalPlanning = evalPlanning; // utilisé pour les vérifications automatiques
  history.replaceState({ v: 'home' }, '');
  renderHome();

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
})();
