import { db } from '@/config/db'
import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui/card'
import { CheckCircle2, RotateCcw, AlertTriangle, Lock } from 'lucide-react'

const TEST_ITEMS = [
    { id: 'jd-required', label: 'JD required validation works', hint: 'Try analyzing with empty JD' },
    { id: 'short-jd', label: 'Short JD warning shows for <200 chars', hint: 'Type < 200 chars and analyze' },
    { id: 'skill-groups', label: 'Skills extraction groups correctly', hint: 'Check if "Web", "Core CS" etc appear' },
    { id: 'round-mapping', label: 'Round mapping changes based on company + skills', hint: 'Add "Google" vs "Startup" to see diff' },
    { id: 'score-calc', label: 'Score calculation is deterministic', hint: 'Same JD should give same base score' },
    { id: 'skill-toggles', label: 'Skill toggles update score live', hint: 'Click "I know this" and watch score' },
    { id: 'persist-refresh', label: 'Changes persist after refresh', hint: 'Refresh results page to check' },
    { id: 'history-saves', label: 'History saves and loads correctly', hint: 'Check /dashboard/history' },
    { id: 'export-buttons', label: 'Export buttons copy the correct content', hint: 'Click copy and paste to notepad' },
    { id: 'no-console-errors', label: 'No console errors on core pages', hint: 'F12 > Console should be clean' },
]

export default function TestChecklist() {
    const [checklist, setChecklist] = useState(() => {
        try {
            const saved = db.get('prp-test-checklist')
            return saved || {}
        } catch {
            return {}
        }
    })

    useEffect(() => {
        db.set('prp-test-checklist', checklist)
    }, [checklist])

    const toggleItem = (id) => {
        setChecklist(prev => ({
            ...prev,
            [id]: !prev[id]
        }))
    }

    const resetChecklist = () => {
        if (confirm('Reset all progress?')) {
            setChecklist({})
        }
    }

    const passedCount = TEST_ITEMS.filter(i => checklist[i.id]).length
    const total = TEST_ITEMS.length
    const isComplete = passedCount === total

    return (
        <div className="min-h-screen bg-slate-50 p-6">
            <div className="max-w-3xl mx-auto space-y-6">

                {/* Header Summary */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">Pre-Ship Checklist</h1>
                        <p className="text-slate-600">Verify all items before shipping version 1.0</p>
                    </div>
                    <div className={`px-4 py-3 rounded-xl border flex items-center gap-3 ${isComplete
                        ? 'bg-green-50 border-green-200 text-green-800'
                        : 'bg-amber-50 border-amber-200 text-amber-800'
                        }`}>
                        {isComplete ? <CheckCircle2 className="w-6 h-6" /> : <AlertTriangle className="w-6 h-6" />}
                        <div>
                            <p className="font-bold text-lg">Tests Passed: {passedCount} / {total}</p>
                            {!isComplete && <p className="text-sm font-medium opacity-90">Fix issues before shipping.</p>}
                        </div>
                    </div>
                </div>

                {/* Checklist */}
                <Card>
                    <CardHeader>
                        <CardTitle>Manual Verification</CardTitle>
                        <CardDescription>Check off items as you verify them in the app.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-1">
                            {TEST_ITEMS.map((item) => (
                                <label
                                    key={item.id}
                                    className={`flex items-start gap-3 p-3 rounded-lg transition-colors cursor-pointer ${checklist[item.id] ? 'bg-slate-50' : 'hover:bg-slate-50'
                                        }`}
                                >
                                    <input
                                        type="checkbox"
                                        checked={!!checklist[item.id]}
                                        onChange={() => toggleItem(item.id)}
                                        className="mt-1 w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary"
                                    />
                                    <div>
                                        <span className={`font-medium ${checklist[item.id] ? 'text-slate-500 line-through' : 'text-slate-900'}`}>
                                            {item.label}
                                        </span>
                                        <p className="text-sm text-slate-500 mt-0.5">{item.hint}</p>
                                    </div>
                                </label>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Actions */}
                <div className="flex justify-between items-center pt-4 border-t border-slate-200">
                    <button
                        onClick={resetChecklist}
                        className="flex items-center gap-2 text-slate-500 hover:text-red-600 transition-colors text-sm font-medium px-4 py-2"
                    >
                        <RotateCcw className="w-4 h-4" />
                        Reset checklist
                    </button>

                    {/* Status Indicator for locked route */}
                    <div className="flex items-center gap-2 text-sm">
                        {!isComplete ? (
                            <span className="flex items-center gap-1.5 text-amber-600 font-medium px-3 py-1 bg-amber-50 rounded-full">
                                <Lock className="w-3.5 h-3.5" />
                                Shipping Locked
                            </span>
                        ) : (
                            <span className="flex items-center gap-1.5 text-green-600 font-medium px-3 py-1 bg-green-50 rounded-full">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                Ready to Ship
                            </span>
                        )}
                    </div>
                </div>

            </div>
        </div>
    )
}
