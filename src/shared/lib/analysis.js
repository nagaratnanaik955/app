/**
 * Template-based generation: checklist, 7-day plan, questions.
 * All derived from extracted skills. No external APIs.
 */

import { extractSkills, getDetectedCategoryKeys } from './skillExtraction'
import { computeCompanyIntel } from './companyIntel'
import { computeRoundMapping } from './roundMapping'

const ROUND_TEMPLATES = {
  round1: {
    title: 'Round 1: Aptitude / Basics',
    base: [
      'Revise quantitative aptitude (time & work, profit & loss, ratios).',
      'Practice logical reasoning and sequences.',
      'Review verbal ability and reading comprehension.',
      'Time yourself on sample aptitude tests.',
      'Brush up basic grammar and error spotting.',
    ],
    extra: {
      coreCS: 'Add 15 min daily for CS fundamentals (OS, DBMS).',
      languages: 'Review syntax and common patterns of mentioned languages.',
    },
  },
  round2: {
    title: 'Round 2: DSA + Core CS',
    base: [
      'Practice arrays, strings, and two-pointer problems.',
      'Revise linked lists, stacks, queues, and trees.',
      'Solve 2–3 problems daily on hashing and sliding window.',
      'Review time/space complexity for each pattern.',
      'Prepare short definitions: DSA, OOP, DBMS, OS, Networks.',
    ],
    extra: {
      coreCS: 'Prepare OS (scheduling, memory), DBMS (ACID, indexing), Networks (TCP/IP).',
      data: 'Revise SQL queries (JOINs, subqueries) and NoSQL basics if applicable.',
    },
  },
  round3: {
    title: 'Round 3: Tech interview (projects + stack)',
    base: [
      'Prepare 2–3 project stories with STAR format.',
      'Align resume bullet points with JD keywords.',
      'Practice explaining system design at a high level.',
      'Prepare “Tell me about yourself” (2 min) and tech intro.',
      'List technologies you used and why.',
    ],
    extra: {
      web: 'Prepare React/Node/API design questions and project deep-dives.',
      data: 'Prepare DB design, indexing, and query optimization examples.',
      cloudDevOps: 'Prepare Docker/K8s/CI-CD basics and any cloud experience.',
      testing: 'Prepare testing strategy and one tool you have used.',
    },
  },
  round4: {
    title: 'Round 4: Managerial / HR',
    base: [
      'Prepare strengths, weaknesses, and “why this company”.',
      'Prepare behavioral examples (conflict, leadership, failure).',
      'Research company values and recent news.',
      'Prepare questions to ask the interviewer.',
      'Practice confidence and clarity in short answers.',
    ],
  },
}

const DAY_PLAN_TEMPLATE = [
  {
    days: 'Day 1–2',
    title: 'Basics + core CS',
    items: [
      'Aptitude: quant, logical reasoning, verbal.',
      'Core CS: OS, DBMS, Networks (short notes).',
      'Revise CS fundamentals from college notes.',
    ],
  },
  {
    days: 'Day 3–4',
    title: 'DSA + coding practice',
    items: [
      'Arrays, strings, hashing, two-pointer.',
      'Linked list, tree, BST problems.',
      '2–3 problems daily; focus on clean code.',
    ],
  },
  {
    days: 'Day 5',
    title: 'Project + resume alignment',
    items: [
      'Map resume points to JD keywords.',
      'Prepare 2 project stories with impact.',
      'Practice “Tell me about yourself” (2 min).',
    ],
  },
  {
    days: 'Day 6',
    title: 'Mock interview questions',
    items: [
      'Practice 10 tech questions out loud.',
      'Time yourself on 2 coding problems.',
      'Do one mock with a friend or recording.',
    ],
  },
  {
    days: 'Day 7',
    title: 'Revision + weak areas',
    items: [
      'Revise weak topics from the week.',
      'Light revision only; avoid new topics.',
      'Prepare bag, dress, and logistics for interview.',
    ],
  },
]

