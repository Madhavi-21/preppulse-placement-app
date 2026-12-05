import type { InterviewMode, InterviewPrompt } from '../types/placement';

export const INTERVIEW_MODE_META: Record<
  InterviewMode,
  {
    label: string;
    shortLabel: string;
    description: string;
    structureName: string;
  }
> = {
  hr: {
    label: 'HR & Behavioral Round',
    shortLabel: 'HR & Behavioral',
    description:
      'Practice introductions, strengths/weaknesses, teamwork conflicts, relocation/shift readiness, and STAR stories.',
    structureName: 'STAR Method (Situation, Task, Action, Result)',
  },
  technical: {
    label: 'Technical & Project Defense',
    shortLabel: 'Tech & Project',
    description:
      'Defend your final-year/internship projects, architecture trade-offs, database choices, and debugging methodology.',
    structureName: 'Problem → Design & Trade-offs → Verification & Impact',
  },
  'gd-rapid': {
    label: 'GD & Rapid-Response Drills',
    shortLabel: 'GD / Rapid-Fire',
    description:
      'Deliver crisp, balanced arguments under a countdown timer for Group Discussions and rapid HR/panel turns.',
    structureName: 'Clear Stance → 2 Supporting Points → Counterpoint & Wrap-up',
  },
};

export const INTERVIEW_PROMPTS: InterviewPrompt[] = [
  // ==================== HR & BEHAVIORAL ====================
  {
    id: 'int-hr-1',
    mode: 'hr',
    category: 'Opening Pitch',
    companyStyle: 'All Campus Drives',
    question:
      'Tell me about yourself — walk me through your engineering background, key project work, and why you are interested in this role.',
    contextTip:
      'Keep it 60–90 seconds: Present (degree + core skills) → Past (1-2 meaningful projects/internships with outcome) → Future (why this engineering role). Avoid reciting your full resume.',
    recommendedSeconds: 90,
    expectedStructure: 'STAR',
    keyPoints: [
      {
        label: 'Academic / core engineering foundation',
        keywords: ['btech', 'b.e', 'engineering', 'computer', 'electronics', 'branch', 'semester', 'graduat', 'cgpa', 'core', 'dsa', 'development'],
      },
      {
        label: 'Hands-on project or internship impact',
        keywords: ['project', 'built', 'developed', 'intern', 'hackathon', 'api', 'app', 'system', 'deployed', 'reduced', 'improved', 'users'],
      },
      {
        label: 'Alignment with the target role/company',
        keywords: ['role', 'company', 'team', 'learn', 'contribute', 'problem', 'backend', 'frontend', 'software', 'engineer', 'excited', 'interested'],
      },
    ],
    followUpPrompts: [
      'Out of the projects you mentioned, which single technical decision are you most proud of, and why?',
      'What specific area of software engineering do you want to grow into during your first year on the job?',
    ],
    sampleStrongStructure:
      'I am a final-year CSE student focused on backend systems and DSA. Recently, I built a campus placement portal using React and PostgreSQL that automated scheduling for 300+ students and cut manual spreadsheet errors. I also interned on a REST API team where I added query indexing to speed up reporting by 35%. I am excited about this Software Engineer role because your team builds high-throughput developer tools where I can apply my backend skills and learn production reliability.',
  },
  {
    id: 'int-hr-2',
    mode: 'hr',
    category: 'Teamwork & Conflict',
    companyStyle: 'Product & Service MNCs',
    question:
      'Tell me about a time you disagreed with a teammate during a project or hackathon, and how you resolved it.',
    contextTip:
      'Use STAR: briefly set the technical disagreement, emphasize listening and objective comparison (benchmarks/prototypes), state your specific action, and share the outcome.',
    recommendedSeconds: 90,
    expectedStructure: 'STAR',
    keyPoints: [
      {
        label: 'Specific team context & disagreement',
        keywords: ['team', 'teammate', 'hackathon', 'project', 'disagree', 'conflict', 'opinion', 'architecture', 'database', 'deadline'],
      },
      {
        label: 'Constructive resolution action',
        keywords: ['discussed', 'listened', 'compared', 'prototype', 'benchmark', 'pros', 'cons', 'compromise', 'tested', 'data', 'agreed'],
      },
      {
        label: 'Positive result or team takeaway',
        keywords: ['delivered', 'finished', 'result', 'improved', 'launched', 'learned', 'worked', 'on time', 'outcome', 'success'],
      },
    ],
    followUpPrompts: [
      'Looking back, what would you do differently if a similar disagreement happened under a tighter production deadline?',
      'What did that experience teach you about communicating technical trade-offs?',
    ],
    sampleStrongStructure:
      'During our 36-hour smart-campus hackathon, a teammate wanted to use NoSQL for speed while I favored PostgreSQL for relational attendance records. Instead of arguing abstractly, I suggested we spend 20 minutes mapping our top 4 queries. When we saw two queries needed multi-table joins, we agreed on PostgreSQL with a simple JSON column for flexible metadata. We shipped on schedule and placed in the top 5.',
  },
  {
    id: 'int-hr-3',
    mode: 'hr',
    category: 'Self-Awareness',
    companyStyle: 'TCS / Infosys / Accenture',
    question:
      'What is one genuine technical or professional weakness you noticed during college, and what concrete steps have you taken to improve it?',
    contextTip:
      'Avoid disguised strengths ("I work too hard"). Pick a real, manageable gap (e.g., skipping edge-case testing, rushing into code before designing, public speaking nerves) and prove active remediation.',
    recommendedSeconds: 75,
    expectedStructure: 'STAR',
    keyPoints: [
      {
        label: 'Honest, specific weakness (not a cliché)',
        keywords: ['weakness', 'struggled', 'used to', 'tended', 'tendency', 'challenge', 'nervous', 'skip', 'rushed', 'time management', 'testing', 'public', 'jump straight'],
      },
      {
        label: 'Concrete habit or system built to fix it',
        keywords: ['started', 'practice', 'checklist', 'habit', 'now i', 'implemented', 'review', 'timer', 'mock', 'write tests', 'plan', 'adopted'],
      },
      {
        label: 'Observable progress / result',
        keywords: ['improved', 'reduced', 'dropped', 'penalties', 'now', 'better', 'fewer bugs', 'confident', 'result', 'helped', 'consistent', 'noticeably'],
      },
    ],
    followUpPrompts: [
      'Can you give a recent example where that new habit prevented a mistake?',
      'How do you ask for feedback from mentors or peers when learning something new?',
    ],
    sampleStrongStructure:
      'Early in my third year, my weakness was jumping straight into coding during labs without planning edge-case tests first, which cost me debugging time. My goal was to make my problem-solving more reliable under contest pressure. To fix this, I adopted a 5-minute pre-coding checklist—listing constraints, null inputs, and overflow bounds—before writing code. Over the last two months of mock contests, my wrong-answer penalties dropped noticeably.',
  },
  {
    id: 'int-hr-4',
    mode: 'hr',
    category: 'Adaptability & Logistics',
    companyStyle: 'Service & Core Engineering',
    question:
      'Are you comfortable with relocating, working across rotational shifts if required by a client project, or learning a tech stack outside your preferred language?',
    contextTip:
      'Give a clear, unambiguous answer while sounding thoughtful: show flexibility, explain why adapting to project needs makes sense for an early-career engineer, and mention how you ramp up on unfamiliar stacks.',
    recommendedSeconds: 60,
    expectedStructure: 'STAR',
    keyPoints: [
      {
        label: 'Clear stance on relocation/shifts',
        keywords: ['yes', 'comfortable', 'flexible', 'open', 'relocate', 'location', 'shift', 'ready', 'willing'],
      },
      {
        label: 'Evidence of adapting to new tools/environments',
        keywords: ['learned', 'adapted', 'picked up', 'new language', 'stack', 'python', 'java', 'c++', 'documentation', 'switched', 'quickly'],
      },
      {
        label: 'Early-career growth mindset',
        keywords: ['growth', 'learn', 'exposure', 'team', 'client', 'deliver', 'experience', 'opportunity'],
      },
    ],
    followUpPrompts: [
      'If assigned to a legacy Java codebase on day one when your projects are in Python/JS, how would you ramp up in your first two weeks?',
    ],
    sampleStrongStructure:
      'Yes, I am completely open to relocating and supporting rotational project schedules when client milestones require it. As an early-career engineer, my priority is gaining production exposure. I am also comfortable switching stacks—for example, I learned TypeScript in two weeks for my internship after previously coding mostly in C++. I ramp up by reading existing tests, tracing one end-to-end request, and asking targeted questions.',
  },

  // ==================== TECHNICAL & PROJECT DEFENSE ====================
  {
    id: 'int-tech-1',
    mode: 'technical',
    category: 'Project Architecture',
    companyStyle: 'Product & Startup Rounds',
    question:
      'Walk me through your flagship project’s architecture and explain one major technical trade-off you made (database, caching, state management, or API design).',
    contextTip:
      'Don’t just list technologies ("I used MERN"). State the problem, data flow between components, why you picked option A over B, and what limitation or next step remains.',
    recommendedSeconds: 120,
    expectedStructure: 'TECH-DEFENSE',
    keyPoints: [
      {
        label: 'Clear problem statement & system flow',
        keywords: ['problem', 'users', 'client', 'frontend', 'backend', 'api', 'database', 'request', 'flow', 'architecture', 'service'],
      },
      {
        label: 'Explicit trade-off (Option A vs Option B)',
        keywords: ['trade-off', 'tradeoff', 'instead of', 'chosen', 'chose', 'versus', 'vs', 'latency', 'consistency', 'cost', 'complexity', 'sql', 'nosql', 'cache'],
      },
      {
        label: 'Bottleneck, edge case, or measurable impact',
        keywords: ['bottleneck', 'scale', 'latency', 'ms', 'improved', 'limit', 'edge case', 'security', 'auth', 'index', 'future'],
      },
    ],
    followUpPrompts: [
      'If traffic to that endpoint jumped 50x tomorrow, which component would break first and how would you scale it?',
      'How did you handle authentication, input validation, or failure retries in that flow?',
    ],
    sampleStrongStructure:
      'I built a real-time lab queue manager so 200+ students could book faculty viva slots without crowding. The React client talks to a Node/Express API backed by PostgreSQL. A key trade-off was using PostgreSQL row-level transactions instead of an in-memory Redis-only queue: while Redis offered lower raw latency, PostgreSQL gave us ACID guarantees so two students could never claim the same slot simultaneously. Under 50x load, the DB connection pool would saturate first, so I would add pooling via PgBouncer and cache read-only slot boards.',
  },
  {
    id: 'int-tech-2',
    mode: 'technical',
    category: 'Debugging & Root Cause',
    companyStyle: 'Amazon / Cisco / Microsoft',
    question:
      'Describe the toughest bug you encountered in a project or internship. How did you isolate the root cause and verify the fix?',
    contextTip:
      'Interviewers look for systematic debugging—reproducing reliably, narrowing the blast radius (logs, network tab, profiler, binary-search commits), fixing the root cause (not a band-aid), and adding a regression check.',
    recommendedSeconds: 105,
    expectedStructure: 'TECH-DEFENSE',
    keyPoints: [
      {
        label: 'Symptom & reproducible scenario',
        keywords: ['bug', 'error', 'crash', 'failed', 'symptom', 'reproduce', 'intermittent', 'race', 'null', 'timeout', 'wrong'],
      },
      {
        label: 'Systematic diagnosis steps',
        keywords: ['logs', 'debugger', 'devtools', 'network', 'isolated', 'checked', 'traced', 'profiler', 'query', 'inspect', 'hypothesis'],
      },
      {
        label: 'Root-cause fix & verification',
        keywords: ['root cause', 'fixed', 'patch', 'verified', 'test', 'regression', 'edge case', 'prevent'],
      },
    ],
    followUpPrompts: [
      'How did you verify your fix didn’t break adjacent features?',
      'If that bug occurred in production where you couldn’t attach a local debugger, what telemetry would you rely on?',
    ],
    sampleStrongStructure:
      'In my e-commerce project, cart totals occasionally showed stale prices right after applying a coupon. To isolate it, I inspected the Network tab and saw two overlapping PATCH requests resolving out of order—a classic race condition. Adding console timestamps confirmed the older request overwrote the newer response. I fixed the root cause by cancelling stale requests with AbortController and recalculating totals server-side, then verified with rapid double-click tests.',
  },
  {
    id: 'int-tech-3',
    mode: 'technical',
    category: 'Core CS Application',
    companyStyle: 'Core Software & Systems',
    question:
      'How would you explain indexing in SQL databases to a teammate, including when an index speeds things up and when it actually hurts performance?',
    contextTip:
      'Cover how B-Tree indexes work conceptually, why SELECT/WHERE/JOIN improve from O(n) to O(log n), and the write/storage overhead on INSERT/UPDATE/DELETE plus low-cardinality columns.',
    recommendedSeconds: 90,
    expectedStructure: 'TECH-DEFENSE',
    keyPoints: [
      {
        label: 'Mechanism (B-Tree / sorted lookup structure)',
        keywords: ['b-tree', 'btree', 'tree', 'sorted', 'pointer', 'lookup', 'log', 'scan', 'full table'],
      },
      {
        label: 'Read benefits (WHERE, JOIN, ORDER BY)',
        keywords: ['select', 'where', 'join', 'order by', 'read', 'faster', 'query', 'search'],
      },
      {
        label: 'Write & storage downsides',
        keywords: ['insert', 'update', 'delete', 'write', 'overhead', 'storage', 'memory', 'space', 'cardinality', 'slow'],
      },
    ],
    followUpPrompts: [
      'If you have a composite index on `(dept_id, salary)`, will a query filtering only on `salary` use that index effectively? Why or why not?',
    ],
    sampleStrongStructure:
      'Think of a SQL index like a textbook’s index—a separate sorted B-Tree storing key values and pointers to actual table rows. Without it, a WHERE lookup does an O(n) full table scan; with it, reads drop to O(log n) for WHERE, JOIN, and ORDER BY clauses. However, every INSERT, UPDATE, or DELETE must update the B-Tree too, adding write overhead and extra disk/RAM usage. So we avoid indexing low-cardinality flags like boolean columns or write-heavy audit tables.',
  },

  // ==================== GD & RAPID-RESPONSE DRILLS ====================
  {
    id: 'int-gd-1',
    mode: 'gd-rapid',
    category: 'Campus Placement GD',
    companyStyle: 'Group Discussion Round',
    question:
      'Topic: "Should entry-level campus hiring rely primarily on DSA coding tests, or give equal weight to real-world projects and communication?" Speak concisely in under 60 seconds.',
    contextTip:
      'In a GD, avoid rambling or taking an extreme one-sided rant. Open with a crisp thesis, give 2 concrete points, acknowledge the other side, and conclude cleanly.',
    recommendedSeconds: 60,
    expectedStructure: 'GD-RAPID',
    keyPoints: [
      {
        label: 'Clear opening stance',
        keywords: ['believe', 'balanced', 'both', 'hybrid', 'agree', 'disagree', 'position', 'argue', 'essential'],
      },
      {
        label: 'Value of DSA (problem-solving baseline)',
        keywords: ['dsa', 'algorithm', 'problem solving', 'complexity', 'fundamentals', 'standard', 'fair', 'scale'],
      },
      {
        label: 'Value of projects & communication',
        keywords: ['project', 'system', 'team', 'communication', 'production', 'debugging', 'practical', 'articulate'],
      },
    ],
    followUpPrompts: [
      'Counterpoint follow-up: With AI coding assistants generating boilerplate projects, how can recruiters verify a candidate truly built their project?',
    ],
    sampleStrongStructure:
      'A balanced evaluation combining DSA fundamentals with project defense is far more predictive than DSA alone. DSA tests structured problem-solving and complexity awareness at scale, which keeps shortlisting fair across colleges. However, real engineering work involves reading existing code, making API trade-offs, and explaining decisions clearly to teammates. Therefore, pairing a foundational coding screen with a live project walk-through filters for both raw logic and job readiness.',
  },
  {
    id: 'int-gd-2',
    mode: 'gd-rapid',
    category: 'Rapid-Response Tech',
    companyStyle: 'Technical Panel / Rapid Fire',
    question:
      'Rapid-Response (60s): A user reports "the website feels slow" right before a campus fest launch. Give a structured 3-step triage plan.',
    contextTip:
      'Don’t jump randomly into "I would add Redis". Separate Measurement (browser vs network vs server/DB), Quick Wins (payloads, N+1 queries, caching), and Verification.',
    recommendedSeconds: 60,
    expectedStructure: 'GD-RAPID',
    keyPoints: [
      {
        label: 'Measure first (frontend vs network vs backend)',
        keywords: ['measure', 'devtools', 'network', 'latency', 'logs', 'profiler', 'metric', 'identify', 'bottleneck'],
      },
      {
        label: 'Targeted remediation (DB/API/assets)',
        keywords: ['database', 'query', 'index', 'cache', 'bundle', 'image', 'compress', 'pagination', 'cdn'],
      },
      {
        label: 'Verify impact after fix',
        keywords: ['verify', 'benchmark', 'load test', 'monitor', 'before and after', 'measure again'],
      },
    ],
    followUpPrompts: [
      'If Network tab shows Time-to-First-Byte (TTFB) is 2.8 seconds on `/events`, where do you look next?',
    ],
    sampleStrongStructure:
      'First, I would isolate where time is spent using Chrome DevTools and server logs—splitting frontend rendering, network payload transfer, and backend TTFB. Second, I would fix the largest bottleneck: if backend TTFB is high, check slow SQL queries or missing indexes and cache static lists; if frontend transfer is high, compress images and paginate heavy payloads. Third, I would run a quick load test to verify latency dropped before launch.',
  },
  {
    id: 'int-gd-3',
    mode: 'gd-rapid',
    category: 'GD / Ethics & AI',
    companyStyle: 'Group Discussion Round',
    question:
      'Topic: "Will AI coding assistants reduce entry-level software engineering roles, or raise the baseline expected from fresh graduates?" Respond in 60 seconds.',
    contextTip:
      'Show nuance: recognize automation of routine boilerplate, then emphasize human responsibility for system design, debugging, verification, and domain clarity.',
    recommendedSeconds: 60,
    expectedStructure: 'GD-RAPID',
    keyPoints: [
      {
        label: 'Direct thesis on role evolution',
        keywords: ['raise', 'shift', 'evolve', 'reduce', 'baseline', 'transform', 'boilerplate', 'assist'],
      },
      {
        label: 'What AI handles vs where engineers remain critical',
        keywords: ['boilerplate', 'syntax', 'review', 'debugging', 'architecture', 'requirements', 'security', 'edge cases', 'verify'],
      },
      {
        label: 'Actionable takeaway for graduates',
        keywords: ['fundamentals', 'understand', 'critical thinking', 'test', 'read code', 'communicate'],
      },
    ],
    followUpPrompts: [
      'How do you personally use AI tools while learning so you don’t weaken your own debugging fundamentals?',
    ],
    sampleStrongStructure:
      'AI coding tools primarily raise the baseline rather than eliminating engineering judgment. While AI speeds up syntax and boilerplate, someone still has to translate ambiguous requirements, design reliable data models, spot subtle security or concurrency bugs, and verify edge cases. Fresh graduates who only copy-paste code will struggle, whereas engineers with strong CS fundamentals and clear communication will ship faster and more safely.',
  },
];
