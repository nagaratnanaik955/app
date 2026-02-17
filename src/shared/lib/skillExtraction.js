/**
 * Heuristic skill extraction from JD text (case-insensitive).
 * No external APIs or scraping.
 */

const CATEGORIES = {
  coreCS: {
    label: 'Core CS',
    keywords: ['DSA', 'OOP', 'DBMS', 'OS', 'Networks'],
  },
  languages: {
    label: 'Languages',
    keywords: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C#', 'C++', 'C ', 'Go ', 'Golang'],
  },
  web: {
    label: 'Web',
    keywords: ['React', 'Next.js', 'Node.js', 'Express', 'REST', 'GraphQL'],
  },
  data: {
    label: 'Data',
    keywords: ['SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis'],
  },
  cloudDevOps: {
    label: 'Cloud/DevOps',
    keywords: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'Linux'],
  },
  testing: {
    label: 'Testing',
    keywords: ['Selenium', 'Cypress', 'Playwright', 'JUnit', 'PyTest'],
  },
}

export function extractSkills(jdText) {
  if (!jdText || typeof jdText !== 'string') {
    return { byCategory: {}, allSkills: [], generalFresher: true }
  }

  const text = jdText.trim()
  const lower = text.toLowerCase()
  const byCategory = {}
  const allSkills = []

  for (const [key, { label, keywords }] of Object.entries(CATEGORIES)) {
    const found = []
    for (const kw of keywords) {
      const kwNorm = kw.trim()
      const regex = new RegExp(`\\b${escapeRegex(kwNorm)}\\b`, 'i')
      if (regex.test(text)) {
        found.push(kwNorm)
        if (!allSkills.includes(kwNorm)) allSkills.push(kwNorm)
      }
    }
    if (found.length > 0) {
      byCategory[key] = { label, skills: found }
    }
  }

  const generalFresher = allSkills.length === 0
  if (generalFresher) {
    const defaults = ["Communication", "Problem solving", "Basic coding", "Projects"]
    byCategory.other = { label: 'Other', skills: defaults }
    allSkills.push(...defaults)
  }

  return { byCategory, allSkills, generalFresher }
}

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function getDetectedCategoryKeys(byCategory) {
  return Object.keys(byCategory).filter((k) => k !== 'general')
}
