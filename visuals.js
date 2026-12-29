// Custom theme-aware SVG visual diagrams for EVERY BMRIT009 question (Q1–Q20).

(function () {
  const DEFS = `
    <defs>
      <marker id="va" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-soft)"/>
      </marker>
    </defs>`;

  function box(x, y, w, h, title, sub, fill, stroke) {
    return `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>
      <text x="${x + w / 2}" y="${y + (sub ? h / 2 - 4 : h / 2 + 4)}" text-anchor="middle" font-size="11.2" font-weight="700" fill="var(--text)">${title}</text>
      ${sub ? `<text x="${x + w / 2}" y="${y + h / 2 + 12}" text-anchor="middle" font-size="9.6" fill="var(--text-muted)">${sub}</text>` : ''}
    `;
  }

  function arrow(x1, y1, x2, y2) {
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--text-soft)" stroke-width="1.5" marker-end="url(#va)"/>`;
  }

  function rowFlow(steps, colors) {
    const n = steps.length;
    const gap = 18;
    const pad = 10;
    const w = Math.floor((640 - pad * 2 - gap * (n - 1)) / n);
    let out = '';
    steps.forEach((s, i) => {
      const x = pad + i * (w + gap);
      const [fill, stroke] = colors[i] || ['var(--bg-elevated)', 'var(--accent)'];
      out += box(x, 18, w, 58, s[0], s[1], fill, stroke);
      if (i < n - 1) out += arrow(x + w + 2, 47, x + w + gap - 2, 47);
    });
    return `<svg viewBox="0 0 640 94" xmlns="http://www.w3.org/2000/svg">${DEFS}${out}</svg>`;
  }

  const TEMPLATES = {
    posdc: () => rowFlow(
      [['P · PLAN', 'Goals ahead'], ['O · ORGANIZE', 'Roles & chart'], ['S · STAFF', 'Right people'], ['D · DIRECT', 'Lead & motivate'], ['C · CONTROL', 'Fix gaps']],
      [['var(--accent-soft)', 'var(--accent)'], ['var(--purple-soft)', 'var(--purple)'], ['var(--warm-soft)', 'var(--warm)'], ['var(--success-soft)', 'var(--success)'], ['var(--danger-soft)', 'var(--danger)']]
    ),

    mbo: () => rowFlow(
      [['1. Org Goals', 'Big target'], ['2. Joint SMART', 'Boss + staff'], ['3. Track & Coach', 'Check-ins'], ['4. Review', 'Reward / tune']],
      [['var(--bg-soft)', 'var(--border-strong)'], ['var(--accent-soft)', 'var(--accent)'], ['var(--purple-soft)', 'var(--purple)'], ['var(--success-soft)', 'var(--success)']]
    ),

    planning: () => rowFlow(
      [['Objectives', 'Target'], ['Premises', 'Assumptions'], ['Alternatives', 'Options'], ['Evaluate', 'Cost/risk'], ['Act & Review', 'Follow-up']],
      [['var(--accent-soft)', 'var(--accent)'], ['var(--bg-soft)', 'var(--border-strong)'], ['var(--purple-soft)', 'var(--purple)'], ['var(--warm-soft)', 'var(--warm)'], ['var(--success-soft)', 'var(--success)']]
    ),

    formal_informal: () => `
      <svg viewBox="0 0 640 112" xmlns="http://www.w3.org/2000/svg">
        ${box(14, 12, 290, 88, 'FORMAL ORG / GROUP', 'Planned by boss · Written chart · Official rules', 'var(--accent-soft)', 'var(--accent)')}
        ${box(336, 12, 290, 88, 'INFORMAL ORG / GROUP', 'Friendships · Unwritten norms · Grapevine chat', 'var(--purple-soft)', 'var(--purple)')}
        <text x="320" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-soft)">vs</text>
      </svg>`,

    span: () => `
      <svg viewBox="0 0 640 116" xmlns="http://www.w3.org/2000/svg">
        ${box(14, 12, 290, 92, 'NARROW SPAN (e.g., 1 : 4)', 'Close oversight · Complex/junior · Taller chart', 'var(--warm-soft)', 'var(--warm)')}
        ${box(336, 12, 290, 92, 'WIDE SPAN (e.g., 1 : 12)', 'More freedom · Skilled/routine · Flatter chart', 'var(--success-soft)', 'var(--success)')}
        <text x="320" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-soft)">↔</text>
      </svg>`,

    dept: () => `
      <svg viewBox="0 0 640 112" xmlns="http://www.w3.org/2000/svg">
        ${box(14, 12, 290, 88, 'BY FUNCTION (Specialty)', 'HR · Finance · Radiology · Deep skill, silo risk', 'var(--accent-soft)', 'var(--accent)')}
        ${box(336, 12, 290, 88, 'BY PRODUCT / SERVICE', 'Trauma · Cardiac · Oncology · Fast focus, cost', 'var(--success-soft)', 'var(--success)')}
        <text x="320" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-soft)">vs</text>
      </svg>`,

    staffing: () => rowFlow(
      [['Plan', 'Headcount'], ['Recruit', 'Pool'], ['Select', 'Best fit'], ['Train', 'Skills'], ['Appraise', 'Grow & keep']],
      [['var(--bg-soft)', 'var(--border-strong)'], ['var(--accent-soft)', 'var(--accent)'], ['var(--purple-soft)', 'var(--purple)'], ['var(--warm-soft)', 'var(--warm)'], ['var(--success-soft)', 'var(--success)']]
    ),

    control: () => `
      <svg viewBox="0 0 640 128" xmlns="http://www.w3.org/2000/svg">${DEFS}
        ${box(12, 18, 138, 56, '1. STANDARD', 'Target KPI', 'var(--accent-soft)', 'var(--accent)')}
        ${arrow(150, 46, 174, 46)}
        ${box(176, 18, 138, 56, '2. MEASURE', 'Actual logs', 'var(--purple-soft)', 'var(--purple)')}
        ${arrow(314, 46, 338, 46)}
        ${box(340, 18, 138, 56, '3. COMPARE', 'Spot gap', 'var(--warm-soft)', 'var(--warm)')}
        ${arrow(478, 46, 502, 46)}
        ${box(504, 18, 124, 56, '4. CORRECT', 'Fix root cause', 'var(--success-soft)', 'var(--success)')}
        <path d="M 566 74 Q 320 124 81 76" fill="none" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#va)"/>
        <text x="320" y="114" text-anchor="middle" font-size="10.2" font-weight="600" fill="var(--accent)">Feedback loop back to Planning</text>
      </svg>`,

    decision: () => rowFlow(
      [['1. Problem', 'Root cause'], ['2. Options', 'Brainstorm'], ['3. Evaluate', 'Cost & risk'], ['4. Choose', 'Act cleanly'], ['5. Review', 'Learn']],
      [['var(--danger-soft)', 'var(--danger)'], ['var(--purple-soft)', 'var(--purple)'], ['var(--warm-soft)', 'var(--warm)'], ['var(--accent-soft)', 'var(--accent)'], ['var(--success-soft)', 'var(--success)']]
    ),

    stress: () => `
      <svg viewBox="0 0 640 112" xmlns="http://www.w3.org/2000/svg">
        ${box(14, 12, 290, 88, 'INDIVIDUAL TECHNIQUES', 'Time mgmt · Breathing · Sleep · Boundaries', 'var(--accent-soft)', 'var(--accent)')}
        ${box(336, 12, 290, 88, 'ORGANIZATIONAL SUPPORT', 'Fair shifts · Clear roles · Counseling · Praise', 'var(--success-soft)', 'var(--success)')}
        <text x="320" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-soft)">+</text>
      </svg>`,

    staff_control: () => `
      <svg viewBox="0 0 640 122" xmlns="http://www.w3.org/2000/svg">${DEFS}
        ${box(12, 10, 294, 46, 'STAFFING (7-Step People Pipeline)', 'Plan → Recruit → Select → Train → Retain', 'var(--accent-soft)', 'var(--accent)')}
        ${box(334, 10, 294, 46, 'CONTROL LOOP (4 Steps)', 'Standard → Measure → Compare → Correct', 'var(--success-soft)', 'var(--success)')}
        ${box(12, 66, 294, 46, 'TRADITIONAL TOOLS', 'Budgets · Stats · Break-Even · Observation', 'var(--warm-soft)', 'var(--warm)')}
        ${box(334, 66, 294, 46, 'MODERN TOOLS', 'PERT/CPM · Balanced Scorecard · ROI · MIS', 'var(--purple-soft)', 'var(--purple)')}
      </svg>`,

    tuckman: () => rowFlow(
      [['1. Forming', 'Polite start'], ['2. Storming', 'Friction'], ['3. Norming', 'Rules/trust'], ['4. Performing', 'Peak output'], ['5. Adjourning', 'Closure']],
      [['var(--bg-soft)', 'var(--border-strong)'], ['var(--danger-soft)', 'var(--danger)'], ['var(--warm-soft)', 'var(--warm)'], ['var(--success-soft)', 'var(--success)'], ['var(--accent-soft)', 'var(--accent)']]
    ),

    styles: () => `
      <svg viewBox="0 0 640 104" xmlns="http://www.w3.org/2000/svg">
        ${box(12, 12, 196, 80, 'AUTOCRATIC', 'Boss alone · Crisis speed', 'var(--danger-soft)', 'var(--danger)')}
        ${box(222, 12, 196, 80, 'DEMOCRATIC', 'Shared input · Best buy-in', 'var(--accent-soft)', 'var(--accent)')}
        ${box(432, 12, 196, 80, 'LAISSEZ-FAIRE', 'Free rein · Expert teams', 'var(--success-soft)', 'var(--success)')}
      </svg>`,

    trait: () => `
      <svg viewBox="0 0 640 108" xmlns="http://www.w3.org/2000/svg">${DEFS}
        ${box(14, 24, 178, 60, 'TRAIT THEORY', 'Focus: who leader IS', 'var(--purple-soft)', 'var(--purple)')}
        ${arrow(192, 54, 224, 54)}
        ${box(226, 24, 190, 60, 'KEY TRAITS', 'Confidence · Integrity · Drive', 'var(--accent-soft)', 'var(--accent)')}
        ${arrow(416, 54, 448, 54)}
        ${box(450, 24, 176, 60, 'BIG LIMIT', 'Ignores context & skill', 'var(--danger-soft)', 'var(--danger)')}
      </svg>`,

    situational: () => `
      <svg viewBox="0 0 640 128" xmlns="http://www.w3.org/2000/svg">
        ${box(14, 10, 294, 50, 'S1 · TELLING (High Task, Low Support)', 'R1: New / unable & insecure intern', 'var(--danger-soft)', 'var(--danger)')}
        ${box(332, 10, 294, 50, 'S2 · SELLING (High Task, High Support)', 'R2: Unable but eager learner', 'var(--warm-soft)', 'var(--warm)')}
        ${box(14, 68, 294, 50, 'S3 · PARTICIPATING (Low Task, High Support)', 'R3: Able but hesitant staff', 'var(--accent-soft)', 'var(--accent)')}
        ${box(332, 68, 294, 50, 'S4 · DELEGATING (Low Task, Low Support)', 'R4: Able & confident expert', 'var(--success-soft)', 'var(--success)')}
      </svg>`,

    evolution: () => rowFlow(
      [['1. TRAIT', 'Who leader IS'], ['2. BEHAVIORAL', 'What leader DOES'], ['3. CONTINGENCY', 'IT DEPENDS']],
      [['var(--purple-soft)', 'var(--purple)'], ['var(--accent-soft)', 'var(--accent)'], ['var(--success-soft)', 'var(--success)']]
    )
  };

  const MAP = {
    1: ['posdc', '5 core management functions (POSDC)'],
    2: ['mbo', 'MBO: Joint SMART goals → Track → Review'],
    3: ['planning', '6-step planning process from goal to review'],
    4: ['formal_informal', 'Formal org chart vs. Informal human network'],
    5: ['span', 'Narrow vs. Wide Span of Control'],
    6: ['dept', 'Departmentation by Function vs. Product'],
    7: ['staffing', 'Staffing pipeline: right person, job & time'],
    8: ['control', '4-step Control feedback loop'],
    9: ['decision', '6-step rational decision-making flow'],
    10: ['stress', 'Individual + Organizational stress defenses'],
    11: ['posdc', 'Complete Nature, Scope & POSDC loop'],
    12: ['planning', 'Blueprint: 6-step Plan + 5-step Organize'],
    13: ['staff_control', 'Staffing + Control + Traditional/Modern tools'],
    14: ['formal_informal', 'Group Dynamics: Formal vs. Informal groups'],
    15: ['tuckman', 'Tuckman’s 5 stages of group development'],
    16: ['styles', 'Kurt Lewin’s 3 leadership styles'],
    17: ['trait', 'Trait Theory core idea & main limitation'],
    18: ['situational', 'Hersey-Blanchard S1–S4 Readiness Matrix'],
    19: ['tuckman', 'Tuckman 5 stages + Groupthink pros/cons'],
    20: ['evolution', 'Evolution: Trait → Behavioral → Contingency']
  };

  window.getQuestionVisual = function (qNum) {
    const entry = MAP[qNum] || ['posdc', 'Core visual framework'];
    const fn = TEMPLATES[entry[0]] || TEMPLATES.posdc;
    return { svg: fn(), caption: entry[1] };
  };
})();
