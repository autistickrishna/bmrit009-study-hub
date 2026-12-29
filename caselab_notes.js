// Complete ergonomic enrichment for all 5 scenarios in the BMRIT009 20-Mark Case Lab (Q11, Q12, Q13, Q19, Q20)

window.CASELAB_NOTES = {
  'case-11': {
    visualQ: 11,
    principles: ['Efficiency vs Effectiveness', 'POSDC Loop', 'Resource Coordination', 'Continuous Process'],
    lawRef: 'Nature (6 Traits) · Scope (6 Areas) · 5 Core Functions (POSDC)',
    vcSay: '“Ask her: if you dump ₹5 crore of CT machines in a room with zero management, what happens? Delays, fights, empty stock. POSDC turns equipment into a smooth hospital.”',
    rubric: [
      '4 marks — Define management (efficiently + effectively) tied to the chaos',
      '5 marks — Explain Nature (6 traits incl. Art & Science)',
      '4 marks — Outline Scope across Ops, HR, Finance, Quality, IT',
      '7 marks — Apply all 5 POSDC functions directly to the diagnostic centre'
    ],
    modelAnswer: `1. Diagnosis & Definition:
Equipment alone does not produce timely healthcare. Management is the process of planning, organizing, staffing, directing, and controlling resources (people, money, machines, information) to achieve goals efficiently (minimal waste) and effectively (accurate, on-time reports).

2. Nature & Scope Applied:
• Nature: Goal-oriented (faster patient reporting), Universal (applies to hospitals like factories), Continuous (daily shift loop), Multi-dimensional (work, people, operations), Dynamic (adapts to sudden ER surges), and both Art (leadership skill) & Science (data, SOPs, turnaround metrics).
• Scope: Operations (scan workflow), HR (shift scheduling & training), Finance (consumable budgeting), Quality (repeat-rate audits), and IT/RIS (digital reporting queues).

3. Applying All 5 POSDC Functions:
• Planning: Set scan slots, emergency buffer policy, and weekly stock reorder points.
• Organizing: Group CT, X-ray, Reception, and Billing roles cleanly with clear room ownership.
• Staffing: Hire licensed radiographers, orient them on SOPs, and schedule balanced shifts.
• Directing: Lead morning huddles, motivate staff, and resolve urgent handoff bottlenecks.
• Controlling: Track daily report turnaround time, room utilization, and film/contrast inventory vs. target — correcting deviations immediately.

Conclusion: Connecting all five POSDC functions transforms idle machines and stressed staff into a reliable, patient-centered imaging service.`
  },

  'case-12': {
    visualQ: 12,
    principles: ['6-Step Planning', 'Departmentation', 'Span of Control', 'Formal + Informal Balance'],
    lawRef: 'Planning Blueprint → Organizing Structure → Authority & Delegation',
    vcSay: '“Walk through it like launching a startup inside a hospital: Plan first (blueprint), Organize second (rooms, bosses, night-shift span), and respect the informal group so rumors don’t wreck morale.”',
    rubric: [
      '5 marks — Full 6-step Planning process for the 90-day 24×7 launch',
      '5 marks — 5-step Organizing process + clear delegation',
      '5 marks — Evaluate Function vs. Product departmentation + Span of Control',
      '5 marks — Explain working alongside informal staff networks cleanly'
    ],
    modelAnswer: `1. Complete 6-Step Planning Process (90-Day Launch):
• Step 1 — Set Objectives: Launch a fully compliant, 24×7 emergency radiology wing in 90 days with <30-min ER report turnaround.
• Step 2 — Develop Premises: Assess budget, expected night ER volume, AERB radiation rules, and available space.
• Step 3 — Identify Alternatives: In-house night team vs. teleradiology night reporting vs. hybrid model.
• Step 4 — Evaluate Alternatives: Weigh cost, diagnostic speed, legal compliance, and staff fatigue risk.
• Step 5 — Select & Implement: Choose hybrid model with dated milestones (installation, hiring, mock drills).
• Step 6 — Follow-Up Review: Bi-weekly readiness audits adjusting schedules if vendor delays occur.

2. Organizing Structure (5 Steps):
Identify all tasks (scanning, reporting, contrast prep, radiation QA, billing) → Group into units → Assign clear duties → Delegate matching shift authority → Coordinate across ER, ICU, and Ward teams.

3. Evaluating Structural Trade-Offs:
• Departmentation: Use Product/Service grouping (dedicated Emergency Radiology Wing) for fast trauma response, while linking back to Functional Radiology QA for consistent training & standards.
• Span of Control: Keep a narrower span for junior night-shift staff handling high-acuity cases (close safety oversight), and a wider span for standardized daytime reception workflows.

4. Aligning Formal & Informal Organizations:
While the formal org chart defines authority and SOPs, smart managers engage informal peer groups openly (briefings, feedback loops) to prevent grapevine rumors and build strong night-shift camaraderie.`
  },

  'case-13': {
    visualQ: 13,
    principles: ['Staffing Pipeline', '4-Step Control Loop', 'Traditional Tools', 'Modern Tools'],
    lawRef: '7-Step Staffing Cycle · Feedback Control · PERT/CPM & Balanced Scorecard',
    vcSay: '“Remind her of the one trap: Q13 explicitly asks for MAJOR CONTROL TECHNIQUES — always name both Traditional AND Modern tools!”',
    rubric: [
      '6 marks — Full 7-step Staffing fix for repeat errors & turnover',
      '5 marks — Complete 4-step Control loop (Standard → Measure → Compare → Correct)',
      '4 marks — Traditional control tools (budgets, stats, break-even, observation)',
      '5 marks — Modern control tools (PERT/CPM, Balanced Scorecard, ROI, MIS)'
    ],
    modelAnswer: `1. Fixing People First — The 7-Step Staffing Process:
• Manpower Planning: Forecast scan volume accurately to eliminate chronic understaffing.
• Recruitment & Selection: Hire licensed candidates using practical positioning & safety skill tests.
• Orientation & Training: Run structured onboarding plus refresher workshops to cut repeat X-rays.
• Appraisal, Compensation & Retention: Fair KPI reviews, growth paths, shift balance, and stress support to stop high turnover.

2. The 4-Step Control Feedback Loop:
• Establish Standards: Repeat-exposure rate < 5%, consumable variance within ±3%, staff turnover < 10%.
• Measure Actual Performance: Pull monthly RIS repeat logs, stock registers, and exit interviews.
• Compare Actual vs. Standard: Spot exact shifts or consumables driving deviations.
• Take Corrective Action: Retrain on specific positioning errors, tighten reorder controls, and revise unrealistic workloads (feeding back into Planning).

3. Major Control Techniques Applied:
• Traditional Techniques: Departmental Budgets (cap consumable spend), Statistical Reports (repeat-rate trends), Personal Observation (floor QA checks), Break-Even Analysis (scan utilization vs. cost).
• Modern Techniques: Balanced Scorecard (tracking Quality, Cost, Staff & Patient Satisfaction together), PERT/CPM (equipment/process upgrade timelines), ROI & Ratio Analysis, Management Audits, and real-time MIS Dashboards.

Conclusion: Staffing builds capability; Controlling protects standards — together they cut repeat errors, control costs, and stabilize the team.`
  },

  'case-19': {
    visualQ: 19,
    principles: ['Tuckman’s 5 Stages', 'Group Decision Merits', 'Groupthink Risk', 'Inclusive Facilitation'],
    lawRef: 'Forming → Storming → Norming → Performing → Adjourning',
    vcSay: '“Normalize the drama! Tell her: when a new committee starts arguing, that’s Storming — it doesn’t mean the team is broken, it means they’re finally being honest.”',
    rubric: [
      '6 marks — Diagnose Storming & walk all 5 Tuckman stages accurately',
      '5 marks — Evaluate Merits of group decision-making clearly',
      '5 marks — Evaluate Demerits (must explicitly mention Groupthink!)',
      '4 marks — Practical facilitation fixes (quiet techs, ownership, devil’s advocate)'
    ],
    modelAnswer: `1. Diagnosing the Team Using Tuckman’s 5 Stages:
• Forming: Initial polite phase with unclear roles and high leader dependence.
• Storming (CURRENT STAGE): Healthy friction over schedules, egos, and competing opinions. Conflict here is normal — left unmanaged, it silences quieter voices.
• Norming (Next Target): Establish fair ground rules, listening norms, and mutual respect.
• Performing: Mature, self-directed team solving scheduling problems collaboratively.
• Adjourning: Review quality improvements achieved, recognize effort, and close smoothly.

2. Evaluating Group Decision-Making:
• Merits: Pools cross-shift knowledge & diverse perspectives; boosts creativity and error detection; generates stronger buy-in for final scheduling changes; spreads insight across departments.
• Demerits: Slower and time-consuming; Groupthink (social pressure pushing silent agreement to avoid conflict); loud-voice dominance silencing junior technicians; costly compromises; diffused accountability (“everyone’s decision = nobody’s fault”).

3. Concrete Action Plan to Move Into Norming & Performing:
Use structured round-robin speaking or anonymous idea cards so junior techs contribute freely; appoint one rotating “devil’s advocate” to challenge easy consensus and defeat Groupthink; assign a single named owner and deadline to every approved action item; and reserve solo leader decisions strictly for acute emergencies.`
  },

  'case-20': {
    visualQ: 20,
    principles: ['Trait Theory', 'Behavioral Theory', 'Contingency / Situational', 'Hersey-Blanchard S1–S4'],
    lawRef: 'Evolution: Who You ARE → What You DO → What THIS Moment Needs',
    vcSay: '“This scenario makes leadership theories instantly click: nobody uses the same voice with a panicked intern in an ER crisis as they do with senior research doctors.”',
    rubric: [
      '5 marks — Explain Trait Theory + example + why it falls short here',
      '5 marks — Explain Behavioral Theory (Task vs People) + trainable strength',
      '6 marks — Match Contingency / Hersey-Blanchard S1–S4 cleanly to Cases A, B & C',
      '4 marks — Balanced evaluation verdict combining all 3 theory families'
    ],
    modelAnswer: `1. Trait Theory (“Who the Leader IS”):
Assumes effective leaders possess stable qualities such as calmness, confidence, integrity, intelligence, and communication. It helps establish credibility across Cases A, B, and C, yet fails to explain why the exact same leader succeeds in one room and struggles in another — because it ignores training, follower readiness, and urgency.

2. Behavioral Theory (“What the Leader DOES”):
Shifts focus to learnable actions: Task-oriented behavior (clear rules, deadlines, roles) vs. People-oriented behavior (trust, empathy, support), e.g., Managerial Grid (9,9 Team Leader). Strength: leadership can be trained. Limit: still treats one “ideal style” as universally best regardless of crisis vs. routine context.

3. Contingency / Situational Theories (“It DEPENDS on Context”):
Using Hersey & Blanchard’s Situational Leadership (matching Task + Support to Follower Readiness R1–R4):
• Case A (Panicked new intern in contrast emergency — R1): Use S1 Telling / Autocratic (High Task, Low Support) — crisp, direct life-saving commands.
• Case B (Skilled team redesigning workflow — R3): Use S3 Participating / Democratic (Low Task, High Support) — invite input, build ownership & commitment.
• Case C (Veteran consultants running research — R4): Use S4 Delegating / Laissez-Faire (Low Task, Low Support) — grant full autonomy and remove obstacles.

4. Evaluation Verdict:
Trait builds personal credibility, Behavioral provides trainable leadership habits, and Contingency/Situational delivers the highest real-world effectiveness by adapting style to both follower readiness and task urgency.`
  }
};
