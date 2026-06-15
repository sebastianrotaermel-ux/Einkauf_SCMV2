/* ===========================================================
   Lernhelfer · Einkauf & Supply Chain Management
   Reine Frontend-App. Speichert Fortschritt in localStorage.
   Fragetypen: "mc" (Multiple Choice) und "open" (freie Erklärung
   mit Keyword-Auswertung: bestanden / nicht bestanden).
   Modi: Übung (Sofort-Feedback) + Prüfung (Auswertung am Ende).
   =========================================================== */

const LS_PROGRESS  = "lh_scm_progress_v1";
const LS_DELETED   = "lh_scm_deleted_v1";
const LS_BOOKMARKS = "lh_scm_bookmarks_v1";

const TOPIC_LABELS = {
  grundlagen: "Grundlagen",
  einkauf:    "Einkauf",
  scm:        "Supply Chain Management",
};
const LETTERS = ["A","B","C","D","E","F"];

/* ---------- State ---------- */
let progress  = loadJSON(LS_PROGRESS, {});
let deleted   = new Set(loadJSON(LS_DELETED, []));
let bookmarks = new Set(loadJSON(LS_BOOKMARKS, []));

let mode = "practice";              // "practice" | "exam"

// Übungsmodus
let queue = [];
let qIndex = 0;
let answeredCurrent = false;

// Prüfungsmodus
let exam = null;  // {ids, idx, answers:{id: index|text|null}, finished}

function loadJSON(key, fallback){
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch(e){ return fallback; }
}
function save(){
  localStorage.setItem(LS_PROGRESS, JSON.stringify(progress));
  localStorage.setItem(LS_DELETED, JSON.stringify([...deleted]));
  localStorage.setItem(LS_BOOKMARKS, JSON.stringify([...bookmarks]));
}
function activeQuestions(){ return QUESTIONS.filter(q => !deleted.has(q.id)); }
function getQ(id){ return QUESTIONS.find(x => x.id === id); }
function qType(q){ return q.type === "open" ? "open" : "mc"; }

function recordAnswer(id, correct){
  const p = progress[id] || {attempts:0, correct:0, last:false};
  p.attempts++; if(correct) p.correct++;
  p.last = correct;
  progress[id] = p;
}

/* ---------- Auswertung offener Antworten (Keyword-Toleranz) ---------- */
function normalizeText(s){
  return (s || "").toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
}
function evalOpen(q, text){
  const norm = normalizeText(text);
  const hits = [], miss = [];
  (q.keywords || []).forEach(group => {
    const arr = Array.isArray(group) ? group : [group];
    const ok = arr.some(k => norm.includes(normalizeText(k)));
    (ok ? hits : miss).push(arr[0]);
  });
  const need = q.need || Math.ceil((q.keywords || []).length * 0.6);
  const passed = hits.length >= need;
  return { passed, hits, miss, need };
}

/* ---------- View-Navigation ---------- */
document.querySelectorAll(".tab").forEach(t => {
  t.addEventListener("click", () => switchView(t.dataset.view));
});
function switchView(name){
  document.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t.dataset.view === name));
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById("view-" + name).classList.add("active");
  if(name === "stats")   renderStats();
  if(name === "manage")  renderManage();
  if(name === "summary") renderSummary();
}

/* ===========================================================
   FILTER
   =========================================================== */
const elTopic  = document.getElementById("filter-topic");
const elSub    = document.getElementById("filter-sub");
const elStatus = document.getElementById("filter-status");

function buildTopicFilter(){
  elTopic.innerHTML = `<option value="all">Alle Themen</option>` +
    Object.keys(TOPIC_LABELS).map(t => `<option value="${t}">${TOPIC_LABELS[t]}</option>`).join("");
}
function buildSubFilter(){
  const topic = elTopic.value;
  const subs = [...new Set(activeQuestions()
      .filter(q => topic === "all" || q.topic === topic)
      .map(q => q.sub))];
  elSub.innerHTML = `<option value="all">Alle Unterthemen</option>` +
    subs.map(s => `<option value="${s}">${s}</option>`).join("");
}

