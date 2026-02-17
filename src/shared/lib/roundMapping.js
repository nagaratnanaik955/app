/**
 * Round Mapping Engine: dynamic rounds based on company size + detected skills.
 * No external APIs. Heuristic templates only.
 */

import { getDetectedCategoryKeys } from './skillExtraction'

function hasCategory(byCategory, key) {
  return byCategory && Object.prototype.hasOwnProperty.call(byCategory, key) && byCategory[key]?.skills?.length > 0
}

export function computeRoundMapping(companyIntel, extractedSkills) {
  const byCategory = extractedSkills?.byCategory ?? {}
  const categoryKeys = getDetectedCategoryKeys(byCategory)
  const hasDSA = hasCategory(byCategory, 'coreCS')
  const hasWeb = hasCategory(byCategory, 'web')
  const hasData = hasCategory(byCategory, 'data')
  const size = companyIntel?.sizeCategory ?? 'startup'

  if (size === 'enterprise' && hasDSA) {
    return [
      {
        title: 'Round 1: Online Test (DSA + Aptitude)',
        whyMatters: 'Filters for basic coding and logical ability before any human interview.',
      },
      {
        title: 'Round 2: Technical (DSA + Core CS)',
        whyMatters: 'Deep dive on algorithms, data structures, and CS fundamentals.',
      },
      {
        title: 'Round 3: Tech + Projects',
        whyMatters: 'Validates real experience and how you apply concepts in projects.',
      },
      {
        title: 'Round 4: HR',
        whyMatters: 'Culture fit, motivation, and long-term alignment with the company.',
      },
    ]
  }

  if (size === 'enterprise' && categoryKeys.length > 0) {
    return [
      {
        title: 'Round 1: Aptitude / Coding Test',
        whyMatters: 'Initial screening on quant, logic, and basic coding.',
      },
      {
        title: 'Round 2: Technical Interview',
        whyMatters: 'Core CS and role-specific technical depth.',
      },
      {
        title: 'Round 3: Projects & System Discussion',
        whyMatters: 'Experience and ability to reason about systems.',
      },
      {
        title: 'Round 4: HR / Managerial',
        whyMatters: 'Behavioral fit and career expectations.',
      },
    ]
  }

  if ((size === 'startup' || size === 'mid-size') && hasWeb) {
    return [
      {
        title: 'Round 1: Practical Coding',
        whyMatters: 'Quick check on hands-on coding and stack familiarity.',
      },
      {
        title: 'Round 2: System Discussion',
        whyMatters: 'How you design and reason about real-world problems.',
      },
      {
        title: 'Round 3: Culture Fit',
        whyMatters: 'Alignment with team and ownership mindset.',
      },
    ]
  }

  if ((size === 'startup' || size === 'mid-size') && hasData) {
    return [
      {
        title: 'Round 1: Technical Screen',
        whyMatters: 'SQL/data and basic problem-solving.',
      },
      {
        title: 'Round 2: Deep Dive',
        whyMatters: 'Data modeling, queries, and trade-offs.',
      },
      {
        title: 'Round 3: Culture & Fit',
        whyMatters: 'Team fit and how you learn and communicate.',
      },
    ]
  }

  return [
    {
      title: 'Round 1: Aptitude / Basics',
      whyMatters: 'Screening on quant, logic, and verbal ability.',
    },
    {
      title: 'Round 2: Technical',
      whyMatters: 'Core CS and role-relevant topics.',
    },
    {
      title: 'Round 3: Projects & HR',
      whyMatters: 'Experience and motivation.',
    },
  ]
}
