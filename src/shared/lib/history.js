import { db } from '@/config/db'
/**
 * Persist analysis history in localStorage.
 * Key: placement-prep-history
 */

const STORAGE_KEY = 'placement-prep-history'

export function getHistory() {
  try {
    const raw = db.get(STORAGE_KEY)
    if (!raw) return []
    // db.get already parses the JSON
    const parsed = raw
    if (!Array.isArray(parsed)) return []

    // Filter out corrupted entries (must have id and createdAt)
    const validEntries = parsed.filter((e) => {
      return e && typeof e === 'object' && e.id && e.createdAt
    })

    return validEntries
  } catch {
    return []
  }
}

export function saveToHistory(entry) {
  const list = getHistory()
  const now = new Date().toISOString()

  const newEntry = {
    id: entry.id || (crypto.randomUUID?.() ?? `id-${Date.now()}-${Math.random().toString(36).slice(2)}`),
    createdAt: entry.createdAt || now,
    updatedAt: entry.updatedAt || now,
    company: entry.company || '',
    role: entry.role || '',
    jdText: entry.jdText || '',
    extractedSkills: entry.extractedSkills || {
      byCategory: {},
      allSkills: [],
      generalFresher: true,
      coreCS: [], languages: [], web: [], data: [], cloud: [], testing: [], other: []
    },
    roundMapping: entry.roundMapping || [],
    checklist: entry.checklist || [],
    plan7Days: entry.plan || [],
    questions: entry.questions || [],
    baseScore: entry.baseScore || 0,
    skillConfidenceMap: entry.skillConfidenceMap || {},
    finalScore: entry.finalScore || (entry.baseScore || 0),
    companyIntel: entry.companyIntel || null,
  }

  if (entry.extractedSkills?.byCategory && !newEntry.extractedSkills.coreCS) {
    const cat = entry.extractedSkills.byCategory
    newEntry.extractedSkills = {
      coreCS: cat.coreCS?.skills || [],
      languages: cat.languages?.skills || [],
      web: cat.web?.skills || [],
      data: cat.data?.skills || [],
      cloud: cat.cloudDevOps?.skills || [],
      testing: cat.testing?.skills || [],
      other: cat.general?.skills || cat.other?.skills || [],
      byCategory: cat,
      allSkills: entry.extractedSkills.allSkills || [],
      generalFresher: entry.extractedSkills.generalFresher || false
    }
  }

  if (entry.plan && (!newEntry.plan7Days || newEntry.plan7Days.length === 0)) {
    newEntry.plan7Days = entry.plan.map(p => ({
      day: p.days,
      focus: p.title,
      tasks: p.items
    }))
  }

  list.unshift(newEntry)
  try {
    db.set(STORAGE_KEY, list)
    return newEntry
  } catch {
    return null
  }
}

export function getEntryById(id) {
  const list = getHistory()
  return list.find((e) => e.id === id) ?? null
}

export function getLatestEntry() {
  const list = getHistory()
  return list[0] ?? null
}

export function updateEntry(id, updates) {
  const list = getHistory()
  const index = list.findIndex((e) => e.id === id)
  if (index === -1) return null
  const updated = { ...list[index], ...updates }
  list[index] = updated
  try {
    db.set(STORAGE_KEY, list)
    return updated
  } catch {
    return null
  }
}