const SKILL_QUESTIONS = {
  coreCS: [
    'How would you optimize search in sorted data? Discuss time complexity.',
    'Explain OOP principles with a real example from your project.',
    'Explain ACID properties and why they matter in DBMS.',
    'Explain process vs thread and when you would use each.',
    'Explain TCP vs UDP and when to use which.',
  ],
  languages: [
    'Explain the difference between == and equals in Java (or equivalent in your language).',
    'How do you handle exceptions in production code?',
    'Explain pass-by-value vs pass-by-reference in your primary language.',
  ],
  web: [
    'Explain state management options in React (useState, context, Redux).',
    'Explain the difference between REST and GraphQL. When would you choose GraphQL?',
    'How does Node.js handle async I/O? Explain event loop briefly.',
    'How would you optimize a slow React app (e.g. list of 1000 items)?',
  ],
  data: [
    'Explain indexing and when it helps. What are trade-offs?',
    'When would you choose SQL vs NoSQL for a project?',
    'Explain JOIN types with a simple example.',
  ],
  cloudDevOps: [
    'Explain what Docker does and why containers help in deployment.',
    'What is the difference between Kubernetes and Docker?',
    'How would you design a simple CI/CD pipeline for a web app?',
  ],
  testing: [
    'Explain the difference between unit and integration tests.',
    'How would you test a login flow end-to-end?',
    'When would you use Selenium vs Cypress (or Playwright)?',
  ],
  general: [
    'Tell me about a challenging technical problem you solved.',
    'How do you stay updated with new technologies?',
    'Describe a project where you worked in a team.',
    'How would you approach a problem you have never seen before?',
    'What is your biggest technical strength and one area you are improving?',
  ],
}

function deterministicPick(arr, n, seed = 0) {
  const indices = arr.map((_, i) => i)
  for (let i = indices.length - 1; i > 0; i--) {
    const j = (seed + i) % (i + 1)
      ;[indices[i], indices[j]] = [indices[j], indices[i]]
  }
  return indices.slice(0, Math.min(n, arr.length)).map((i) => arr[i])
}

export function generateChecklist(byCategory) {
  const categoryKeys = getDetectedCategoryKeys(byCategory)
  const rounds = []

  for (const [roundKey, t] of Object.entries(ROUND_TEMPLATES)) {
    const items = [...t.base]
    if (t.extra) {
      for (const key of categoryKeys) {
        if (t.extra[key]) items.push(t.extra[key])
      }
    }
    rounds.push({ title: t.title, items: items.slice(0, 8) })
  }

  return rounds
}

export function generateSevenDayPlan(byCategory) {
  const categoryKeys = getDetectedCategoryKeys(byCategory)
  const hasWeb = categoryKeys.includes('web')
  const hasDSA = categoryKeys.includes('coreCS')

  const plan = DAY_PLAN_TEMPLATE.map((block) => ({ ...block, items: [...block.items] }))

  if (hasWeb) {
    const day3_4 = plan.find((p) => p.days === 'Day 3–4')
    if (day3_4) day3_4.items.push('Frontend: revise React lifecycle and state (if applicable).')
  }

  if (hasDSA) {
    const day7 = plan.find((p) => p.days === 'Day 7')
    if (day7) day7.items.push('Revise DSA patterns: two-pointer, sliding window, BST.')
  }

  return plan
}

export function generateQuestions(byCategory) {
  const categoryKeys = getDetectedCategoryKeys(byCategory)
  const allCandidates = []

  if (categoryKeys.length === 0) {
    return deterministicPick(SKILL_QUESTIONS.general, 10, 42)
  }

  for (const key of categoryKeys) {
    const qs = SKILL_QUESTIONS[key] || SKILL_QUESTIONS.general
    allCandidates.push(...qs)
  }
  allCandidates.push(...SKILL_QUESTIONS.general)
  const seed = categoryKeys.join('').length + allCandidates.length
  return deterministicPick(allCandidates, 10, seed)
}

export function computeReadinessScore({ company, role, jdText, byCategory }) {
  let score = 35

  const categoryKeys = getDetectedCategoryKeys(byCategory)
  score += Math.min(categoryKeys.length * 5, 30)

  if (company && String(company).trim().length > 0) score += 10
  if (role && String(role).trim().length > 0) score += 10
  if (jdText && String(jdText).trim().length > 800) score += 10

  return Math.min(100, Math.max(0, score))
}

export function runFullAnalysis({ company = '', role = '', jdText = '' }) {
  const { byCategory, allSkills, generalFresher } = extractSkills(jdText)
  const checklist = generateChecklist(byCategory)
  const plan = generateSevenDayPlan(byCategory)
  const questions = generateQuestions(byCategory)
  const baseScore = computeReadinessScore({ company, role, jdText, byCategory })
  const companyIntel = computeCompanyIntel(company, jdText)
  const roundMapping = computeRoundMapping(companyIntel, { byCategory })

  return {
    extractedSkills: { byCategory, allSkills, generalFresher },
    checklist,
    plan,
    questions,
    baseScore,
    companyIntel,
    roundMapping,
  }
}