function filteredPool(applyStatus){
  const topic = elTopic.value, sub = elSub.value;
  let pool = activeQuestions().filter(q =>
    (topic === "all" || q.topic === topic) &&
    (sub === "all" || q.sub === sub));
  if(applyStatus){
    const st = elStatus.value;
    if(st === "unseen")     pool = pool.filter(q => !progress[q.id]);
    if(st === "wrong")      pool = pool.filter(q => progress[q.id] && progress[q.id].last === false);
    if(st === "bookmarked") pool = pool.filter(q => bookmarks.has(q.id));
    if(st === "open")       pool = pool.filter(q => qType(q) === "open");
    if(st === "mc")         pool = pool.filter(q => qType(q) === "mc");
  }
  return pool;
}

function shuffle(arr){
  for(let i = arr.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/* ===========================================================
   MODUS-UMSCHALTUNG
   =========================================================== */
document.querySelectorAll(".mode-btn").forEach(b => {
  b.addEventListener("click", () => {
    mode = b.dataset.mode;
    document.querySelectorAll(".mode-btn").forEach(x => x.classList.toggle("active", x === b));
    document.querySelectorAll(".practice-only").forEach(x => x.style.display = (mode === "practice") ? "" : "none");
    document.getElementById("exam-config").style.display = (mode === "exam") ? "" : "none";
    exam = null;
    if(mode === "practice") buildQueue();
    else { document.getElementById("quiz-progress").innerHTML = ""; document.getElementById("quiz-card").innerHTML =
      `<div class="empty">Wähle Anzahl und Filter und starte die Prüfung.</div>`; }
  });
});

/* ===========================================================
   ÜBUNGSMODUS
   =========================================================== */
function buildQueue(){
  queue = shuffle(filteredPool(true).map(q => q.id));
  qIndex = 0;
  renderQuestion();
}

function bookmarkButton(id){
  const on = bookmarks.has(id);
  return `<button class="bm ${on ? "on" : ""}" id="bm-btn" title="Lesezeichen">${on ? "★" : "☆"}</button>`;
}
function figureBlock(q){ return q.fig ? `<div class="figure">${q.fig}</div>` : ""; }
function typeChip(q){ return qType(q) === "open" ? `<span class="chip open">offen</span>` : `<span class="chip mc">MC</span>`; }

function renderQuestion(){
  const card = document.getElementById("quiz-card");
  const prog = document.getElementById("quiz-progress");
  answeredCurrent = false;

  if(queue.length === 0){
    prog.innerHTML = "";
    card.innerHTML = `<div class="empty">Keine Fragen für diese Auswahl.<br/>
      Passe die Filter an oder stelle gelöschte Fragen unter „Fragen verwalten" wieder her.</div>`;
    return;
  }
  if(qIndex >= queue.length){
    prog.innerHTML = "";
    card.innerHTML = `<div class="empty">
      <h2>Durchlauf geschafft! 🎉</h2>
      <p>Du hast alle ${queue.length} Fragen dieser Auswahl bearbeitet.</p>
      <button class="primary" onclick="buildQueue()">Nochmal mischen</button></div>`;
    return;
  }

  const q = getQ(queue[qIndex]);
  const p = progress[q.id];
  const pctDone = Math.round((qIndex) / queue.length * 100);
  prog.innerHTML = `<span>Frage ${qIndex + 1} / ${queue.length}</span>
    <div class="bar"><span style="width:${pctDone}%"></span></div>`;
  const histLabel = p ? `${p.correct}/${p.attempts} richtig` : "neu";

  const head = `
    <div class="q-meta">
      <span class="chip topic">${TOPIC_LABELS[q.topic]}</span>
      <span class="chip">${q.sub}</span>
      ${typeChip(q)}
      <span class="chip">${histLabel}</span>
      ${bookmarkButton(q.id)}
    </div>
    <div class="q-text">${q.q}</div>
    ${figureBlock(q)}`;

  if(qType(q) === "open"){
    card.innerHTML = head + `
      <textarea id="open-input" class="open-input" placeholder="Antwort in 1–3 kurzen Sätzen…"></textarea>
      <div class="explain" id="explain"></div>
      <div class="card-actions">
        <button class="link-btn" id="del-current">Diese Frage löschen</button>
        <div class="right">
          <button class="ghost" id="skip-btn">Überspringen ⏭</button>
          <button class="primary" id="check-btn">Antwort prüfen</button>
          <button class="primary" id="next-btn" style="display:none">Weiter</button>
        </div>
      </div>`;
    document.getElementById("check-btn").addEventListener("click", () => checkOpen(q));
  } else {
    card.innerHTML = head + `
      <div class="options" id="options"></div>
      <div class="explain" id="explain">
        <h4>Erläuterung</h4><div class="explain-body">${q.explain}</div>
        ${q.explainFig ? `<div class="figure">${q.explainFig}</div>` : ""}
      </div>
      <div class="card-actions">
        <button class="link-btn" id="del-current">Diese Frage löschen</button>
        <div class="right">
          <button class="ghost" id="skip-btn">Überspringen ⏭</button>
          <button class="primary" id="next-btn" disabled>Weiter</button>
        </div>
      </div>`;
    const opts = document.getElementById("options");
    q.options.forEach((opt, i) => {
      const b = document.createElement("button");
      b.className = "opt";
      b.innerHTML = `<span class="mark">${LETTERS[i]}</span><span>${opt}</span>`;
      b.addEventListener("click", () => selectOption(q, i));
      opts.appendChild(b);
    });
  }

  document.getElementById("next-btn").addEventListener("click", nextQuestion);
  document.getElementById("skip-btn").addEventListener("click", skipQuestion);
  document.getElementById("bm-btn").addEventListener("click", () => toggleBookmark(q.id));
  document.getElementById("del-current").addEventListener("click", () => {
    if(confirm("Diese Frage wirklich löschen? (Wiederherstellbar unter „Fragen verwalten“.)")){
      deleteQuestion(q.id);
      queue.splice(qIndex, 1);
      renderQuestion();
    }
  });
}

function selectOption(q, choice){
  if(answeredCurrent) return;
  answeredCurrent = true;
  document.querySelectorAll("#options .opt").forEach((b, i) => {
    b.disabled = true;
    if(i === q.answer) b.classList.add("correct");
    if(i === choice && choice !== q.answer) b.classList.add("wrong");
  });
  document.getElementById("explain").classList.add("show");
  document.getElementById("next-btn").disabled = false;
  recordAnswer(q.id, choice === q.answer);
  save();
}

function openResultHtml(q, res, userText){
  const hitChips  = res.hits.map(h => `<span class="kw hit">✓ ${h}</span>`).join(" ");
  const missChips = res.miss.map(m => `<span class="kw miss">✗ ${m}</span>`).join(" ");
  return `
    <h4>${res.passed ? "✅ Bestanden" : "❌ Nicht bestanden"} <span class="kw-score">(${res.hits.length}/${q.keywords.length} Schlüsselbegriffe, nötig: ${res.need})</span></h4>
    ${res.hits.length ? `<div class="kw-row">Erkannt: ${hitChips}</div>` : ""}
    ${res.miss.length ? `<div class="kw-row">Fehlt: ${missChips}</div>` : ""}
    <div class="explain-body"><strong>Musterantwort:</strong> ${q.sample}</div>
    ${q.explain ? `<div class="explain-body">${q.explain}</div>` : ""}
    ${q.explainFig ? `<div class="figure">${q.explainFig}</div>` : ""}`;
}

function checkOpen(q){
  if(answeredCurrent) return;
  answeredCurrent = true;
  const ta = document.getElementById("open-input");
  const res = evalOpen(q, ta.value);
  ta.disabled = true;
  const ex = document.getElementById("explain");
  ex.classList.add("show");
  ex.classList.toggle("ok", res.passed);
  ex.classList.toggle("bad", !res.passed);
  ex.innerHTML = openResultHtml(q, res, ta.value);
  document.getElementById("check-btn").style.display = "none";
  document.getElementById("next-btn").style.display = "";
  recordAnswer(q.id, res.passed);
  save();
}

function nextQuestion(){ qIndex++; renderQuestion(); }

function skipQuestion(){
  if(queue.length > 1){ const id = queue.splice(qIndex, 1)[0]; queue.push(id); }
  else { qIndex++; }
  renderQuestion();
}

function toggleBookmark(id){
  if(bookmarks.has(id)) bookmarks.delete(id); else bookmarks.add(id);
  save();
  const btn = document.getElementById("bm-btn");
  if(btn){ const on = bookmarks.has(id); btn.classList.toggle("on", on); btn.textContent = on ? "★" : "☆"; }
}
function deleteQuestion(id){ deleted.add(id); save(); buildSubFilter(); }

elTopic.addEventListener("change", () => { buildSubFilter(); if(mode==="practice") buildQueue(); });
elSub.addEventListener("change", () => { if(mode==="practice") buildQueue(); });
elStatus.addEventListener("change", buildQueue);
document.getElementById("btn-restart").addEventListener("click", buildQueue);

/* ===========================================================
   PRÜFUNGSMODUS
   =========================================================== */
document.getElementById("btn-start-exam").addEventListener("click", startExam);

function startExam(){
  let ids = shuffle(filteredPool(false).map(q => q.id));
  const n = parseInt(document.getElementById("exam-count").value, 10);
  if(n > 0) ids = ids.slice(0, n);
  if(ids.length === 0){
    document.getElementById("quiz-card").innerHTML = `<div class="empty">Keine Fragen für diese Auswahl.</div>`;
    return;
  }
  exam = { ids, idx:0, answers:{}, finished:false };
  ids.forEach(id => exam.answers[id] = null);
  document.getElementById("exam-config").style.display = "none";
  renderExamQuestion();
}

function renderExamQuestion(){
  const card = document.getElementById("quiz-card");
  const prog = document.getElementById("quiz-progress");
  const q = getQ(exam.ids[exam.idx]);
  const given = exam.answers[q.id];
  const pct = Math.round(exam.idx / exam.ids.length * 100);
  const answeredCount = Object.values(exam.answers).filter(v => v !== null && v !== "").length;

  prog.innerHTML = `<span>Prüfung · Frage ${exam.idx + 1} / ${exam.ids.length} · ${answeredCount} beantwortet</span>
    <div class="bar"><span style="width:${pct}%"></span></div>`;

  const head = `
    <div class="q-meta">
      <span class="chip topic">${TOPIC_LABELS[q.topic]}</span>
      <span class="chip">${q.sub}</span>
      ${typeChip(q)}
    </div>
    <div class="q-text">${q.q}</div>
    ${figureBlock(q)}`;

  const nav = `
    <div class="card-actions">
      <div class="left"><button class="ghost" id="exam-prev" ${exam.idx === 0 ? "disabled" : ""}>◀ Zurück</button></div>
      <div class="right">
        <button class="ghost" id="exam-skip">Überspringen ⏭</button>
        ${exam.idx === exam.ids.length - 1
          ? `<button class="primary" id="exam-finish">Auswerten ✓</button>`
          : `<button class="primary" id="exam-next">Weiter</button>`}
      </div>
    </div>`;

  if(qType(q) === "open"){
    card.innerHTML = head +
      `<textarea id="open-input" class="open-input" placeholder="Antwort in 1–3 kurzen Sätzen…">${given ? given : ""}</textarea>` + nav;
    document.getElementById("open-input").addEventListener("input", e => { exam.answers[q.id] = e.target.value; });
  } else {
    card.innerHTML = head + `<div class="options" id="options"></div>` + nav;
    const opts = document.getElementById("options");
    q.options.forEach((opt, i) => {
      const b = document.createElement("button");
      b.className = "opt" + (given === i ? " selected" : "");
      b.innerHTML = `<span class="mark">${LETTERS[i]}</span><span>${opt}</span>`;
      b.addEventListener("click", () => { exam.answers[q.id] = i; renderExamQuestion(); });
      opts.appendChild(b);
    });
  }

  document.getElementById("exam-prev").addEventListener("click", () => { if(exam.idx>0){exam.idx--; renderExamQuestion();} });
  document.getElementById("exam-skip").addEventListener("click", examNext);
  const nx = document.getElementById("exam-next"); if(nx) nx.addEventListener("click", examNext);
  const fn = document.getElementById("exam-finish"); if(fn) fn.addEventListener("click", finishExam);
}

function examNext(){ if(exam.idx < exam.ids.length - 1){ exam.idx++; renderExamQuestion(); } }

function finishExam(){
  const unanswered = exam.ids.filter(id => { const v = exam.answers[id]; return v === null || v === ""; });
  if(unanswered.length && !confirm(`${unanswered.length} Frage(n) sind noch unbeantwortet und werden als falsch gewertet. Trotzdem auswerten?`)) return;

  let correct = 0;
  const wrong = [];
  exam.ids.forEach(id => {
    const q = getQ(id);
    let ok;
    if(qType(q) === "open") ok = evalOpen(q, exam.answers[id] || "").passed;
    else ok = exam.answers[id] === q.answer;
    if(ok) correct++; else wrong.push(id);
    recordAnswer(id, ok);
  });
  save();
  exam.finished = true;
  renderExamResult(correct, wrong);
}

function renderExamResult(correct, wrong){
  const total = exam.ids.length;
  const pct = Math.round(correct / total * 100);
  const grade = pct >= 90 ? "Sehr gut 🏆" : pct >= 75 ? "Gut 👍" : pct >= 60 ? "Bestanden ✅" : "Weiter üben 💪";
  document.getElementById("quiz-progress").innerHTML = "";

  const wrongHtml = wrong.map(id => {
    const q = getQ(id);
    const given = exam.answers[id];
    let body;
    if(qType(q) === "open"){
      const res = evalOpen(q, given || "");
      const givenTxt = given ? given : "<em>nicht beantwortet</em>";
      body = `<div class="res-line bad">Deine Antwort: ${givenTxt}</div>
        <div class="res-line">Schlüsselbegriffe: ${res.hits.length}/${q.keywords.length} (nötig: ${res.need})</div>
        <div class="explain-body small"><strong>Musterantwort:</strong> ${q.sample}</div>
        ${q.explainFig ? `<div class="figure">${q.explainFig}</div>` : ""}`;
    } else {
      const givenTxt = (given === null || given === undefined) ? "<em>nicht beantwortet</em>" : `${LETTERS[given]}) ${q.options[given]}`;
      body = `<div class="res-line bad">Deine Antwort: ${givenTxt}</div>
        <div class="res-line good">Richtig: ${LETTERS[q.answer]}) ${q.options[q.answer]}</div>
        <div class="explain-body small">${q.explain}</div>
        ${q.explainFig ? `<div class="figure">${q.explainFig}</div>` : ""}`;
    }
    return `<div class="result-item">
      <div class="meta">${TOPIC_LABELS[q.topic]} · ${q.sub} · ${qType(q)==="open"?"offen":"MC"}</div>
      <div class="qtxt">${q.q}</div>
      ${figureBlock(q)}
      ${body}
    </div>`;
  }).join("");

  document.getElementById("quiz-card").innerHTML = `
    <div class="result-head">
      <div class="score-ring" style="--p:${pct}"><span>${pct}%</span></div>
      <div>
        <h2>${grade}</h2>
        <p>${correct} von ${total} Fragen bestanden.</p>
        <button class="primary" id="exam-again">Neue Prüfung</button>
      </div>
    </div>
    ${wrong.length ? `<h3 class="res-h3">Nicht bestandene Fragen (${wrong.length})</h3>${wrongHtml}`
      : `<div class="empty">Perfekt – alles richtig! 🎉</div>`}`;

  document.getElementById("exam-again").addEventListener("click", () => {
    exam = null;
    document.getElementById("exam-config").style.display = "";
    document.getElementById("quiz-card").innerHTML = `<div class="empty">Wähle Anzahl und Filter und starte die Prüfung.</div>`;
  });
}

/* ===========================================================
   TASTATURSTEUERUNG
   =========================================================== */
document.addEventListener("keydown", (e) => {
  if(!document.getElementById("view-quiz").classList.contains("active")) return;
  if(["INPUT","SELECT","TEXTAREA"].includes(document.activeElement.tagName)) return;  // beim Tippen keine Shortcuts
  const key = e.key.toLowerCase();

  if(mode === "practice"){
    const q = getQ(queue[qIndex]);
    if(q && qType(q) === "mc"){
      const opts = document.querySelectorAll("#options .opt");
      if(["1","2","3","4","5","6"].includes(key)){ const i=+key-1; if(opts[i] && !answeredCurrent) opts[i].click(); }
    }
    if((key === "enter" || key === "arrowright") && answeredCurrent){ nextQuestion(); }
    if(key === "s"){ const s=document.getElementById("skip-btn"); if(s) skipQuestion(); }
    if(key === "b"){ const bm=document.getElementById("bm-btn"); if(bm) bm.click(); }
  } else if(exam && !exam.finished){
    const q = getQ(exam.ids[exam.idx]);
    if(q && qType(q) === "mc" && ["1","2","3","4","5","6"].includes(key)){ const i=+key-1; if(q.options[i]){ exam.answers[q.id]=i; renderExamQuestion(); } }
    if(key === "enter" || key === "arrowright"){ examNext(); }
    if(key === "arrowleft"){ if(exam.idx>0){exam.idx--; renderExamQuestion();} }
    if(key === "s"){ examNext(); }
  }
});

/* ===========================================================
   STATISTIK (inkl. Unterthemen)
   =========================================================== */
function renderStats(){
  const el = document.getElementById("stats-content");
  const qs = activeQuestions();
  let totalAttempts = 0, totalCorrect = 0, answeredQ = 0;
  qs.forEach(q => { const p=progress[q.id]; if(p){ answeredQ++; totalAttempts+=p.attempts; totalCorrect+=p.correct; } });
  const acc = totalAttempts ? Math.round(totalCorrect/totalAttempts*100) : 0;
  const coverage = qs.length ? Math.round(answeredQ/qs.length*100) : 0;
  const nOpen = qs.filter(q => qType(q)==="open").length;

  const perTopic = {};
  Object.keys(TOPIC_LABELS).forEach(t => perTopic[t] = {att:0,cor:0,ans:0,total:0,subs:{}});
  qs.forEach(q => {
    const T = perTopic[q.topic]; T.total++;
    T.subs[q.sub] = T.subs[q.sub] || {att:0,cor:0,ans:0,total:0};
    T.subs[q.sub].total++;
    const p = progress[q.id];
    if(p){ T.ans++; T.att+=p.attempts; T.cor+=p.correct;
      T.subs[q.sub].ans++; T.subs[q.sub].att+=p.attempts; T.subs[q.sub].cor+=p.correct; }
  });

  el.innerHTML = `
    <div class="stat-cards">
      <div class="stat-card"><div class="num">${qs.length}</div><div class="lbl">Fragen (${nOpen} offen)</div></div>
      <div class="stat-card"><div class="num">${coverage}%</div><div class="lbl">Abgedeckt (${answeredQ}/${qs.length})</div></div>
      <div class="stat-card"><div class="num">${acc}%</div><div class="lbl">Trefferquote</div></div>
      <div class="stat-card"><div class="num">${bookmarks.size}</div><div class="lbl">Lesezeichen ★</div></div>
    </div>
    ${Object.keys(TOPIC_LABELS).map(t => {
      const d = perTopic[t];
      const a = d.att ? Math.round(d.cor/d.att*100) : 0;
      const cov = d.total ? Math.round(d.ans/d.total*100) : 0;
      const subRows = Object.keys(d.subs).map(s => {
        const sd = d.subs[s];
        const sa = sd.att ? Math.round(sd.cor/sd.att*100) : 0;
        const scov = sd.total ? Math.round(sd.ans/sd.total*100) : 0;
        return `<div class="topic-row sub">
          <div class="name">${s}</div>
          <div class="bar"><span style="width:${sa}%"></span></div>
          <div class="pct">${sa}% rtg</div><div class="pct">${scov}% ber.</div></div>`;
      }).join("");
      return `<div class="topic-stats">
        <div class="topic-row head"><div class="name"><strong>${TOPIC_LABELS[t]}</strong></div>
          <div class="bar"><span style="width:${a}%"></span></div>
          <div class="pct"><strong>${a}% rtg</strong></div><div class="pct">${cov}% ber.</div></div>
        ${subRows}</div>`;
    }).join("")}`;
}

document.getElementById("btn-reset-progress").addEventListener("click", () => {
  if(confirm("Gesamten Lernfortschritt zurücksetzen? Gelöschte Fragen und Lesezeichen bleiben erhalten.")){
    progress = {}; save(); renderStats();
  }
});

/* ===========================================================
   FRAGEN VERWALTEN
   =========================================================== */
const elManageTopic = document.getElementById("manage-topic");
function buildManageTopic(){
  elManageTopic.innerHTML = `<option value="all">Alle Themen</option>` +
    Object.keys(TOPIC_LABELS).map(t => `<option value="${t}">${TOPIC_LABELS[t]}</option>`).join("");
}
function renderManage(){
  const topic = elManageTopic.value;
  const list = document.getElementById("manage-list");
  const qs = QUESTIONS.filter(q => topic === "all" || q.topic === topic);
  list.innerHTML = qs.map(q => {
    const isDel = deleted.has(q.id);
    return `<div class="manage-item ${isDel ? "deleted" : ""}">
      <div><div class="meta">${TOPIC_LABELS[q.topic]} · ${q.sub} · ${qType(q)==="open"?"offen":"MC"} · #${q.id}</div>
        <div class="qtxt">${q.q}</div></div>
      <button class="ghost" data-id="${q.id}">${isDel ? "Wiederherstellen" : "Löschen"}</button>
    </div>`;
  }).join("");
  list.querySelectorAll("button[data-id]").forEach(b => {
    b.addEventListener("click", () => {
      const id = b.dataset.id;
      if(deleted.has(id)) deleted.delete(id); else deleted.add(id);
      save(); renderManage(); buildSubFilter();
    });
  });
}
elManageTopic.addEventListener("change", renderManage);
document.getElementById("btn-restore-all").addEventListener("click", () => {
  deleted.clear(); save(); renderManage(); buildSubFilter();
});

/* ===========================================================
   ZUSAMMENFASSUNG
   =========================================================== */
let activeSummary = SUMMARIES[0]?.id;
function renderSummary(){
  const nav = document.getElementById("summary-nav");
  const groups = [...new Set(SUMMARIES.map(s => s.group))];
  nav.innerHTML = groups.map(g => {
    const items = SUMMARIES.filter(s => s.group === g);
    return `<div class="grp">${g}</div>` + items.map(s =>
      `<button data-id="${s.id}" class="${s.id === activeSummary ? "active" : ""}">${s.title}</button>`
    ).join("");
  }).join("");
  nav.querySelectorAll("button[data-id]").forEach(b => {
    b.addEventListener("click", () => { activeSummary = b.dataset.id; renderSummary();
      document.getElementById("summary-content").scrollIntoView({behavior:"smooth", block:"nearest"}); });
  });
  const s = SUMMARIES.find(x => x.id === activeSummary) || SUMMARIES[0];
  document.getElementById("summary-content").innerHTML = s ? s.html : "<p>Keine Inhalte.</p>";
}

/* ===========================================================
   INIT
   =========================================================== */
buildTopicFilter();
buildSubFilter();
buildManageTopic();
document.getElementById("exam-config").style.display = "none";
buildQueue();
