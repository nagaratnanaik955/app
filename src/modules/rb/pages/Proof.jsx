import { db } from '@/config/db'
import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/shared/components/ui/card'
import { CheckCircle2, Circle, Copy, Rocket, ExternalLink, AlertTriangle } from 'lucide-react'

const STEPS = [
    { id: 1, label: 'Build Home Page' },
    { id: 2, label: 'JD Analysis Engine' },
    { id: 3, label: 'Results Dashboard' },
    { id: 4, label: 'History Persistence' },
    { id: 5, label: 'Input Validation' },
    { id: 6, label: 'Default Skills Logic' },
    { id: 7, label: 'Test Checklist' },
    { id: 8, label: 'Ship Lock' },
]

export default function Proof() {
    const [checklistComplete, setChecklistComplete] = useState(false)
    const [submission, setSubmission] = useState({
        lovable: '',
        github: '',
        deployed: ''
    })
    const [copyFeedback, setCopyFeedback] = useState('')

    useEffect(() => {
        // Load checklist status
        try {
            const parsed = db.get('prp-test-checklist')
            if (parsed) {
                const passedCount = Object.values(parsed).filter(Boolean).length
                setChecklistComplete(passedCount === 10) // Assuming 10 items in checklist
            }
        } catch {
            setChecklistComplete(false)
        }

        // Load saved submission links
        try {
            const savedSub = db.get('prp_final_submission')
            if (savedSub) {
                setSubmission(savedSub)
            }
        } catch {
            // ignore
        }
    }, [])

    const handleInput = (key, value) => {
        const newSub = { ...submission, [key]: value }
        setSubmission(newSub)
        db.set('prp_final_submission', newSub)
    }

    const isValidUrl = (str) => {
        try {
            new URL(str)
            return true
        } catch {
            return false
        }
    }

    const allLinksValid =
        isValidUrl(submission.lovable) &&
        isValidUrl(submission.github) &&
        isValidUrl(submission.deployed)

    const isShipped = checklistComplete && allLinksValid

    const copyFinalSubmission = () => {
        const text = `
------------------------------------------
Placement Readiness Platform — Final Submission

Lovable Project: ${submission.lovable}
GitHub Repository: ${submission.github}
Live Deployment: ${submission.deployed}

Core Capabilities:
- JD skill extraction (deterministic)
- Round mapping engine
- 7-day prep plan
- Interactive readiness scoring
- History persistence
------------------------------------------
`.trim()

        navigator.clipboard.writeText(text).then(() => {
            setCopyFeedback('Copied!')
            setTimeout(() => setCopyFeedback(''), 2000)
        })
    }

    return (
        <div className="min-h-screen bg-slate-50 p-6 pb-24">
            <div className="max-w-4xl mx-auto space-y-8">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">Proof of Work</h1>
                        <p className="text-slate-600">Track progress and generate your final submission.</p>
                    </div>

                    <div className={`px-6 py-4 rounded-xl border-2 flex items-center gap-4 shadow-sm ${isShipped
                        ? 'bg-green-50 border-green-200 text-green-800'
                        : 'bg-white border-slate-200 text-slate-600'
                        }`}>
                        {isShipped ? (
                            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                                <Rocket className="w-6 h-6 text-green-600" />
                            </div>
                        ) : (
                            <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
                                <Circle className="w-6 h-6 text-slate-400" />
                            </div>
                        )}
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-wider opacity-70">Project Status</p>
                            <p className="text-2xl font-bold">{isShipped ? 'SHIPPED' : 'In Progress'}</p>
                        </div>
                    </div>
                </div>

                {isShipped && (
                    <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl text-center space-y-4 animate-in fade-in zoom-in duration-500">
                        <h2 className="text-3xl font-bold">You built a real product.</h2>
                        <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                            Not a tutorial. Not a clone.<br />
                            A structured tool that solves a real problem.
                        </p>
                        <p className="text-lg font-medium text-primary-300 pt-4">
                            This is your proof of work.
                        </p>
                    </div>
                )}

                <div className="grid md:grid-cols-2 gap-8">

                    {/* Step A: Overview */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Development Steps</CardTitle>
                            <CardDescription>All 8 steps must be completed.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {STEPS.map((step) => {
                                    // Steps 1-6 are static completed for this exercise
                                    // Step 7 depends on checklist
                                    // Step 8 depends on step 7 (lock logic)
                                    let completed = true
                                    if (step.id === 7) completed = checklistComplete
                                    if (step.id === 8) completed = checklistComplete // Ship lock implicitly completes if checklist is done

                                    return (
                                        <div key={step.id} className="flex items-center gap-3">
                                            {completed ? (
                                                <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                                            ) : (
                                                <Circle className="w-5 h-5 text-slate-300 shrink-0" />
                                            )}
                                            <span className={completed ? 'text-slate-900 font-medium' : 'text-slate-500'}>
                                                {step.label}
                                            </span>
                                            {step.id === 7 && !completed && (
                                                <a href="/prp/07-test" className="text-xs text-primary underline ml-auto">Go to Checklist</a>
                                            )}
                                        </div>
                                    )
                                })}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Step B: Artifacts */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Submission Artifacts</CardTitle>
                            <CardDescription>Required links to mark as Shipped.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-5">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Lovable Project Link</label>
                                <div className="relative">
                                    <input
                                        type="url"
                                        placeholder="https://lovable.dev/..."
                                        className={`w-full pl-3 pr-10 py-2 border rounded-lg focus:outline-none focus:ring-2 ${submission.lovable && !isValidUrl(submission.lovable)
                                            ? 'border-red-300 focus:ring-red-200'
                                            : 'border-slate-200 focus:ring-primary/20'
                                            }`}
                                        value={submission.lovable}
                                        onChange={(e) => handleInput('lovable', e.target.value)}
                                    />
                                    {submission.lovable && isValidUrl(submission.lovable) && (
                                        <CheckCircle2 className="w-4 h-4 text-green-500 absolute right-3 top-3" />
                                    )}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">GitHub Repository</label>
                                <div className="relative">
                                    <input
                                        type="url"
                                        placeholder="https://github.com/..."
                                        className={`w-full pl-3 pr-10 py-2 border rounded-lg focus:outline-none focus:ring-2 ${submission.github && !isValidUrl(submission.github)
                                            ? 'border-red-300 focus:ring-red-200'
                                            : 'border-slate-200 focus:ring-primary/20'
                                            }`}
                                        value={submission.github}
                                        onChange={(e) => handleInput('github', e.target.value)}
                                    />
                                    {submission.github && isValidUrl(submission.github) && (
                                        <CheckCircle2 className="w-4 h-4 text-green-500 absolute right-3 top-3" />
                                    )}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Deployed URL</label>
                                <div className="relative">
                                    <input
                                        type="url"
                                        placeholder="https://-vercel.app"
                                        className={`w-full pl-3 pr-10 py-2 border rounded-lg focus:outline-none focus:ring-2 ${submission.deployed && !isValidUrl(submission.deployed)
                                            ? 'border-red-300 focus:ring-red-200'
                                            : 'border-slate-200 focus:ring-primary/20'
                                            }`}
                                        value={submission.deployed}
                                        onChange={(e) => handleInput('deployed', e.target.value)}
                                    />
                                    {submission.deployed && isValidUrl(submission.deployed) && (
                                        <CheckCircle2 className="w-4 h-4 text-green-500 absolute right-3 top-3" />
                                    )}
                                </div>
                            </div>

                            <div className="pt-4 border-t border-slate-100">
                                <button
                                    onClick={copyFinalSubmission}
                                    disabled={!isShipped}
                                    className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg font-medium transition-all ${isShipped
                                        ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-md'
                                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                        }`}
                                >
                                    <Copy className="w-4 h-4" />
                                    {copyFeedback || 'Copy Final Submission'}
                                </button>
                                {!isShipped && (
                                    <p className="text-xs text-center text-slate-500 mt-2 flex items-center justify-center gap-1">
                                        <AlertTriangle className="w-3 h-3" />
                                        Complete all steps and fields to unlock export
                                    </p>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                </div>
            </div>
        </div>
    )
}
