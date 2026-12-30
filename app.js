(function () {
  const DATA = window.STUDY_DATA;
  const STORAGE_KEY = 'bmrit009_mastered_v1';
  const THEME_KEY = 'bmrit009_theme_v1';
  const TEACH_KEY = 'bmrit009_teach_v1';

  let state = {
    view: 'home',
    teachMode: localStorage.getItem(TEACH_KEY) === '1',
    mastered: loadMastered(),
    expandedQ: new Set(DATA.questions.map(q => q.n)),
    qFilters: { unit: 'all', btl: 'all', marks: 'all', status: 'all' },
    activeCaseId: DATA.caseLab[0].id,
    revealedSteps: new Set(DATA.caseLab.flatMap(c => c.steps.map((_, i) => `${c.id}-${i}`))),
    flash: { unit: 'all', onlyUnmastered: false, deck: [], index: 0, flipped: false }
  };

  function loadMastered() {
    try {
      return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'));
    } catch {
      return new Set();
    }
  }

  function saveMastered() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.mastered]));
    updateProgressUI();
  }

  function updateProgressUI() {
    const total = DATA.questions.length;
    const count = state.mastered.size;
    const pct = Math.round((count / total) * 100);
    document.getElementById('progress-pct').textContent = pct + '%';
    document.getElementById('progress-fill').style.width = pct + '%';
    document.getElementById('progress-meta').textContent = `${count} of ${total} questions mastered`;

    for (let u = 1; u <= DATA.units.length; u++) {
      const btn = document.querySelector(`.nav-item[data-view="unit-${u}"]`);
      if (!btn) continue;
      let fill = btn.querySelector('.nav-mini-fill');
      if (!fill) {
        const co = btn.querySelector('.nav-co');
        const bar = document.createElement('span');
        bar.className = 'nav-mini-bar';
        fill = document.createElement('span');
        fill.className = 'nav-mini-fill';
        bar.appendChild(fill);
        btn.insertBefore(bar, co);
      }
      const unitQs = DATA.questions.filter(q => q.unit === u);
      const done = unitQs.filter(q => state.mastered.has(q.n)).length;
      fill.style.width = Math.round((done / unitQs.length) * 100) + '%';
    }
  }

  // Theme
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    document.getElementById('theme-icon').textContent = theme === 'dark' ? '☀' : '☾';
    localStorage.setItem(THEME_KEY, theme);
  }
  applyTheme(localStorage.getItem(THEME_KEY) || 'light');
  document.getElementById('theme-toggle').addEventListener('click', () => {
    applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });

  // VC Teach Mode
  function applyTeachMode(enabled) {
    state.teachMode = enabled;
    document.body.classList.toggle('teach-mode', enabled);
    const btn = document.getElementById('teach-toggle');
    if (btn) btn.setAttribute('aria-pressed', String(enabled));
    localStorage.setItem(TEACH_KEY, enabled ? '1' : '0');
  }
  applyTeachMode(state.teachMode);
  document.getElementById('teach-toggle').addEventListener('click', () => applyTeachMode(!state.teachMode));

  function renderVCCue(key) {
    const g = DATA.vcGuides && DATA.vcGuides[key];
    if (!g) return '';
    return `
      <div class="vc-cue-box">
        <div>
          <span class="vc-pill">🎙 Say This on VC</span>
          <span class="vc-time">${g.time}</span>
        </div>
        <div class="vc-cue-grid">
          <p class="vc-say">${g.say}</p>
          <div class="vc-ask-card">
            <div class="vc-ask-label">❓ Live Check-In Question</div>
            <p class="vc-ask-q">${g.ask}</p>
          </div>
        </div>
      </div>`;
  }

  // Mobile Sidebar
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  function closeSidebar() {
    sidebar.classList.remove('open');
    backdrop.classList.remove('open');
  }
  document.getElementById('mobile-menu-btn').addEventListener('click', () => {
    sidebar.classList.toggle('open');
    backdrop.classList.toggle('open');
  });
  backdrop.addEventListener('click', closeSidebar);

  // Navigation
  function navigate(view) {
    state.view = view;
    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === view);
    });
    document.querySelectorAll('.mbn-btn').forEach(btn => {
      const k = btn.dataset.mbn;
      const isUnitMatch = k === 'units' && view.startsWith('unit-');
      btn.classList.toggle('active', k === view || isUnitMatch);
    });
    if (view === 'flashcards') rebuildFlashDeck();
    render();
    closeSidebar();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  document.getElementById('nav-list').addEventListener('click', (e) => {
    const btn = e.target.closest('.nav-item');
    if (btn) navigate(btn.dataset.view);
  });

  const mbn = document.getElementById('mobile-bottom-nav');
  if (mbn) {
    mbn.addEventListener('click', (e) => {
      const btn = e.target.closest('.mbn-btn');
      if (!btn) return;
      const target = btn.dataset.mbn;
      if (target === 'units') {
        sidebar.classList.add('open');
        backdrop.classList.add('open');
      } else {
        navigate(target);
      }
    });
  }

  document.getElementById('reset-progress-btn').addEventListener('click', () => {
    if (confirm('Reset all mastered question checkmarks?')) {
      state.mastered.clear();
      saveMastered();
      render();
    }
  });

  // Inline SVG Diagrams
  function getDiagramSVG(id) {
    const box = (x, y, w, h, title, sub, fill, stroke) => `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>
      <text x="${x + w / 2}" y="${y + (sub ? h / 2 - 5 : h / 2 + 5)}" text-anchor="middle" font-size="13" font-weight="600" fill="var(--text)">${title}</text>
      ${sub ? `<text x="${x + w / 2}" y="${y + h / 2 + 13}" text-anchor="middle" font-size="11" fill="var(--text-muted)">${sub}</text>` : ''}`;
    const arrow = (x1, y1, x2, y2) =>
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--text-soft)" stroke-width="1.8" marker-end="url(#arr)"/>`;
    const defs = `<defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-soft)"/></marker></defs>`;

    if (id === 'master') {
      return `<svg viewBox="0 0 780 238" xmlns="http://www.w3.org/2000/svg">${defs}
        ${box(215, 12, 350, 52, 'SHARED GOAL > ONE PERSON', 'Coordinate people, time, budget & machines', 'var(--bg-soft)', 'var(--border-strong)')}
        ${arrow(310, 64, 185, 100)}
        ${arrow(470, 64, 595, 100)}
        ${box(20, 102, 330, 56, 'UNIT I · Build the Machine (CO1)', 'POSDC · MBO · Plan · Organize · Staff · Control · Stress', 'var(--accent-soft)', 'var(--accent)')}
        ${box(430, 102, 330, 56, 'UNIT II · Lead the People (CO2)', 'Group Dynamics · Tuckman 5 · Styles · Theories', 'var(--purple-soft)', 'var(--purple)')}
        ${arrow(185, 158, 305, 178)}
        ${arrow(595, 158, 475, 178)}
        ${box(210, 180, 360, 46, 'EFFECTIVE & EFFICIENT ORGANIZATION', 'Right target · Minimal waste · Healthy teams', 'var(--success-soft)', 'var(--success)')}
      </svg>`;
    }

    if (id === 'mgmtloop') {
      return `<svg viewBox="0 0 780 156" xmlns="http://www.w3.org/2000/svg">${defs}
        ${box(10, 26, 134, 58, '1. PLAN', 'Set goals ahead', 'var(--accent-soft)', 'var(--accent)')}
        ${arrow(144, 55, 166, 55)}
        ${box(168, 26, 134, 58, '2. ORGANIZE', 'Roles & authority', 'var(--purple-soft)', 'var(--purple)')}
        ${arrow(302, 55, 324, 55)}
        ${box(326, 26, 134, 58, '3. STAFF', 'Right people', 'var(--warm-soft)', 'var(--warm)')}
        ${arrow(460, 55, 482, 55)}
        ${box(484, 26, 134, 58, '4. DIRECT', 'Lead & motivate', 'var(--success-soft)', 'var(--success)')}
        ${arrow(618, 55, 640, 55)}
        ${box(642, 26, 128, 58, '5. CONTROL', 'Measure & fix', 'var(--danger-soft)', 'var(--danger)')}
        <path d="M 706 84 Q 390 152 77 86" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="5 4" marker-end="url(#arr)"/>
        <text x="390" y="138" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--accent)">Feedback loop back into Planning</text>
      </svg>`;
    }

    // Tuckman 5 stages
    return `<svg viewBox="0 0 780 144" xmlns="http://www.w3.org/2000/svg">${defs}
      ${box(10, 32, 134, 62, '1. FORMING', 'Polite & uncertain', 'var(--bg-soft)', 'var(--border-strong)')}
      ${arrow(144, 63, 166, 63)}
      ${box(168, 32, 134, 62, '2. STORMING', 'Healthy friction', 'var(--danger-soft)', 'var(--danger)')}
      ${arrow(302, 63, 324, 63)}
      ${box(326, 32, 134, 62, '3. NORMING', 'Rules & trust', 'var(--warm-soft)', 'var(--warm)')}
      ${arrow(460, 63, 482, 63)}
      ${box(484, 32, 134, 62, '4. PERFORMING', 'Peak output', 'var(--success-soft)', 'var(--success)')}
      ${arrow(618, 63, 640, 63)}
      ${box(642, 32, 128, 62, '5. ADJOURNING', 'Wrap & closure', 'var(--accent-soft)', 'var(--accent)')}
      <text x="390" y="124" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--text-muted)">Leader shifts from Directive (Form/Storm) → Facilitative (Norm/Perform)</text>
    </svg>`;
  }

  const contentEl = document.getElementById('content');

  function render() {
    if (state.view === 'home') return renderHome();
    if (state.view.startsWith('unit-')) return renderUnit(state.view);
    if (state.view === 'questions') return renderQuestions();
    if (state.view === 'caselab') return renderCaseLab();
    if (state.view === 'flashcards') return renderFlashcards();
    if (state.view === 'cheatsheet') return renderCheatSheet();
  }

  function renderHome() {
    const hotCount = DATA.questions.filter(q => q.btl === 'HOT').length;
    const lotCount = DATA.questions.filter(q => q.btl === 'LOT').length;

    contentEl.innerHTML = `
      <div class="hero">
        <span class="eyebrow">${DATA.course.university} · ${DATA.course.program}</span>
        <h2>Principle of Management, derived from first principles.</h2>
        <p class="lead">Learn <strong>3 root truths</strong>, <strong>1 connected system</strong>, and <strong>5 thinking models</strong> — then derive every single one of the 20 practice-set questions (250 marks) effortlessly.</p>
      </div>

      ${renderVCCue('home')}

      <div class="stats-row">
        <div class="stat-card"><div class="stat-val">2</div><div class="stat-label">Core Units (CO1–CO2)</div></div>
        <div class="stat-card"><div class="stat-val">20</div><div class="stat-label">Practice Questions (250m)</div></div>
        <div class="stat-card"><div class="stat-val">${lotCount} / ${hotCount}</div><div class="stat-label">LOT / HOT Split</div></div>
        <div class="stat-card"><div class="stat-val">${state.mastered.size}/20</div><div class="stat-label">Questions Mastered</div></div>
      </div>

      <div class="section-block">
        <h3 class="section-title">The 3 First Principles</h3>
        <p class="section-desc">Everything in BMRIT009 grows naturally out of these three core truths.</p>
        <div class="grid-3">
          ${DATA.firstPrinciples.map(fp => `
            <div class="card">
              <span class="fp-tag">${fp.id}</span>
              <h3>${fp.title}</h3>
              <p>${fp.desc}</p>
              <p><strong>Without it:</strong> ${fp.breaks}</p>
              <p style="font-size:12px; color:var(--accent); font-weight:600; margin-top:8px;">${fp.units}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="section-block">
        <h3 class="section-title">The Master Systems Map</h3>
        <div class="diagram-card">
          ${getDiagramSVG('master')}
          <p class="diagram-caption">Unit I builds the operational machine; Unit II leads the humans inside it.</p>
        </div>
      </div>

      <div class="section-block">
        <h3 class="section-title">Explore Units &amp; Practice</h3>
        <div class="grid-3">
          ${DATA.units.map((u, idx) => {
            const unitQs = DATA.questions.filter(q => q.unit === idx + 1);
            const done = unitQs.filter(q => state.mastered.has(q.n)).length;
            return `
              <div class="unit-home-card" data-nav="${u.id}">
                <div class="unit-home-top">
                  <span class="fp-tag" style="margin:0">UNIT ${u.roman}</span>
                  <span class="pill pill-co">${u.co}</span>
                </div>
                <h3 style="margin:4px 0 0; font-size:16px;">${u.title}</h3>
                <p style="font-size:13px; color:var(--text-muted); margin:0; flex:1;">${u.subtitle}</p>
                <div style="font-size:12px; color:var(--text-soft); margin-top:6px;">${done}/${unitQs.length} mastered · ${u.qRange}</div>
              </div>`;
          }).join('')}
          <div class="unit-home-card" data-nav="cheatsheet" style="border-left:4px solid var(--warm);">
            <div class="unit-home-top">
              <span class="fp-tag" style="margin:0; background:var(--warm-soft); color:var(--warm);">ZERO-PREP</span>
              <span class="pill pill-hot">⚡ Exam</span>
            </div>
            <h3 style="margin:4px 0 0; font-size:16px;">Just Before Exam Guide</h3>
            <p style="font-size:13px; color:var(--text-muted); margin:0; flex:1;">Standalone plain-English crash course, SVGs, templates, glossary &amp; direct links to all 20 full answers.</p>
            <div style="font-size:12px; color:var(--accent); font-weight:600; margin-top:6px;">Open Survival Guide →</div>
          </div>
        </div>
      </div>

      <div class="section-block">
        <h3 class="section-title">Your 5 Thinking Models Toolkit</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Model</th><th>Core Rule</th><th>How It Wins Marks</th></tr></thead>
            <tbody>
              ${DATA.thinkingModels.map(m => `<tr><td><strong>${m.name}</strong></td><td>${m.rule}</td><td>${m.use}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>`;

    contentEl.querySelectorAll('[data-nav]').forEach(el => {
      el.addEventListener('click', () => navigate(el.dataset.nav));
    });
  }

  function renderUnit(unitId) {
    const idx = DATA.units.findIndex(u => u.id === unitId);
    const u = DATA.units[idx];
    const prev = DATA.units[idx - 1];
    const next = DATA.units[idx + 1];
    const unitNum = idx + 1;
    const unitQs = DATA.questions.filter(q => q.unit === unitNum);

    contentEl.innerHTML = `
      <div class="hero">
        <span class="eyebrow">Unit ${u.roman} · ${u.co} · ${u.qRange}</span>
        <h2>${u.title}</h2>
        <p class="lead">${u.subtitle}</p>
        <div class="unit-actions">
          <button class="btn-primary" id="btn-unit-flash">Practice Unit ${u.roman} Flashcards</button>
          <button class="btn-secondary" id="btn-unit-q">Jump to Unit ${u.roman} Questions (${unitQs.length})</button>
        </div>
      </div>

      ${renderVCCue(u.id)}

      <div class="section-block">
        <div class="diagram-card">
          ${getDiagramSVG(u.diagramId)}
          <p class="diagram-caption">${u.diagramCaption}</p>
        </div>
      </div>

      ${u.lessons.map(l => `
        <article class="lesson-card">
          <div class="lesson-head">
            <h3>${l.title}</h3>
            <span class="model-badge">${l.model}</span>
          </div>
          <div class="lesson-body">${l.body}</div>
        </article>`).join('')}

      <div class="section-block">
        <h3 class="section-title">Unit ${u.roman} Practice Set Questions (All Open)</h3>
        <div class="q-list">${unitQs.map(renderQuestionCard).join('')}</div>
      </div>

      <div class="unit-pager">
        ${prev ? `<button class="btn-secondary" data-nav="${prev.id}">← Unit ${prev.roman}</button>` : `<button class="btn-secondary" data-nav="home">← Master Engine</button>`}
        ${next ? `<button class="btn-primary" data-nav="${next.id}">Unit ${next.roman}: ${next.title} →</button>` : `<button class="btn-primary" data-nav="caselab">Open 20-Mark Case Lab →</button>`}
      </div>`;

    document.getElementById('btn-unit-flash').addEventListener('click', () => {
      state.flash.unit = String(unitNum);
      state.flash.onlyUnmastered = false;
      navigate('flashcards');
    });
    document.getElementById('btn-unit-q').addEventListener('click', () => {
      state.qFilters = { unit: String(unitNum), btl: 'all', marks: 'all', status: 'all' };
      navigate('questions');
    });
    bindQuestionEvents();
    contentEl.querySelectorAll('[data-nav]').forEach(el => {
      el.addEventListener('click', () => navigate(el.dataset.nav));
    });
  }

  function decodeQuestion(q) {
    const firstWord = (q.q.trim().split(/\s+/)[0] || 'Explain').replace(/[^A-Za-z]/g, '');
    const guide = (window.QUESTION_GUIDES && window.QUESTION_GUIDES[q.n]) || null;
    const asking = guide ? guide.asking : 'Break the prompt down clearly from first principles.';
    const parts = guide ? guide.parts : q.pts.slice(0, 3);
    const nodes = guide ? guide.nodes : ['Read Prompt', 'Core Framework', 'Answer Cleanly'];
    const svg = `
      <svg viewBox="0 0 600 66" xmlns="http://www.w3.org/2000/svg">
        <defs><marker id="qdarr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-soft)"/></marker></defs>
        <rect x="4" y="8" width="174" height="50" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.4"/>
        <text x="91" y="27" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent)">STEP 1 · ${firstWord.toUpperCase()}</text>
        <text x="91" y="45" text-anchor="middle" font-size="11" font-weight="600" fill="var(--text)">${nodes[0]}</text>
        <line x1="178" y1="33" x2="210" y2="33" stroke="var(--text-soft)" stroke-width="1.5" marker-end="url(#qdarr)"/>
        <rect x="213" y="8" width="174" height="50" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" stroke-width="1.4"/>
        <text x="300" y="27" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--purple)">STEP 2 · COVER</text>
        <text x="300" y="45" text-anchor="middle" font-size="11" font-weight="600" fill="var(--text)">${nodes[1]}</text>
        <line x1="387" y1="33" x2="419" y2="33" stroke="var(--text-soft)" stroke-width="1.5" marker-end="url(#qdarr)"/>
        <rect x="422" y="8" width="174" height="50" rx="8" fill="var(--success-soft)" stroke="var(--success)" stroke-width="1.4"/>
        <text x="509" y="27" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--success)">STEP 3 · DELIVER</text>
        <text x="509" y="45" text-anchor="middle" font-size="11" font-weight="600" fill="var(--text)">${nodes[2]}</text>
      </svg>`;
    return { verb: firstWord, asking, parts, svg };
  }

  function renderQuestionCard(q) {
    const isMastered = state.mastered.has(q.n);
    const isOpen = state.expandedQ.has(q.n);
    const note = (window.QA_NOTES && window.QA_NOTES[q.n]) || null;
    const vis = window.getQuestionVisual ? window.getQuestionVisual(q.n) : null;
    const dec = decodeQuestion(q);
    const examPlan = q.marks === 20
      ? 'Write 4 clear headed sections: (1) Definition + mini visual, (2) Full step-by-step process/stages, (3) Comparison table or techniques, (4) Hospital example + 2-line verdict.'
      : 'Keep it crisp for 10 marks: (1) 2-line root definition, (2) Mini diagram above, (3) Clean labeled bullets, (4) 1-line example/takeaway.';

    return `
      <div class="q-card ${isMastered ? 'mastered' : ''}" data-q="${q.n}">
        <div class="q-row">
          <button class="q-check ${isMastered ? 'checked' : ''}" data-check="${q.n}" aria-label="Mark Q${q.n} mastered">${isMastered ? '✓' : ''}</button>
          <div class="q-main">
            <div class="q-badges">
              <span class="q-num">Q${q.n}</span>
              <span class="pill pill-co">${q.co}</span>
              <span class="pill ${q.btl === 'HOT' ? 'pill-hot' : 'pill-lot'}">${q.btl}</span>
              <span class="pill pill-marks">${q.marks} Marks</span>
            </div>
            <p class="q-text">${q.q}</p>
          </div>
          <button class="q-toggle" data-toggle="${q.n}">${isOpen ? 'Hide Note' : 'Full Q&A Note'}</button>
        </div>
        ${isOpen ? `
          <div class="q-answer">
            <div class="q-split">
              <div class="q-split-main" style="background:transparent; border:none; padding:0;">
                <div class="q-zone-question">
                  <span class="zone-badge z-q">1 · Question</span>
                  <p class="q-split-q">Q${q.n}. ${q.q}</p>
                </div>
                <div class="q-flow-connector">↓ Read Explanation First</div>
                <div class="q-decode-box">
                  <div class="q-decode-head">
                    <span class="zone-badge z-exp" style="margin:0;">2 · Explanation (What It’s Asking)</span>
                    <span class="pill pill-co">Command: ${dec.verb}</span>
                  </div>
                  <div class="q-decode-svg">${dec.svg}</div>
                  <div class="q-decode-grid">
                    <div class="q-decode-item"><strong>Plain-English Meaning of Q${q.n}</strong>${dec.asking}</div>
                    <div class="q-decode-item"><strong>Must-Hit Parts For Full Marks</strong>
                      <ul style="margin:3px 0 0; padding-left:16px;">${dec.parts.map(pt => `<li style="margin-bottom:2px; font-size:12.2px; color:var(--text);">${pt}</li>`).join('')}</ul>
                    </div>
                  </div>
                </div>
                <div class="q-flow-connector">↓ Write This Answer In The Exam</div>
                <div class="q-zone-answer">
                  <span class="zone-badge z-ans">3 · Model Answer (${q.marks} Marks — Write This)</span>
                  ${vis ? `<div class="q-visual-box" style="background:var(--bg-elevated);">${vis.svg}<div class="q-visual-caption">Answer Diagram · ${vis.caption}</div></div>` : ''}
                  ${note ? `<p class="q-split-prose">${note.fullAnswer}</p>` : ''}
                  <div class="q-split-pts-label" style="color:var(--success);">Key Points To Include</div>
                  <ul>${q.pts.map(p => `<li>${p}</li>`).join('')}</ul>
                </div>
              </div>
              <aside class="q-split-side" aria-label="Logic and teaching notes">
                <div class="q-side-header">Logic &amp; Side Notes</div>
                ${note ? `<div class="q-side-box"><span class="q-side-label">📍 Derived From</span><div>${note.source}</div><button class="q-source-link" data-nav="${note.sourceUnit}">Open Source Lesson →</button></div>` : ''}
                <div class="q-side-box trigger-box"><span class="q-side-label">⚡ Core Logic / Trigger</span>${q.trigger}</div>
                ${note ? `<div class="q-side-box vc-box"><span class="q-side-label">🎙 How to Explain on VC</span>${note.vcExplain}</div><div class="q-side-box trap-box"><span class="q-side-label">⚠ Red-Pen Exam Trap</span>${note.trap}</div>` : ''}
              </aside>
            </div>
            ${note ? `
              <section class="q-full-tailored">
                <div class="q-tailored-head">
                  <span class="q-tailored-title">Full Tailored Q&amp;A Study Note · Q${q.n}</span>
                  <span class="pill ${q.btl === 'HOT' ? 'pill-hot' : 'pill-lot'}">${q.marks} Marks · ${q.btl} · ${q.co}</span>
                </div>
                <div class="q-tailored-grid">
                  <div class="q-tailored-block full-span"><span class="q-tailored-block-label">Step-by-Step Answer Flow</span><ol>${q.pts.map(p => `<li>${p}</li>`).join('')}</ol></div>
                  <div class="q-tailored-block"><span class="q-tailored-block-label">Exam Structure Tip</span><p>${examPlan}</p></div>
                  <div class="q-tailored-block"><span class="q-tailored-block-label">One-Line Closing Takeaway</span><p><strong>${q.trigger}</strong></p></div>
                </div>
              </section>` : ''}
          </div>` : ''}
      </div>`;
  }

  function bindQuestionEvents() {
    contentEl.querySelectorAll('[data-check]').forEach(btn => {
      btn.addEventListener('click', () => {
        const n = Number(btn.dataset.check);
        if (state.mastered.has(n)) state.mastered.delete(n);
        else state.mastered.add(n);
        saveMastered();
        render();
      });
    });
    contentEl.querySelectorAll('[data-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const n = Number(btn.dataset.toggle);
        if (state.expandedQ.has(n)) state.expandedQ.delete(n);
        else state.expandedQ.add(n);
        render();
      });
    });
    contentEl.querySelectorAll('.q-source-link[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => navigate(btn.dataset.nav));
    });
  }

  function renderQuestions() {
    const f = state.qFilters;
    const filtered = DATA.questions.filter(q => {
      if (f.unit !== 'all' && q.unit !== Number(f.unit)) return false;
      if (f.btl !== 'all' && q.btl !== f.btl) return false;
      if (f.marks !== 'all' && q.marks !== Number(f.marks)) return false;
      if (f.status === 'mastered' && !state.mastered.has(q.n)) return false;
      if (f.status === 'pending' && state.mastered.has(q.n)) return false;
      return true;
    });

    contentEl.innerHTML = `
      <div class="hero">
        <span class="eyebrow">All 20 Practice Set Questions (250 Marks)</span>
        <h2>20-Question Derivation Bank</h2>
        <p class="lead">Every question opens directly into its color-coded flow: <strong>Question → Explanation → Visual Model Answer → Logic &amp; VC Notes → Full Tailored Note</strong>.</p>
      </div>
      <div class="filters-bar">
        <select class="filter-select" id="f-unit">
          <option value="all" ${f.unit === 'all' ? 'selected' : ''}>All Units</option>
          <option value="1" ${f.unit === '1' ? 'selected' : ''}>Unit I (CO1)</option>
          <option value="2" ${f.unit === '2' ? 'selected' : ''}>Unit II (CO2)</option>
        </select>
        <select class="filter-select" id="f-btl">
          <option value="all" ${f.btl === 'all' ? 'selected' : ''}>All BTL Levels</option>
          <option value="LOT" ${f.btl === 'LOT' ? 'selected' : ''}>LOT Only (14)</option>
          <option value="HOT" ${f.btl === 'HOT' ? 'selected' : ''}>HOT Only (6)</option>
        </select>
        <select class="filter-select" id="f-marks">
          <option value="all" ${f.marks === 'all' ? 'selected' : ''}>All Marks</option>
          <option value="10" ${f.marks === '10' ? 'selected' : ''}>10 Marks (Sec A)</option>
          <option value="20" ${f.marks === '20' ? 'selected' : ''}>20 Marks (Sec B)</option>
        </select>
        <select class="filter-select" id="f-status">
          <option value="all" ${f.status === 'all' ? 'selected' : ''}>All Status</option>
          <option value="pending" ${f.status === 'pending' ? 'selected' : ''}>Needs Review</option>
          <option value="mastered" ${f.status === 'mastered' ? 'selected' : ''}>Mastered</option>
        </select>
        <button class="btn-secondary" id="btn-expand-all" style="margin-left:auto; padding:6px 12px; font-size:12.5px;">Expand All</button>
        <button class="btn-secondary" id="btn-collapse-all" style="padding:6px 12px; font-size:12.5px;">Collapse All</button>
      </div>
      <p style="font-size:13px; color:var(--text-soft); margin:0 0 8px;">Showing <strong>${filtered.length}</strong> of ${DATA.questions.length} questions · Tap to jump:</p>
      ${filtered.length > 1 ? `<div class="q-jump-strip" aria-label="Quick jump to question">${filtered.map(q => `<button class="q-jump-chip ${state.mastered.has(q.n) ? 'done' : ''}" data-qjump="${q.n}">Q${q.n}</button>`).join('')}</div>` : ''}
      <div class="q-list">${filtered.length ? filtered.map(renderQuestionCard).join('') : '<div class="card"><p>No questions match these filters.</p></div>'}</div>`;

    ['unit', 'btl', 'marks', 'status'].forEach(k => {
      document.getElementById('f-' + k).addEventListener('change', (e) => {
        state.qFilters[k] = e.target.value;
        renderQuestions();
      });
    });
    document.getElementById('btn-expand-all').addEventListener('click', () => {
      filtered.forEach(q => state.expandedQ.add(q.n));
      renderQuestions();
    });
    document.getElementById('btn-collapse-all').addEventListener('click', () => {
      state.expandedQ.clear();
      renderQuestions();
    });
    contentEl.querySelectorAll('[data-qjump]').forEach(btn => {
      btn.addEventListener('click', () => {
        const n = Number(btn.dataset.qjump);
        state.expandedQ.add(n);
        const el = document.querySelector(`[data-q="${n}"]`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
    bindQuestionEvents();
  }

  function renderCaseLab() {
    const idx = Math.max(0, DATA.caseLab.findIndex(c => c.id === state.activeCaseId));
    const active = DATA.caseLab[idx];
    const prevCase = DATA.caseLab[idx - 1];
    const nextCase = DATA.caseLab[idx + 1];
    const cn = (window.CASELAB_NOTES && window.CASELAB_NOTES[active.id]) || null;
    const vis = cn && window.getQuestionVisual ? window.getQuestionVisual(cn.visualQ) : null;

    contentEl.innerHTML = `
      <div class="hero">
        <span class="eyebrow">All 5 Long-Answer Scenarios · ${idx + 1} of ${DATA.caseLab.length}</span>
        <h2>20-Mark Case Lab (Q11, Q12, Q13, Q19, Q20)</h2>
        <p class="lead">All steps stay open by default — with Show/Hide toggles for self-testing, full 20-mark model exam answers, VC scripts, and 20-mark rubrics.</p>
      </div>
      <div class="case-tabs">
        ${DATA.caseLab.map(c => `<button class="case-tab ${c.id === active.id ? 'active' : ''}" data-case="${c.id}">${c.label}</button>`).join('')}
      </div>
      <div class="card" style="margin-bottom:18px; border-left:5px solid var(--text);">
        <span class="pill pill-hot" style="margin-bottom:10px;">${active.badge}</span>
        <h3 style="font-family:var(--font-serif); font-size:23px; margin-bottom:8px;">${active.title}</h3>
        <p style="font-size:15.2px; color:var(--text); line-height:1.6;">${active.prompt}</p>
        <div style="margin-top:14px; display:flex; gap:10px; flex-wrap:wrap;">
          <button class="btn-primary" id="case-reveal-all">Show All Steps</button>
          <button class="btn-secondary" id="case-hide-all">Hide Steps (Self-Test)</button>
        </div>
      </div>
      <div class="case-grid">
        <div class="case-main-col">
          ${vis ? `<div class="q-visual-box" style="margin:0; background:var(--bg-elevated); padding:14px;">${vis.svg}<div class="q-visual-caption">Case Visual Framework · ${vis.caption}</div></div>` : ''}
          ${active.steps.map((s, sIdx) => {
            const key = `${active.id}-${sIdx}`;
            const open = state.revealedSteps.has(key);
            return `<div class="case-step" style="margin:0;"><div class="case-step-head"><div class="case-step-num">${s.label}</div><button class="q-toggle" data-step="${key}">${open ? 'Hide Step' : 'Show Step'}</button></div>${open ? `<div class="case-step-body">${s.content}</div>` : `<p style="margin:8px 0 0; font-size:13px; color:var(--text-soft);">Think through this step aloud before showing.</p>`}</div>`;
          }).join('')}
          ${cn ? `<section class="case-model-answer"><div class="q-tailored-head"><span class="zone-badge z-ans" style="margin:0;">Complete 20-Mark Model Exam Answer</span><span class="pill pill-hot">Write This</span></div><pre>${cn.modelAnswer}</pre></section>` : ''}
        </div>
        <aside class="case-side-col">
          ${cn ? `<div class="q-split-side"><div class="q-side-header">VC Teaching &amp; Examiner Notes</div><div class="q-side-box"><span class="q-side-label">⚖ Concepts Tested</span><div class="case-principle-chips">${cn.principles.map(p => `<span class="pill pill-co">${p}</span>`).join('')}</div></div><div class="q-side-box trigger-box"><span class="q-side-label">📜 Framework Anchor</span>${cn.lawRef}</div><div class="q-side-box vc-box"><span class="q-side-label">🎙 How to Explain on VC</span>${cn.vcSay}</div><div class="q-side-box"><span class="q-side-label">✓ How 20 Marks Are Scored</span><ul class="case-rubric-list">${cn.rubric.map(r => `<li>${r}</li>`).join('')}</ul></div></div>` : ''}
        </aside>
      </div>
      <div class="unit-pager">
        ${prevCase ? `<button class="btn-secondary" data-case="${prevCase.id}">← ${prevCase.label}</button>` : `<button class="btn-secondary" data-nav="questions">← 20-Question Bank</button>`}
        ${nextCase ? `<button class="btn-primary" data-case="${nextCase.id}">Next Case: ${nextCase.label} →</button>` : `<button class="btn-primary" data-nav="cheatsheet">⚡ Just Before Exam →</button>`}
      </div>`;

    contentEl.querySelectorAll('[data-case]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeCaseId = btn.dataset.case;
        renderCaseLab();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
    contentEl.querySelectorAll('[data-nav]').forEach(btn => btn.addEventListener('click', () => navigate(btn.dataset.nav)));
    contentEl.querySelectorAll('[data-step]').forEach(btn => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.step;
        if (state.revealedSteps.has(k)) state.revealedSteps.delete(k);
        else state.revealedSteps.add(k);
        renderCaseLab();
      });
    });
    document.getElementById('case-reveal-all').addEventListener('click', () => {
      active.steps.forEach((_, sIdx) => state.revealedSteps.add(`${active.id}-${sIdx}`));
      renderCaseLab();
    });
    document.getElementById('case-hide-all').addEventListener('click', () => {
      active.steps.forEach((_, sIdx) => state.revealedSteps.delete(`${active.id}-${sIdx}`));
      renderCaseLab();
    });
  }

  function rebuildFlashDeck() {
    state.flash.deck = DATA.questions.filter(q => {
      if (state.flash.unit !== 'all' && q.unit !== Number(state.flash.unit)) return false;
      if (state.flash.onlyUnmastered && state.mastered.has(q.n)) return false;
      return true;
    });
    state.flash.index = 0;
    state.flash.flipped = false;
  }

  function renderFlashcards() {
    const f = state.flash;
    if (!f.deck.length && !(f.onlyUnmastered || f.unit !== 'all')) rebuildFlashDeck();
    const card = f.deck[f.index];

    contentEl.innerHTML = `
      <div class="hero">
        <span class="eyebrow">Active Recall Mode</span>
        <h2>Flashcard Recall Deck (Q1–Q20)</h2>
        <p class="lead">Speak the answer aloud first, then flip to check the visual diagram, thinking trigger, and key points.</p>
      </div>
      <div class="flash-controls">
        <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
          <select class="filter-select" id="fc-unit">
            <option value="all" ${f.unit === 'all' ? 'selected' : ''}>All Units (20)</option>
            <option value="1" ${f.unit === '1' ? 'selected' : ''}>Unit I (13)</option>
            <option value="2" ${f.unit === '2' ? 'selected' : ''}>Unit II (7)</option>
          </select>
          <label style="font-size:13px; color:var(--text-muted); display:flex; align-items:center; gap:6px; cursor:pointer;">
            <input type="checkbox" id="fc-unmastered" ${f.onlyUnmastered ? 'checked' : ''} /> Unmastered only
          </label>
        </div>
        <div style="display:flex; gap:8px; align-items:center;">
          <button class="btn-secondary" id="fc-shuffle" style="padding:6px 12px; font-size:12.5px;">Shuffle</button>
          <span style="font-family:var(--font-mono); font-size:12.5px; color:var(--text-soft);">${f.deck.length ? `${f.index + 1} / ${f.deck.length}` : '0 / 0'}</span>
        </div>
      </div>
      ${card ? `
        <div class="flashcard-stage">
          <div class="flashcard ${f.flipped ? 'flipped' : ''}" id="fc-card">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <div class="q-badges" style="margin:0;"><span class="q-num">Q${card.n}</span><span class="pill pill-co">${card.co}</span><span class="pill ${card.btl === 'HOT' ? 'pill-hot' : 'pill-lot'}">${card.btl}</span><span class="pill pill-marks">${card.marks}m</span></div>
              ${state.mastered.has(card.n) ? '<span class="pill pill-lot">Mastered ✓</span>' : ''}
            </div>
            ${!f.flipped ? `<div class="flash-front-q">${card.q}</div><div class="flash-hint">Tap card to reveal visual &amp; answer</div>` : `<div class="flash-back-body">${window.getQuestionVisual ? `<div class="q-visual-box" style="margin-bottom:12px;">${window.getQuestionVisual(card.n).svg}<div class="q-visual-caption">${window.getQuestionVisual(card.n).caption}</div></div>` : ''}<div style="font-weight:700; color:var(--accent); margin-bottom:8px;">⚡ ${card.trigger}</div><ul>${card.pts.map(p => `<li>${p}</li>`).join('')}</ul></div><div class="flash-hint">Tap card to flip back</div>`}
          </div>
        </div>
        <div class="flash-nav">
          <button class="btn-secondary" id="fc-prev">← Previous</button>
          <button class="btn-primary" id="fc-mark">${state.mastered.has(card.n) ? 'Unmark Mastered' : 'Mark Mastered ✓'}</button>
          <button class="btn-secondary" id="fc-next">Next →</button>
        </div>
        <div class="kb-legend"><span><kbd>Space</kbd> Flip</span><span><kbd>←</kbd> <kbd>→</kbd> Navigate</span><span><kbd>M</kbd> Mark Mastered</span></div>`
        : `<div class="card" style="text-align:center; padding:42px;"><h3>Deck Complete!</h3><button class="btn-primary" id="fc-show-all" style="margin-top:10px;">Show All Questions</button></div>`}`;

    document.getElementById('fc-unit').addEventListener('change', (e) => { state.flash.unit = e.target.value; rebuildFlashDeck(); renderFlashcards(); });
    document.getElementById('fc-unmastered').addEventListener('change', (e) => { state.flash.onlyUnmastered = e.target.checked; rebuildFlashDeck(); renderFlashcards(); });
    document.getElementById('fc-shuffle').addEventListener('click', () => {
      for (let i = state.flash.deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [state.flash.deck[i], state.flash.deck[j]] = [state.flash.deck[j], state.flash.deck[i]];
      }
      state.flash.index = 0;
      state.flash.flipped = false;
      renderFlashcards();
    });
    if (card) {
      document.getElementById('fc-card').addEventListener('click', () => { state.flash.flipped = !state.flash.flipped; renderFlashcards(); });
      document.getElementById('fc-prev').addEventListener('click', () => { state.flash.index = (state.flash.index - 1 + f.deck.length) % f.deck.length; state.flash.flipped = false; renderFlashcards(); });
      document.getElementById('fc-next').addEventListener('click', () => { state.flash.index = (state.flash.index + 1) % f.deck.length; state.flash.flipped = false; renderFlashcards(); });
      document.getElementById('fc-mark').addEventListener('click', () => {
        if (state.mastered.has(card.n)) state.mastered.delete(card.n);
        else state.mastered.add(card.n);
        saveMastered();
        if (state.flash.onlyUnmastered && state.mastered.has(card.n)) rebuildFlashDeck();
        renderFlashcards();
      });
    } else {
      document.getElementById('fc-show-all').addEventListener('click', () => { state.flash.onlyUnmastered = false; rebuildFlashDeck(); renderFlashcards(); });
    }
  }

  function renderCheatSheet() {
    const zp = window.ZERO_PREP_GUIDE;
    const contrasts = [
      ['Efficiency vs. Effectiveness', 'Minimal waste (doing things right)', 'Hitting the target (doing the right things)'],
      ['Formal vs. Informal Org', 'Planned chart, official rules & authority', 'Natural friendships, unwritten norms & grapevine'],
      ['Narrow vs. Wide Span', 'Few direct reports, tight oversight, tall chain', 'Many direct reports, more autonomy, flatter chain'],
      ['Function vs. Product Dept.', 'Grouped by specialty (deep skill, silo risk)', 'Grouped by service line (speed, higher cost)'],
      ['Traditional vs. Modern Control', 'Budgets, stats, break-even, observation', 'PERT/CPM, Balanced Scorecard, ROI, MIS'],
      ['Autocratic vs. Democratic vs. Laissez-Faire', 'Boss alone (crisis speed)', 'Team input (buy-in) · Free rein (experts)'],
      ['Trait vs. Behavioral vs. Contingency', 'Who leader IS (traits)', 'What leader DOES (habits) · IT DEPENDS (context)']
    ];
    const traps = [
      '<strong>Always include Efficiency + Effectiveness</strong> in Q1/Q11 definitions — missing either drops easy marks.',
      '<strong>MBO = JOINTLY set SMART goals</strong> (Peter Drucker), never top-down secret boss targets.',
      '<strong>Never say “informal organization is bad”</strong> — it boosts morale and speeds communication if guided well.',
      '<strong>Staffing does NOT end at hiring</strong> — include orientation, training, appraisal, compensation & retention.',
      '<strong>Q13 demands BOTH Traditional & Modern control tools</strong> — name at least 3 from each bucket!',
      '<strong>Always include Organizational Stress fixes</strong> on Q10 — not just yoga and deep breathing.',
      '<strong>Don’t forget Stage 5 (Adjourning)</strong> in Tuckman, and always name <strong>Groupthink</strong> in group decision demerits!',
      '<strong>Match Hersey-Blanchard S1–S4 to R1–R4</strong> (Telling→R1, Selling→R2, Participating→R3, Delegating→R4).'
    ];
    const diagMap = ['mgmtloop', 'tuckman'];
    const diagCap = [
      'Unit I Visual · The 5-gear POSDC loop feeding back from Control to Planning',
      'Unit II Visual · Tuckman’s 5 stages moving teams from uncertainty to peak output'
    ];

    contentEl.innerHTML = `
      <div class="hero" style="border-left:5px solid var(--warm);">
        <span class="eyebrow" style="background:var(--warm-soft); color:var(--warm);">⚡ Zero-Prep Standalone Exam Survival Manual</span>
        <h2>Just Before Exam — Start Here Even If You Studied Nothing</h2>
        <p class="lead">One scannable, color-coded, visual page explaining <strong>every single topic in plain English</strong> with SVGs, fill-in-the-blank exam sheets, contrast table, glossary, traps &amp; direct links to all 20 full answers.</p>
      </div>
      <div class="section-block">
        <h3 class="section-title">1. Plain-English Visual Crash Course (Units I &amp; II)</h3>
        ${zp.crashUnits.map((u, uIdx) => `
          <article class="lesson-card" style="border-left:4px solid var(--accent);">
            <div class="lesson-head" style="margin-bottom:10px;"><div><span class="pill pill-co" style="margin-bottom:6px;">Unit ${u.roman} · ${u.co}</span><h3>${u.title}</h3></div></div>
            <div class="callout" style="margin-top:0; border-left:5px solid var(--accent);"><strong>The Big Idea in 1 Sentence (Core Logic)</strong>${u.bigIdea}</div>
            <div class="diagram-card" style="margin:12px 0; padding:14px 16px;">${getDiagramSVG(diagMap[uIdx])}<p class="diagram-caption">${diagCap[uIdx]}</p></div>
            <div class="grid-2" style="gap:12px; margin-top:12px;">
              ${u.topics.map(t => `
                <div style="background:var(--bg-elevated); border:1px solid var(--border); border-radius:10px; padding:12px; display:flex; flex-direction:column; gap:8px;">
                  <div style="font-weight:700; font-size:14.5px; color:var(--text);">${t.name}</div>
                  <div style="background:color-mix(in srgb, var(--purple-soft) 70%, var(--bg-elevated)); border-left:4px solid var(--purple); border-radius:0 8px 8px 0; padding:9px 11px;">
                    <span class="zone-badge z-exp" style="margin-bottom:4px;">Explanation · Read First</span>
                    <p style="font-size:13.2px; line-height:1.54; margin:0; color:var(--text); white-space:pre-line;">${t.plain}</p>
                  </div>
                  <div style="background:color-mix(in srgb, var(--success-soft) 65%, var(--bg-elevated)); border-left:4px solid var(--success); border-radius:0 8px 8px 0; padding:9px 11px;">
                    <span class="zone-badge z-ans" style="margin-bottom:4px;">Write This / Exam Example</span>
                    <p style="font-size:12.8px; line-height:1.48; margin:0; color:var(--text);">${t.example}</p>
                  </div>
                </div>`).join('')}
            </div>
          </article>`).join('')}
      </div>
      <div class="section-block">
        <h3 class="section-title">2. Fill-in-the-Blank Exam Paper Templates</h3>
        <div class="grid-2">
          <div class="card" style="border-left:5px solid var(--success); background:color-mix(in srgb, var(--success-soft) 50%, var(--bg-elevated));"><span class="zone-badge z-ans">10 Marks · Section A (LOT)</span><pre style="white-space:pre-wrap; font-family:var(--font-sans); font-size:13.6px; line-height:1.62; margin:4px 0 0; color:var(--text);">${zp.examFillIns.tenMark}</pre></div>
          <div class="card" style="border-left:5px solid var(--accent); background:color-mix(in srgb, var(--accent-soft) 50%, var(--bg-elevated));"><span class="zone-badge z-vc">20 Marks · Section B (HOT / Long)</span><pre style="white-space:pre-wrap; font-family:var(--font-sans); font-size:13.6px; line-height:1.62; margin:4px 0 0; color:var(--text);">${zp.examFillIns.twentyMark}</pre></div>
        </div>
      </div>
      <div class="section-block">
        <h3 class="section-title">3. Must-Not-Confuse Contrast Table</h3>
        <div class="table-wrap"><table><thead><tr><th>Pair</th><th>First Concept</th><th>Second Concept</th></tr></thead><tbody>${contrasts.map(c => `<tr><td><strong>${c[0]}</strong></td><td>${c[1]}</td><td>${c[2]}</td></tr>`).join('')}</tbody></table></div>
      </div>
      <div class="section-block">
        <h3 class="section-title">4. Plain-English Glossary (15 Exam Terms Decoded)</h3>
        <div class="table-wrap"><table><thead><tr><th style="width:26%;">Term</th><th>What It Actually Means</th></tr></thead><tbody>${zp.glossary.map(g => `<tr><td><strong>${g[0]}</strong></td><td>${g[1]}</td></tr>`).join('')}</tbody></table></div>
      </div>
      <div class="section-block">
        <h3 class="section-title">5. Top 8 Red-Pen Traps to Avoid</h3>
        <div class="grid-2">${traps.map(t => `<div class="callout warn" style="margin:0; font-size:13.5px; border-left:5px solid var(--danger);"><span class="zone-badge z-trap" style="margin-bottom:5px;">Exam Trap · Avoid</span>${t}</div>`).join('')}</div>
      </div>
      <div class="section-block">
        <h3 class="section-title">6. All 20 Questions — Quick Lookup + Jump to Full Answer</h3>
        ${[1, 2].map(u => {
          const qs = DATA.questions.filter(q => q.unit === u);
          return `<div class="table-wrap" style="margin-bottom:14px;"><table><thead><tr><th style="width:74px;">Unit ${['I','II'][u-1]}</th><th>Question</th><th style="width:30%;">1-Line Hook</th><th style="width:110px;">Open</th></tr></thead><tbody>${qs.map(q => `<tr><td><strong>Q${q.n}</strong> <span style="font-size:11px; color:var(--text-soft);">(${q.marks}m)</span></td><td>${q.q}</td><td style="color:var(--accent); font-weight:500;">${q.trigger}</td><td><button class="q-source-link" data-jump-q="${q.n}" style="margin:0;">Full Answer →</button></td></tr>`).join('')}</tbody></table></div>`;
        }).join('')}
      </div>`;

    contentEl.querySelectorAll('[data-jump-q]').forEach(btn => {
      btn.addEventListener('click', () => {
        const n = Number(btn.dataset.jumpQ);
        state.expandedQ.add(n);
        state.qFilters = { unit: 'all', btl: 'all', marks: 'all', status: 'all' };
        navigate('questions');
        setTimeout(() => {
          const el = document.querySelector(`[data-q="${n}"]`);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      });
    });
  }

  // Global Search & Flashcard Keyboard Shortcuts
  const searchInput = document.getElementById('global-search');
  const searchResults = document.getElementById('search-results');

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== searchInput && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
      e.preventDefault();
      searchInput.focus();
    }
    if (e.key === 'Escape') {
      searchResults.hidden = true;
      searchInput.blur();
    }
    if (state.view === 'flashcards' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName) && state.flash.deck.length) {
      if (e.code === 'Space') { e.preventDefault(); state.flash.flipped = !state.flash.flipped; renderFlashcards(); }
      else if (e.key === 'ArrowRight') { state.flash.index = (state.flash.index + 1) % state.flash.deck.length; state.flash.flipped = false; renderFlashcards(); }
      else if (e.key === 'ArrowLeft') { state.flash.index = (state.flash.index - 1 + state.flash.deck.length) % state.flash.deck.length; state.flash.flipped = false; renderFlashcards(); }
      else if (e.key.toLowerCase() === 'm') {
        const card = state.flash.deck[state.flash.index];
        if (state.mastered.has(card.n)) state.mastered.delete(card.n);
        else state.mastered.add(card.n);
        saveMastered();
        if (state.flash.onlyUnmastered && state.mastered.has(card.n)) rebuildFlashDeck();
        renderFlashcards();
      }
    }
  });

  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) { searchResults.hidden = true; return; }
    const hits = [];
    DATA.units.forEach(u => {
      if (u.title.toLowerCase().includes(q) || u.subtitle.toLowerCase().includes(q)) hits.push({ type: 'Unit', label: `Unit ${u.roman}: ${u.title}`, sub: u.subtitle, action: () => navigate(u.id) });
      u.lessons.forEach(l => {
        if (l.title.toLowerCase().includes(q) || l.body.toLowerCase().includes(q)) hits.push({ type: 'Lesson', label: l.title, sub: `Unit ${u.roman} · ${l.model}`, action: () => navigate(u.id) });
      });
    });
    DATA.questions.forEach(item => {
      if (`q${item.n}`.includes(q) || item.q.toLowerCase().includes(q) || item.trigger.toLowerCase().includes(q)) {
        hits.push({
          type: `Q${item.n}`, label: item.q, sub: `${item.co} · ${item.marks}m · ${item.btl} — ${item.trigger}`,
          action: () => {
            state.expandedQ.add(item.n);
            state.qFilters = { unit: 'all', btl: 'all', marks: 'all', status: 'all' };
            navigate('questions');
            setTimeout(() => { const el = document.querySelector(`[data-q="${item.n}"]`); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 60);
          }
        });
      }
    });
    searchResults.innerHTML = hits.length
      ? hits.slice(0, 10).map((h, i) => `<button class="search-hit" data-hit="${i}"><div class="search-hit-title"><span class="pill pill-co">${h.type}</span><span>${h.label}</span></div><div class="search-hit-sub">${h.sub}</div></button>`).join('')
      : `<div style="padding:12px; font-size:13px; color:var(--text-soft);">No matches for "${q}"</div>`;
    searchResults.querySelectorAll('[data-hit]').forEach(btn => btn.addEventListener('click', () => {
      hits[Number(btn.dataset.hit)].action();
      searchResults.hidden = true;
      searchInput.value = '';
    }));
    searchResults.hidden = false;
  });

  document.addEventListener('click', (e) => { if (!e.target.closest('.search-wrap')) searchResults.hidden = true; });

  // Floating Back-to-Top button for effortless mobile scrolling
  const topBtn = document.createElement('button');
  topBtn.className = 'back-to-top-btn';
  topBtn.setAttribute('aria-label', 'Scroll back to top');
  topBtn.title = 'Back to top';
  topBtn.textContent = '↑';
  document.body.appendChild(topBtn);
  topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  window.addEventListener('scroll', () => {
    topBtn.classList.toggle('visible', window.scrollY > 360);
  }, { passive: true });

  updateProgressUI();
  render();
})();
