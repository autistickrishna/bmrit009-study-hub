// BMRIT009 — Principle of Management (Jharkhand Rai University, Dec 2026 Practice Set)
// Complete structured curriculum: First Principles, Systems Thinking, Units I–II, Q1–Q20, Case Lab

window.STUDY_DATA = {
  course: {
    code: 'BMRIT009',
    title: 'Principle of Management',
    program: 'BMRIT · Semester I',
    university: 'Jharkhand Rai University, Ranchi',
    totalMarks: 250,
    totalQuestions: 20
  },

  vcGuides: {
    home: {
      time: '3 min opener',
      say: '“Management isn’t memorizing boring business words. It solves one real problem: how do you get a group of humans with limited time and money to hit a shared goal without chaos? Unit I builds the machine; Unit II leads the people inside it.”',
      ask: 'Ask her: “Imagine you’re running a hospital radiology department with 10 people and 1 CT scanner. What are the first 3 things you’d need to set up so everyone isn’t bumping into each other?”'
    },
    'unit-1': {
      time: '12–15 min',
      say: '“Remember the 5-gear loop: Plan what to do → Organize roles & structure → Staff the right people → Decide wisely when forks appear → Control by measuring & fixing gaps. Stress management keeps the humans inside those gears from burning out.”',
      ask: 'Ask her: “What’s the difference between a formal hospital org chart and the WhatsApp/chai-break group that actually shares news faster?”'
    },
    'unit-2': {
      time: '10–12 min',
      say: '“Unit II is all about humans in motion: teams grow through 5 predictable stages (Forming → Storming → Norming → Performing → Adjourning), and great leaders don’t use one style forever — they adapt to the team’s readiness!”',
      ask: 'Ask her: “Should you lead a brand-new panicked intern the exact same way you lead a 10-year senior radiographer? Why not?”'
    }
  },

  firstPrinciples: [
    {
      id: 'FP-1',
      title: 'Goals Exceed One Person’s Effort',
      desc: 'Whenever an objective is too big for one human (like running a hospital or imaging wing), you must coordinate time, money, equipment, and people systematically — that coordination is Management.',
      breaks: 'Duplicated work, missed deadlines, wasted resources, total chaos.',
      units: 'Generates Unit I: Management, Planning, Organizing & Departmentation'
    },
    {
      id: 'FP-2',
      title: 'Plans Drift Unless Measured & Corrected',
      desc: 'Reality never follows a plan perfectly. Without staffing capable people, making rational decisions, and checking actual results against targets, every organization drifts off course.',
      breaks: 'Wrong hires, knee-jerk decisions, hidden failures, employee burnout.',
      units: 'Generates Unit I: Staffing, Decision-Making, Controlling & Stress Management'
    },
    {
      id: 'FP-3',
      title: 'People Are Not Robots — Groups & Context Matter',
      desc: 'Structure puts people in boxes, but real performance comes from human psychology: informal groups, team stages, motivation, and leaders who adapt their style to the situation.',
      breaks: 'Toxic conflict, micromanagement, passive teams, failed leadership.',
      units: 'Generates Unit II: Group Dynamics, Tuckman’s 5 Stages & Leadership Theories'
    }
  ],

  thinkingModels: [
    {
      name: 'First Principles',
      rule: 'Ask: “What real coordination problem does this function or theory solve?”',
      use: 'Start every 10-mark definition with the problem before textbook jargon.'
    },
    {
      name: 'Systems / Feedback Loop',
      rule: 'Inputs → Process → Output → Feedback (Control closes the loop back to Planning).',
      use: 'High marks in Q3, Q8, Q12 & Q13 — show how Planning and Controlling are twin blades.'
    },
    {
      name: 'Contrast Matrix',
      rule: 'Compare across clear dimensions (origin, purpose, authority, flexibility, example).',
      use: 'Essential for Q4 (Formal vs Informal), Q6 (Function vs Product) & Q20 (3 Leadership Theories).'
    },
    {
      name: 'Evolution Timeline',
      rule: 'See how theories upgraded what the previous theory missed.',
      use: 'Q20 gold: Trait (who they ARE) → Behavioral (what they DO) → Contingency (it DEPENDS on the situation).'
    },
    {
      name: '4-Box Long Answer Solver',
      rule: '1. Define + Visual → 2. Step-by-Step Process → 3. Merits/Limits or Comparison → 4. Clinical/Enterprise Example.',
      use: 'Universal structure for Q11, Q12, Q13, Q19 & Q20 (all 20-mark questions).'
    }
  ],

  courseOutcomes: [
    { code: 'CO1', text: 'Explain management, planning, organizing, staffing, decision-making, and controlling principles.', marks: 160 },
    { code: 'CO2', text: 'Assess leadership styles, theories, group dynamics, and teamwork for organizational effectiveness.', marks: 90 }
  ],

  units: [
    {
      id: 'unit-1',
      roman: 'I',
      co: 'CO1',
      title: 'Management, Planning, Organizing, Staffing, Controlling & Decision Making',
      subtitle: 'The complete management operating system: core functions, MBO, formal vs. informal orgs, span of control, departmentation, staffing, control techniques, decision-making & stress.',
      qRange: 'Q1–Q13 (160 Marks)',
      diagramId: 'mgmtloop',
      diagramCaption: 'The Management Loop: Planning sets the target, Organizing/Staffing/Directing execute it, and Controlling feeds back to improve the next plan.',
      lessons: [
        {
          title: '1. What Management Is, Nature, Scope & Core Functions',
          model: 'First Principles',
          body: `
            <p><strong>Management</strong> is the process of planning, organizing, staffing, directing, and controlling resources (people, money, machines, information) to achieve shared goals <strong>efficiently</strong> (minimal waste) and <strong>effectively</strong> (hitting the right target).</p>
            <p><strong>Nature of Management (6 Traits):</strong> Goal-oriented · Universal (hospitals, schools, firms) · Continuous process · Multi-dimensional (work, people, operations) · Dynamic (adapts to change) · Both <strong>Art</strong> (skill/practice) &amp; <strong>Science</strong> (principles/data).</p>
            <p><strong>5 Core Functions (POSDC — Acronym):</strong></p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Function</th><th>Plain Meaning</th><th>Hospital / Radiology Example</th></tr></thead>
                <tbody>
                  <tr><td><strong>P — Planning</strong></td><td>Deciding in advance what, how, when &amp; who.</td><td>Setting daily CT scan capacity &amp; emergency slot policy.</td></tr>
                  <tr><td><strong>O — Organizing</strong></td><td>Grouping tasks, assigning roles &amp; authority lines.</td><td>Separating X-ray, CT, MRI &amp; Reception units.</td></tr>
                  <tr><td><strong>S — Staffing</strong></td><td>Recruiting, training, placing &amp; appraising people.</td><td>Hiring licensed radiographers &amp; running radiation-safety training.</td></tr>
                  <tr><td><strong>D — Directing</strong></td><td>Leading, motivating &amp; communicating daily.</td><td>Guiding shift teams &amp; resolving urgent escalations.</td></tr>
                  <tr><td><strong>C — Controlling</strong></td><td>Measuring actual results vs. standards &amp; fixing gaps.</td><td>Auditing scan turnaround time &amp; repeat-exposure rates.</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Scope of Management:</strong> Production/Operations, Financial, Human Resource (HR), Marketing, Quality/Healthcare Operations, and IT/Data Management.</p>
          `
        },
        {
          title: '2. Management by Objectives (MBO) & Planning Process',
          model: 'Alignment Loop',
          body: `
            <p><strong>Management by Objectives (MBO)</strong> — popularized by Peter Drucker — is a system where managers and employees <strong>jointly set clear, measurable goals</strong>, agree on how success will be tracked, and review results together (instead of top-down blind orders).</p>
            <p><strong>4 Key MBO Steps:</strong> (1) Define overall org goals → (2) Jointly set individual <strong>SMART</strong> targets → (3) Monitor progress &amp; coach → (4) Evaluate performance &amp; reward/adjust.</p>
            <p><strong>Basic Planning Process (6 Steps):</strong></p>
            <ol>
              <li><strong>Set Objectives</strong> — Define clear, measurable targets.</li>
              <li><strong>Develop Premises</strong> — Check assumptions (budget, patient load, regulations).</li>
              <li><strong>Identify Alternatives</strong> — Brainstorm possible ways to reach the goal.</li>
              <li><strong>Evaluate Alternatives</strong> — Weigh cost, risk, speed, and resources.</li>
              <li><strong>Select &amp; Implement Plan</strong> — Choose the best option and assign timelines.</li>
              <li><strong>Follow-Up / Review</strong> — Track progress and adapt if conditions shift.</li>
            </ol>
          `
        },
        {
          title: '3. Organizing: Formal vs. Informal, Span of Control & Departmentation',
          model: 'Contrast Matrix',
          body: `
            <p><strong>Formal vs. Informal Organization (Q4 — HOT):</strong></p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Dimension</th><th>Formal Organization</th><th>Informal Organization</th></tr></thead>
                <tbody>
                  <tr><td><strong>Origin</strong></td><td>Deliberately created by management.</td><td>Spontaneously grows from friendships &amp; shared interests.</td></tr>
                  <tr><td><strong>Purpose</strong></td><td>Achieve official organizational goals.</td><td>Social belonging, emotional support &amp; quick chat.</td></tr>
                  <tr><td><strong>Structure / Rules</strong></td><td>Written org chart, rules, job descriptions.</td><td>Unwritten norms, peer trust, no formal chart.</td></tr>
                  <tr><td><strong>Authority &amp; Comm.</strong></td><td>Top-down hierarchy; official channels.</td><td>Peer influence; grapevine (faster, can spread rumors).</td></tr>
                  <tr><td><strong>Stability</strong></td><td>Stable and permanent until restructured.</td><td>Fluid; shifts as people join/leave.</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Span of Management (Span of Control — Q5):</strong> The number of subordinates a manager can effectively supervise directly. <em>Narrow span</em> = closer control, taller hierarchy. <em>Wide span</em> = leaner costs, faster decisions, less micromanagement.</p>
            <p><strong>Key Factors Affecting Span:</strong> Skill &amp; training of staff · Complexity/repetition of tasks · Manager’s competence · Clarity of SOPs/plans · Technology &amp; communication tools · Geographic dispersion.</p>
            <p><strong>Departmentation (Q6):</strong> Grouping related jobs into manageable units.</p>
            <ul>
              <li><strong>By Function:</strong> Groups by specialty (HR, Finance, Radiology, Nursing). <em>Pro:</em> Deep expertise &amp; efficiency. <em>Con:</em> Silos &amp; slow cross-team coordination.</li>
              <li><strong>By Product / Service:</strong> Groups around each product line or service (Cardiac Wing, Trauma Unit, Oncology, Dental). <em>Pro:</em> Clear accountability &amp; fast customer focus. <em>Con:</em> Duplicated staff/equipment &amp; higher cost.</li>
            </ul>
          `
        },
        {
          title: '4. Staffing, Controlling & Major Control Techniques',
          model: 'Feedback Loop',
          body: `
            <p><strong>Staffing (Q7, Q13):</strong> Placing the <strong>right person</strong> in the <strong>right job</strong> at the <strong>right time</strong>. Steps: Manpower Planning → Recruitment → Selection → Placement &amp; Orientation → Training &amp; Development → Performance Appraisal → Compensation &amp; Promotion.</p>
            <p><strong>Why Staffing Matters:</strong> Boosts productivity, reduces turnover/errors, builds future leaders, optimizes payroll cost, and raises employee morale.</p>
            <p><strong>Basic Control Process (4 Steps — Q8):</strong></p>
            <ol>
              <li><strong>Establish Standards</strong> — Define measurable benchmarks (e.g., X-ray report within 2 hours).</li>
              <li><strong>Measure Actual Performance</strong> — Collect real data (logs, audits, dashboards).</li>
              <li><strong>Compare Actual vs. Standard</strong> — Spot deviations (good or bad) &amp; judge tolerance.</li>
              <li><strong>Take Corrective Action</strong> — Fix root causes (retrain, adjust budget, update SOP, or revise target).</li>
            </ol>
            <p><strong>Major Control Techniques (Q13 — 20 Marks):</strong></p>
            <ul>
              <li><strong>Traditional:</strong> Budgeting (financial plans), Statistical reports, Personal observation, Break-even analysis, Standard costing.</li>
              <li><strong>Modern:</strong> <strong>PERT / CPM</strong> (project scheduling), Return on Investment (ROI), Ratio analysis, Management Audit, <strong>Balanced Scorecard</strong> &amp; MIS Dashboards.</li>
            </ul>
          `
        },
        {
          title: '5. Decision-Making & Employee Stress Management',
          model: 'Step Pipeline',
          body: `
            <p><strong>Decision-Making Process (6 Steps — Q9):</strong> (1) Identify the problem → (2) Diagnose causes &amp; gather facts → (3) Generate alternatives → (4) Evaluate pros/cons, cost &amp; risk → (5) Select &amp; implement the best choice → (6) Monitor outcome &amp; learn.</p>
            <p><strong>Stress Management (Q10):</strong> Stress is the physical/mental strain when workplace demands exceed perceived coping capacity. Chronic stress causes burnout, errors, absenteeism, and turnover.</p>
            <div class="grid-2" style="margin-top:10px;">
              <div class="card" style="padding:14px;">
                <span class="fp-tag">Individual Techniques</span>
                <p style="margin:0; font-size:13.5px;">Time management &amp; prioritization · Deep breathing / meditation · Regular exercise &amp; sleep · Setting healthy boundaries · Seeking social/peer support.</p>
              </div>
              <div class="card" style="padding:14px;">
                <span class="fp-tag">Organizational Techniques</span>
                <p style="margin:0; font-size:13.5px;">Fair workload &amp; shift rotation · Clear job roles (zero ambiguity) · Employee counseling / wellness programs · Supportive supervision · Recognition &amp; open communication.</p>
              </div>
            </div>
          `
        }
      ]
    },
    {
      id: 'unit-2',
      roman: 'II',
      co: 'CO2',
      title: 'Group Dynamics & Leadership',
      subtitle: 'Formal vs. informal groups, Tuckman’s 5 stages, group decision-making merits/demerits, leadership styles & Trait / Behavioral / Contingency theories.',
      qRange: 'Q14–Q20 (90 Marks)',
      diagramId: 'tuckman',
      diagramCaption: 'Tuckman’s 5 Stages of Group Development: Teams move from polite uncertainty (Forming) through healthy friction (Storming) into peak output (Performing).',
      lessons: [
        {
          title: '1. Group Dynamics: Formal vs. Informal Groups',
          model: 'Social System',
          body: `
            <p><strong>Group Dynamics</strong> (coined by Kurt Lewin) is the study of the psychological forces, interactions, roles, norms, and cohesion operating <strong>within</strong> and <strong>between</strong> groups.</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Feature</th><th>Formal Group</th><th>Informal Group</th></tr></thead>
                <tbody>
                  <tr><td><strong>Created By</strong></td><td>Management / organization.</td><td>Members themselves (shared interests/friendship).</td></tr>
                  <tr><td><strong>Goal</strong></td><td>Achieve official task/work target.</td><td>Social satisfaction, support, quick info sharing.</td></tr>
                  <tr><td><strong>Examples</strong></td><td>CT Shift Team, Infection Control Committee.</td><td>Lunch group, study circle, hobby club.</td></tr>
                  <tr><td><strong>Leadership</strong></td><td>Appointed manager / supervisor.</td><td>Emergent peer leader (influence, not title).</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          title: '2. Tuckman’s 5 Stages of Group Development & Group Decision-Making',
          model: 'Stage Progression',
          body: `
            <ol>
              <li><strong>Forming (Orientation):</strong> Members meet, stay polite, feel uncertain; high dependence on leader for clear goals.</li>
              <li><strong>Storming (Conflict):</strong> Egos, roles, and opinions clash; frustration rises. Healthy resolution unlocks trust.</li>
              <li><strong>Norming (Cohesion):</strong> Rules, trust, and roles settle; team spirit and cooperation grow strong.</li>
              <li><strong>Performing (Peak Output):</strong> Mature, self-directed team solves problems smoothly and hits high goals.</li>
              <li><strong>Adjourning (Closure):</strong> Task ends; team wraps up, celebrates achievements, and disbands.</li>
            </ol>
            <div class="grid-2" style="margin-top:12px;">
              <div class="card" style="padding:14px; border-left:4px solid var(--success);">
                <h3 style="color:var(--success); margin-bottom:6px;">Merits of Group Decision-Making</h3>
                <p style="margin:0; font-size:13.5px;">More knowledge &amp; diverse ideas · Higher acceptance &amp; buy-in · Better creativity &amp; error-checking · Shared responsibility reduces individual blind spots.</p>
              </div>
              <div class="card" style="padding:14px; border-left:4px solid var(--danger);">
                <h3 style="color:var(--danger); margin-bottom:6px;">Demerits of Group Decision-Making</h3>
                <p style="margin:0; font-size:13.5px;">Slower &amp; time-consuming · <strong>Groupthink</strong> (pressure to agree suppresses dissent) · Domination by loud voices · Diffused accountability (“everyone’s job = nobody’s job”) · Costly compromise.</p>
              </div>
            </div>
          `
        },
        {
          title: '3. Three Main Leadership Styles (Kurt Lewin)',
          model: 'Control Axis',
          body: `
            <div class="table-wrap">
              <table>
                <thead><tr><th>Style</th><th>How It Works</th><th>Best Used When</th><th>Risk / Downside</th></tr></thead>
                <tbody>
                  <tr><td><strong>Autocratic</strong> (Authoritarian)</td><td>Leader decides alone; strict commands, tight control.</td><td><strong>Emergencies</strong>, trauma codes, unskilled/crisis situations needing instant action.</td><td>Low morale, fear, kills creativity &amp; ownership.</td></tr>
                  <tr><td><strong>Democratic</strong> (Participative)</td><td>Leader involves team in ideas &amp; votes, then guides final call.</td><td>Most hospital/team projects, quality improvement, policy planning.</td><td>Slower during acute time-critical emergencies.</td></tr>
                  <tr><td><strong>Laissez-Faire</strong> (Free-Rein)</td><td>Minimal interference; team decides &amp; runs itself.</td><td>Highly skilled, self-motivated experts (senior consultants, researchers).</td><td>Chaos &amp; missed targets if staff lack skill/clarity.</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          title: '4. Leadership Theories: Trait, Behavioral, Contingency & Hersey-Blanchard',
          model: 'Evolution Timeline',
          body: `
            <p>See the exact evolution across decades (Q17, Q18, Q20):</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Theory Family</th><th>Core Question</th><th>Key Idea &amp; Example</th><th>Limitation</th></tr></thead>
                <tbody>
                  <tr><td><strong>Trait Theory</strong> (Q17)</td><td><em>What IS a leader like?</em></td><td>Leaders possess inborn/stable traits: intelligence, confidence, integrity, drive, communication (e.g., Nightingale / iconic crisis figures).</td><td>Ignores training, follower needs &amp; situation — many people with traits don’t lead well.</td></tr>
                  <tr><td><strong>Behavioral Theory</strong></td><td><em>What DOES a leader do?</em></td><td>Leadership can be <strong>learned</strong> via actions: <em>Task-oriented</em> (deadlines, rules) vs. <em>People-oriented</em> (trust, support). E.g., Ohio State / Managerial Grid (9,9 Team Leader).</td><td>One “best behavior” still fails when context changes (crisis vs. routine).</td></tr>
                  <tr><td><strong>Contingency / Situational</strong> (Q18, Q20)</td><td><em>What does THIS situation need?</em></td><td>No single best style — effectiveness depends on follower readiness, task clarity &amp; environment (Fiedler, Hersey-Blanchard).</td><td>More complex to apply; requires diagnostic flexibility.</td></tr>
                </tbody>
              </table>
            </div>
            <div class="callout good">
              <strong>Hersey &amp; Blanchard’s Situational Leadership (Q18 — HOT Favorite!)</strong>
              Match your style to the follower’s <strong>Readiness / Maturity (Ability + Willingness)</strong> across 4 quadrants:<br/>
              <strong>S1 · Telling</strong> (High Task, Low Support) → for <em>R1</em> (unable &amp; unwilling/insecure new intern).<br/>
              <strong>S2 · Selling / Coaching</strong> (High Task, High Support) → for <em>R2</em> (unable but willing learner).<br/>
              <strong>S3 · Participating</strong> (Low Task, High Support) → for <em>R3</em> (able but hesitant/lacking confidence).<br/>
              <strong>S4 · Delegating</strong> (Low Task, Low Support) → for <em>R4</em> (able &amp; confident senior expert).
            </div>
          `
        }
      ]
    }
  ],

  questions: [
    // UNIT I — Section A (10m)
    { n: 1, unit: 1, co: 'CO1', marks: 10, btl: 'LOT', q: 'Define Management and list its core functions.', trigger: 'Coordinate resources → POSDC (Plan, Organize, Staff, Direct, Control).', pts: ['Getting goals achieved through/with people efficiently & effectively.', '5 core functions: Planning, Organizing, Staffing, Directing, Controlling.', 'Include 1 short hospital/radiology example linking all 5 functions.'] },
    { n: 2, unit: 1, co: 'CO1', marks: 10, btl: 'LOT', q: 'Explain the concept of Management by Objectives (MBO).', trigger: 'Peter Drucker: Jointly set SMART goals → Track → Review together.', pts: ['Managers & employees collaboratively define measurable objectives.', '4 steps: Org goals → Joint SMART targets → Coaching/tracking → Review & reward.', 'Pros: clarity & ownership. Limit: excessive paperwork or short-term focus.'] },
    { n: 3, unit: 1, co: 'CO1', marks: 10, btl: 'LOT', q: 'What is Planning? State the basic steps in the planning process.', trigger: 'Deciding ahead → 6 steps from Objectives to Follow-Up.', pts: ['Planning = deciding in advance what, how, when & by whom to act.', 'Steps: Set objectives → Premises/assumptions → Alternatives → Evaluate → Select & implement → Follow-up.', 'Bridges gap between where we are and where we want to go.'] },
    { n: 4, unit: 1, co: 'CO1', marks: 10, btl: 'HOT', q: 'Differentiate between Formal and Informal organizations.', trigger: 'Created vs Spontaneous · Chart vs Friendship · Official vs Grapevine.', pts: ['Origin: deliberately built by management vs. grows naturally from friendships.', 'Purpose: official goals vs. social/emotional support.', 'Structure & comms: written hierarchy/rules vs. unwritten norms/grapevine.'] },
    { n: 5, unit: 1, co: 'CO1', marks: 10, btl: 'LOT', q: 'Define Span of Management (Span of Control) and list the factors affecting it.', trigger: 'How many direct reports? Wide vs Narrow + 6 key factors.', pts: ['Number of subordinates a manager can effectively supervise directly.', 'Narrow span = tight control/tall chain; Wide span = lower cost/faster autonomy.', 'Factors: staff skill, task complexity, manager ability, SOP clarity, tech/comms, location.'] },
    { n: 6, unit: 1, co: 'CO1', marks: 10, btl: 'LOT', q: 'What is Departmentation? Explain Departmentation by Function and Departmentation by Product.', trigger: 'Group jobs cleanly: Specialty (Function) vs Service Line (Product).', pts: ['Departmentation = grouping related tasks/jobs into logical units.', 'By Function: HR, Finance, Radiology (deep skill, risk of silos).', 'By Product/Service: Cardiac, Trauma, Oncology (clear ownership, higher cost/duplication).'] },
    { n: 7, unit: 1, co: 'CO1', marks: 10, btl: 'LOT', q: 'Define Staffing and state its importance in an organization.', trigger: 'Right person · Right job · Right time.', pts: ['Finding, selecting, training, placing, appraising & retaining capable people.', 'Importance: higher productivity, fewer errors, lower turnover, leadership pipeline, better morale.', 'Turns an empty org chart into a living high-performing team.'] },
    { n: 8, unit: 1, co: 'CO1', marks: 10, btl: 'LOT', q: 'Describe the steps involved in the basic Control Process.', trigger: '4-Step Feedback Loop: Standard → Measure → Compare → Correct.', pts: ['1. Set clear measurable standards/benchmarks.', '2. Measure actual performance via logs/data/audits.', '3. Compare actual vs. standard to spot deviations.', '4. Take corrective action (fix root cause or revise standard).'] },
    { n: 9, unit: 1, co: 'CO1', marks: 10, btl: 'LOT', q: 'Explain the steps involved in the Decision-Making process.', trigger: '6 rational steps: Problem → Causes → Options → Weigh → Act → Review.', pts: ['Identify & define the real problem accurately.', 'Gather data & diagnose root causes.', 'Generate & evaluate alternatives (cost, risk, ethics, speed).', 'Select & implement best option, then monitor results.'] },
    { n: 10, unit: 1, co: 'CO1', marks: 10, btl: 'LOT', q: 'What is Stress Management? State common techniques to manage employee stress.', trigger: 'Demands > Coping → Individual + Organizational techniques.', pts: ['Managing physical/mental strain caused by excessive demands or uncertainty.', 'Individual: time management, breathing/meditation, exercise/sleep, boundaries, support.', 'Organizational: fair shifts/workload, clear roles, counseling, open comms, recognition.'] },

    // UNIT I — Section B (20m)
    { n: 11, unit: 1, co: 'CO1', marks: 20, btl: 'LOT', q: 'Explain the nature, scope, and key functions of management in detail.', trigger: 'Define → 6 Nature Traits → 6 Scope Areas → POSDC Loop.', pts: ['Define efficiency vs. effectiveness with resource coordination.', 'Nature: goal-oriented, universal, continuous, dynamic, multi-dimensional, art & science.', 'Scope: operations, finance, HR, marketing, quality/healthcare, IT.', 'Detail all 5 POSDC functions with concrete hospital examples.'] },
    { n: 12, unit: 1, co: 'CO1', marks: 20, btl: 'HOT', q: 'Describe the complete process of Planning and Organizing in an enterprise.', trigger: 'Twin foundations: 6-step Planning → 5-step Organizing + Span/Dept.', pts: ['Planning: 6 complete steps + why it reduces uncertainty & sets standards.', 'Organizing: identify work → group (departmentation) → assign roles → delegate authority → coordinate.', 'Evaluate trade-offs: Function vs. Product, Narrow vs. Wide span, Formal vs. Informal dynamics.', 'Show how Planning & Organizing link inside a real enterprise/hospital example.'] },
    { n: 13, unit: 1, co: 'CO1', marks: 20, btl: 'HOT', q: 'Explain the Staffing and Controlling processes along with major control techniques.', trigger: 'People pipeline (7 steps) + 4-step Control + Traditional vs Modern tools.', pts: ['Staffing cycle: manpower planning → recruit → select → orient → train → appraise → reward.', 'Control cycle: standards → measure → compare → corrective action (closes loop to Planning).', 'Traditional techniques: budgets, statistical reports, break-even, personal observation.', 'Modern techniques: PERT/CPM, ROI, ratio analysis, management audit, Balanced Scorecard, MIS.'] },

    // UNIT II — Section A (10m)
    { n: 14, unit: 2, co: 'CO2', marks: 10, btl: 'LOT', q: 'Define Group Dynamics. Distinguish between Formal and Informal groups.', trigger: 'Kurt Lewin: forces inside groups · Task-built vs Friendship-built.', pts: ['Study of interactions, norms, roles, cohesion & forces inside/between groups.', 'Formal: created by management for work targets (appointed leader, rules).', 'Informal: formed spontaneously by members for social needs (emergent leader, norms).'] },
    { n: 15, unit: 2, co: 'CO2', marks: 10, btl: 'LOT', q: 'List and describe the five stages of Group Development.', trigger: 'Tuckman: Forming → Storming → Norming → Performing → Adjourning.', pts: ['Forming: polite orientation, unclear roles, leader-dependent.', 'Storming: healthy friction, competing ideas & ego clashes.', 'Norming: shared rules, trust & team cohesion settle.', 'Performing: peak autonomy & output. Adjourning: wrap-up & closure.'] },
    { n: 16, unit: 2, co: 'CO2', marks: 10, btl: 'LOT', q: 'Explain three main Leadership Styles (Autocratic, Democratic, Laissez-Faire).', trigger: 'Control spectrum: Leader-only vs Shared vs Team-self-run.', pts: ['Autocratic: tight control, fast crisis decisions; risks low morale/fear.', 'Democratic: participative input & buy-in; slower in emergencies.', 'Laissez-Faire: free-rein autonomy for experts; risks drift with weak staff.'] },
    { n: 17, unit: 2, co: 'CO2', marks: 10, btl: 'LOT', q: 'Explain the Trait Theory of Leadership.', trigger: 'Focuses on who the leader IS (traits) — plus its big limit.', pts: ['Early theory assuming great leaders share stable traits (intelligence, confidence, integrity, drive).', 'Strength: highlights desirable qualities for screening/self-growth.', 'Limitation: ignores training, follower needs & changing situations (traits ≠ guaranteed success).'] },
    { n: 18, unit: 2, co: 'CO2', marks: 10, btl: 'HOT', q: 'Describe Hersey and Blanchard’s Situational Leadership Theory.', trigger: 'Match style (S1–S4) to follower readiness (R1–R4).', pts: ['No single best style — adapt Task vs. Relationship behavior to follower readiness.', 'S1 Telling (R1: low skill/low confidence) · S2 Selling (R2: low skill/willing).', 'S3 Participating (R3: high skill/hesitant) · S4 Delegating (R4: high skill/confident).'] },

    // UNIT II — Section B (20m)
    { n: 19, unit: 2, co: 'CO2', marks: 20, btl: 'HOT', q: 'Explain the stages of group development and discuss the merits and demerits of group decision making.', trigger: 'Tuckman 5 stages + Balanced Pros/Cons + Groupthink warning.', pts: ['Walk all 5 Tuckman stages with what the leader must do at each stage.', 'Merits: diverse ideas, creativity, higher buy-in, error-checking, shared insight.', 'Demerits: slower speed, Groupthink, loud-voice dominance, diffused responsibility.', 'Conclude when to use group decisions vs. solo crisis calls (balance with devil’s advocate).'] },
    { n: 20, unit: 2, co: 'CO2', marks: 20, btl: 'HOT', q: 'Compare Trait Theories, Behavioral Theories, and Contingency Theories of Leadership with simple examples.', trigger: 'Evolution: Who they ARE → What they DO → It DEPENDS on context.', pts: ['Trait Theory: innate traits (confidence, integrity) — ignores context.', 'Behavioral Theory: learnable task vs. people actions (Ohio State / Managerial Grid).', 'Contingency/Situational: matches style to readiness & context (Fiedler, Hersey-Blanchard).', 'Include crisp side-by-side table, simple hospital/everyday examples & evaluation verdict.'] }
  ],

  caseLab: [
    {
      id: 'case-11',
      label: 'Q11 · Mgmt System',
      badge: 'Unit I · 20 Marks · LOT',
      title: 'Running a Growing Diagnostic Imaging Centre',
      prompt: 'A new diagnostic centre bought a CT and two X-ray machines, yet reports are delayed, shifts fight over rooms, and supplies run out weekly. Explain how the nature, scope, and 5 core functions (POSDC) of management fix the entire operation.',
      steps: [
        { label: 'Box 1 · Root Problem & Definition', content: 'Having machines isn’t enough — management coordinates people, money, and equipment to deliver fast, safe reports efficiently (low waste) and effectively (accurate/on-time).' },
        { label: 'Box 2 · Nature & Scope Applied', content: 'Show management is continuous, goal-oriented, universal, dynamic, and both Art & Science — spanning Operations, HR, Finance, Quality, and IT/RIS.' },
        { label: 'Box 3 · Run All 5 POSDC Functions', content: 'Plan scan schedules → Organize CT/X-ray/Reception roles → Staff licensed radiographers → Direct shifts clearly → Control via turnaround-time audits & stock reorder levels.' },
        { label: 'Box 4 · Outcome & Takeaway', content: 'Connected POSDC turns chaotic equipment into a reliable, patient-friendly diagnostic service with fewer delays and zero stock-outs.' }
      ]
    },
    {
      id: 'case-12',
      label: 'Q12 · Plan + Organize',
      badge: 'Unit I · 20 Marks · HOT',
      title: 'Launching a 24×7 Emergency Radiology Wing',
      prompt: 'A hospital board wants to launch a 24×7 emergency radiology wing within 90 days. Design and evaluate the complete Planning and Organizing process — including departmentation choice, span of control, and handling informal staff networks.',
      steps: [
        { label: 'Box 1 · 6-Step Planning Process', content: 'Objective (90-day 24×7 launch) → Premises (budget, ER load, AERB rules) → Alternatives (in-house vs. outsourced night shift) → Evaluate cost/risk → Choose & schedule → Follow-up checkpoints.' },
        { label: 'Box 2 · Organizing Structure', content: 'List all tasks → group via Product/Service departmentation (dedicated Emergency Wing for speed) vs. Functional link (shared Radiology QA) → assign clear roles & delegate shift authority.' },
        { label: 'Box 3 · Span of Control Evaluation', content: 'Use a narrower span for junior night-shift staff (high complexity/safety) and wider span for standardized daytime front-desk workflows.' },
        { label: 'Box 4 · Formal + Informal Alignment', content: 'Pair the formal org chart with respectful communication through informal peer networks to prevent rumors and build fast night-shift teamwork.' }
      ]
    },
    {
      id: 'case-13',
      label: 'Q13 · Staff + Control',
      badge: 'Unit I · 20 Marks · HOT',
      title: 'Fixing High Staff Errors & Budget Overruns',
      prompt: 'A multi-specialty hospital faces rising repeat X-rays, high technician turnover, and unplanned consumable overspending. Design an integrated Staffing and Controlling system using both traditional and modern control techniques.',
      steps: [
        { label: 'Box 1 · Staffing Pipeline Fix', content: 'Forecast workload → structured recruitment & practical skill tests → orientation & radiation-safety training → fair appraisal, growth paths & stress support to cut turnover.' },
        { label: 'Box 2 · 4-Step Control Loop', content: 'Set standards (repeat rate < 5%, budget cap) → Measure via RIS logs & inventory → Compare actual vs. target monthly → Take corrective action (retrain or fix vendor contract).' },
        { label: 'Box 3 · Traditional Control Tools', content: 'Monthly departmental budgets, statistical repeat-rate reports, direct supervisor observation, and break-even analysis on equipment.' },
        { label: 'Box 4 · Modern Control Tools', content: 'PERT/CPM for upgrade projects, Balanced Scorecard (quality + cost + staff + patient), ROI tracking, and real-time MIS dashboards.' }
      ]
    },
    {
      id: 'case-19',
      label: 'Q19 · Team & Decisions',
      badge: 'Unit II · 20 Marks · HOT',
      title: 'Newly Formed Quality Committee Stuck in Conflict',
      prompt: 'A newly formed hospital quality committee started politely, then broke into loud arguments over scheduling changes — and two quiet junior techs stopped speaking up. Apply Tuckman’s 5 stages and evaluate group decision-making merits/demerits.',
      steps: [
        { label: 'Box 1 · Diagnose the Stage', content: 'The team moved from Forming (polite start) into Storming (ego & opinion clash). This is normal — NOT failure — if guided skillfully into Norming.' },
        { label: 'Box 2 · Guide Across Remaining Stages', content: 'Set fair ground rules (Norming) → reach autonomous problem-solving (Performing) → review wins & wrap project smoothly (Adjourning).' },
        { label: 'Box 3 · Merits vs. Demerits', content: 'Merits: richer ideas, cross-shift buy-in, error checks. Demerits: slower calls, loud-voice dominance, Groupthink silencing the two quiet techs, diffused ownership.' },
        { label: 'Box 4 · Practical Fix', content: 'Use anonymous idea cards / round-robin speaking + assign one owner per action item + appoint a devil’s advocate to defeat Groupthink.' }
      ]
    },
    {
      id: 'case-20',
      label: 'Q20 · Leadership Clash',
      badge: 'Unit II · 20 Marks · HOT',
      title: 'Same Leader, Three Very Different Situations',
      prompt: 'A senior supervisor leads (A) a brand-new panicked intern during a contrast emergency, (B) a skilled team designing a workflow upgrade, and (C) a veteran consultant group running research. Compare Trait, Behavioral, and Contingency theories to explain what works.',
      steps: [
        { label: 'Box 1 · Trait Theory Check', content: 'Focuses on who the leader IS (calmness, confidence, integrity). Useful baseline, but cannot explain why the exact same leader fails when using one rigid style across A, B & C.' },
        { label: 'Box 2 · Behavioral Theory Check', content: 'Focuses on what the leader DOES — task-oriented (clear instructions) vs. people-oriented (support & trust). Better because behaviors can be trained, yet still lacks context matching.' },
        { label: 'Box 3 · Contingency / Situational Match', content: 'Case A (intern/crisis) → S1 Telling (High Task, Autocratic). Case B (skilled upgrade) → S3 Participating / Democratic. Case C (veteran experts) → S4 Delegating / Laissez-Faire.' },
        { label: 'Box 4 · Evaluation Verdict', content: 'Trait builds credibility, Behavioral trains skills, and Contingency wins real-world results by adapting leadership to follower readiness & urgency.' }
      ]
    }
  ]
};
