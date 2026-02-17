import { useSearchParams, Link } from 'react-router-dom'
import { useEffect, useState, useCallback } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui/card'
import { getEntryById, getLatestEntry, updateEntry } from '@/shared/lib/history'
import { computeCompanyIntel } from '@/shared/lib/companyIntel'
import { computeRoundMapping } from '@/shared/lib/roundMapping'
import { HelpCircle, ListChecks, CalendarDays, Target, Copy, Download, ArrowRight, Building2, MapPin } from 'lucide-react'

const DEFAULT_CONFIDENCE = 'practice'

function computeLiveScore(baseScore, allSkills, skillConfidenceMap) {
  if (!allSkills || allSkills.length === 0) return Math.min(100, Math.max(0, baseScore ?? 0))
  let delta = 0
  for (const skill of allSkills) {
    const c = skillConfidenceMap[skill] ?? DEFAULT_CONFIDENCE
    if (c === 'know') delta += 2
    else delta -= 2
  }
  return Math.min(100, Math.max(0, (baseScore ?? 0) + delta))
}

// ... helper functions ...

export default function Results() {
  const [searchParams] = useSearchParams()
  const id = searchParams.get('id')
  const [entry, setEntry] = useState(null)
  const [notFound, setNotFound] = useState(false)
  const [skillConfidenceMap, setSkillConfidenceMap] = useState({})
  const [copyFeedback, setCopyFeedback] = useState(null)

  useEffect(() => {
    const item = id ? getEntryById(id) : getLatestEntry()
    if (item) {
      setEntry(item)
      setSkillConfidenceMap(item.skillConfidenceMap ?? {})
    } else {
      setNotFound(true)
    }
  }, [id])

  const persistConfidence = useCallback(
    (newMap, newScore) => {
      if (!entry?.id) return
      updateEntry(entry.id, {
        skillConfidenceMap: newMap,
        finalScore: newScore,
        updatedAt: new Date().toISOString()
      })
      // Update local state to reflect the change immediately if needed, 
      // but strictly we should probably reload entry or just trust the local calc.
      // logic below uses local state for liveScore display which matches newScore.
    },
    [entry?.id]
  )


  const { company, role, createdAt, extractedSkills, checklist, plan, plan7Days, questions, baseScore: savedBase, readinessScore: legacyBase, companyIntel: savedIntel, roundMapping: savedMapping } = entry || {}
  const baseScore = savedBase ?? legacyBase ?? 0
  // Fallback for extractedSkills if not fully compliant (though we standardized it, let's be safe)
  const { byCategory, allSkills, generalFresher } = extractedSkills || {}

  const liveScore = entry ? computeLiveScore(baseScore, allSkills ?? [], skillConfidenceMap) : 0

  const toggleSkill = useCallback(
    (skill) => {
      const current = skillConfidenceMap[skill] ?? DEFAULT_CONFIDENCE
      const next = current === 'know' ? 'practice' : 'know'
      const newMap = { ...skillConfidenceMap, [skill]: next }
      setSkillConfidenceMap(newMap)

      const newScore = computeLiveScore(baseScore ?? 0, allSkills ?? [], newMap)
      persistConfidence(newMap, newScore)
    },
    [skillConfidenceMap, persistConfidence, baseScore, allSkills]
  )
  const CIRCLE_R = 64
  const CIRCLE_C = 2 * Math.PI * CIRCLE_R
  const DASH_OFFSET = CIRCLE_C * (1 - liveScore / 100)

  const practiceSkills = (allSkills || []).filter((s) => (skillConfidenceMap[s] ?? DEFAULT_CONFIDENCE) === 'practice')
  const top3Weak = practiceSkills.slice(0, 3)

  const companyIntel = company && (savedIntel ?? computeCompanyIntel(company, entry.jdText))
  const roundMapping = (companyIntel && (savedMapping ?? computeRoundMapping(companyIntel, extractedSkills))) ?? []

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Results</h2>
        <p className="mt-1 text-slate-600">
          {company && `${company}${role ? ` · ${role}` : ''}`}
          {!company && !role && 'Latest analysis'}
          {' · '}
          <span className="text-slate-500">{new Date(createdAt).toLocaleDateString()}</span>
        </p>
      </div>

      {/* Company Intel — only when company provided */}
      {companyIntel && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="w-5 h-5" />
              Company Intel
            </CardTitle>
            <CardDescription>Heuristic only; no external data</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium text-slate-500 uppercase tracking-wide">Company</span>
                <p className="font-medium text-slate-900 mt-0.5">{companyIntel.companyName}</p>
              </div>
              <div>
                <span className="font-medium text-slate-500 uppercase tracking-wide">Industry</span>
                <p className="font-medium text-slate-900 mt-0.5">{companyIntel.industry}</p>
              </div>
              <div>
                <span className="font-medium text-slate-500 uppercase tracking-wide">Estimated size</span>
                <p className="font-medium text-slate-900 mt-0.5">{companyIntel.sizeLabel}</p>
              </div>
            </div>
            <div>
              <span className="font-medium text-slate-500 uppercase tracking-wide">Typical Hiring Focus</span>
              <p className="text-slate-700 mt-1">{companyIntel.typicalHiringFocus}</p>
            </div>
            <p className="text-xs text-slate-500 italic">Demo Mode: Company intel generated heuristically.</p>
          </CardContent>
        </Card>
      )}

      {/* Round Mapping — vertical timeline when company provided */}
      {companyIntel && roundMapping.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              Round mapping
            </CardTitle>
            <CardDescription>Based on company size and detected skills</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="relative pl-6 border-l-2 border-primary/20 space-y-6 list-none">
              {roundMapping.map((round, i) => (
                <li key={i} className="relative">
                  <span className="absolute -left-[29px] top-1 w-3 h-3 rounded-full bg-primary border-2 border-white shadow-sm" />
                  <h4 className="font-semibold text-slate-900">{round.title}</h4>
                  <p className="text-sm text-slate-600 mt-1">{round.whyMatters}</p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Readiness score — live */}
      <Card>
        <CardHeader>
          <CardTitle>Readiness score</CardTitle>
          <CardDescription>
            Base from JD + live adjustment: +2 per “I know”, −2 per “Need practice” (0–100)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-6">
            <div className="relative w-32 h-32 flex-shrink-0">
              <svg className="w-full h-full -rotate-90" viewBox={`0 0 ${CIRCLE_R * 2 + 16} ${CIRCLE_R * 2 + 16}`}>
                <circle cx={CIRCLE_R + 8} cy={CIRCLE_R + 8} r={CIRCLE_R} fill="none" stroke="rgb(226 232 240)" strokeWidth="10" />
                <circle
                  cx={CIRCLE_R + 8}
                  cy={CIRCLE_R + 8}
                  r={CIRCLE_R}
                  fill="none"
                  stroke="hsl(245, 58%, 51%)"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={CIRCLE_C}
                  strokeDashoffset={DASH_OFFSET}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-slate-900">{liveScore}</span>
                <span className="text-xs text-slate-500">/ 100</span>
              </div>
            </div>
            <div className="text-sm text-slate-600">
              <p>Live score: <strong>{liveScore}</strong></p>
              <p className="mt-1 text-slate-500">Base: {baseScore ?? 0}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key skills extracted — interactive */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5" />
            Key skills extracted
          </CardTitle>
          <CardDescription>Toggle per skill. Stored in this analysis and persists after refresh.</CardDescription>
        </CardHeader>
        <CardContent>
          {generalFresher && (!byCategory || Object.keys(byCategory).length <= 1) ? (
            <p className="text-slate-600">General fresher stack (no specific keywords detected)</p>
          ) : (
            <div className="flex flex-wrap gap-3">
              {byCategory && Object.entries(byCategory).map(([key, { label, skills }]) => (
                <div key={key} className="space-y-2">
                  <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">{label}</span>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((s) => {
                      const status = skillConfidenceMap[s] ?? DEFAULT_CONFIDENCE
                      const isKnow = status === 'know'
                      return (
                        <div key={s} className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50/80 overflow-hidden">
                          <span className="px-2.5 py-1 text-sm font-medium text-slate-800">{s}</span>
                          <div className="flex border-l border-slate-200">
                            <button
                              type="button"
                              onClick={() => toggleSkill(s)}
                              className={`px-2 py-1 text-xs font-medium transition-colors ${!isKnow
                                ? 'bg-primary text-white'
                                : 'text-slate-500 hover:bg-slate-200'
                                }`}
                            >
                              Need practice
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleSkill(s)}
                              className={`px-2 py-1 text-xs font-medium transition-colors ${isKnow
                                ? 'bg-primary text-white'
                                : 'text-slate-500 hover:bg-slate-200'
                                }`}
                            >
                              I know this
                            </button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Export */}
      <Card>
        <CardHeader>
          <CardTitle>Export</CardTitle>
          <CardDescription>Copy sections or download one TXT file</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => copyToClipboard(formatPlanAsText(plan), '7-day plan')}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors"
          >
            <Copy className="w-4 h-4" />
            Copy 7-day plan
          </button>
          <button
            type="button"
            onClick={() => copyToClipboard(formatChecklistAsText(checklist), 'Checklist')}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors"
          >
            <Copy className="w-4 h-4" />
            Copy round checklist
          </button>
          <button
            type="button"
            onClick={() => copyToClipboard(formatQuestionsAsText(questions), 'Questions')}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors"
          >
            <Copy className="w-4 h-4" />
            Copy 10 questions
          </button>
          <button
            type="button"
            onClick={() => downloadTxt(entry)}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors"
          >
            <Download className="w-4 h-4" />
            Download as TXT
          </button>
          {copyFeedback && (
            <span className="inline-flex items-center text-sm text-primary font-medium ml-2">
              {copyFeedback} copied
            </span>
          )}
        </CardContent>
      </Card>

      {/* Round-wise checklist */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ListChecks className="w-5 h-5" />
            Round-wise preparation checklist
          </CardTitle>
          <CardDescription>4 rounds, 5–8 items each based on detected skills</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-6">
            {(checklist || []).map((round, i) => (
              <li key={i}>
                <h4 className="font-semibold text-slate-900 mb-2">{round.title}</h4>
                <ul className="list-disc list-inside space-y-1 text-slate-700 text-sm">
                  {(round.items || []).map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* 7-day plan */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CalendarDays className="w-5 h-5" />
            7-day plan
          </CardTitle>
          <CardDescription>Adapted to detected skills (e.g. React → frontend revision)</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-4">
            {(plan || []).map((block, i) => (
              <li key={i} className="border-l-2 border-primary/30 pl-4">
                <span className="font-semibold text-slate-900">{block.days}: {block.title}</span>
                <ul className="mt-1 list-disc list-inside text-sm text-slate-700 space-y-0.5">
                  {(block.items || []).map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* 10 likely questions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5" />
            10 likely interview questions
          </CardTitle>
          <CardDescription>Based on detected skills (e.g. SQL → indexing; React → state management)</CardDescription>
        </CardHeader>
        <CardContent>
          <ol className="list-decimal list-inside space-y-2 text-slate-700">
            {(questions || []).map((q, i) => (
              <li key={i} className="pl-1">{q}</li>
            ))}
          </ol>
        </CardContent>
      </Card>

      {/* Action Next */}
      <Card className="border-primary/20 bg-primary/5">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <ArrowRight className="w-4 h-4" />
            Action next
          </CardTitle>
          <CardDescription>Focus on weak areas first</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {top3Weak.length > 0 ? (
            <>
              <p className="text-sm font-medium text-slate-700">Top skills to practice:</p>
              <ul className="list-disc list-inside text-sm text-slate-600">
                {top3Weak.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </>
          ) : (
            <p className="text-sm text-slate-600">All listed skills marked as known. Keep revising.</p>
          )}
          <p className="text-sm font-medium text-primary">
            Start Day 1 plan now.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
