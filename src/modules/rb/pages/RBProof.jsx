import { db } from '@/config/db'
import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/shared/components/ui/card'
import { CheckCircle2, Rocket, Copy, ShieldCheck, Github, Globe, ExternalLink, AlertTriangle, Lock, Check, Info } from 'lucide-react'

const STEPS = [
    { id: 1, label: 'Problem' },
    { id: 2, label: 'Market' },
    { id: 3, label: 'Architecture' },
    { id: 4, label: 'HLD' },
    { id: 5, label: 'LLD' },
    { id: 6, label: 'Build' },
    { id: 7, label: 'Test' },
    { id: 8, label: 'Ship' },
]

const CHECKLIST_ITEMS = [
    { id: 'name-check', label: 'Name provided verification', points: 1 },
    { id: 'email-check', label: 'Email provided verification', points: 1 },
    { id: 'summary-check', label: 'Summary > 50 chars validation', points: 1 },
    { id: 'bullets-check', label: 'Experience with bullets check', points: 1 },
    { id: 'edu-check', label: 'Education entry present', points: 1 },
    { id: 'skills-check', label: '>= 5 skills added', points: 1 },
    { id: 'project-check', label: '>= 1 project added', points: 1 },
    { id: 'social-check', label: 'Phone/LinkedIn/GitHub provided', points: 1 },
    { id: 'verbs-check', label: 'Action verbs in summary', points: 1 },
    { id: 'console-check', label: 'Zero console errors', points: 1 },
]

export default function RBProof() {
    const [completedSteps, setCompletedSteps] = useState([])
    const [checklist, setChecklist] = useState(() => {
        try {
            const saved = db.get('rb_checklist')
            return saved || {}
        } catch { return {} }
    })
    const [submission, setSubmission] = useState({
        lovable: '',
        github: '',
        deployed: ''
    })
    const [copyFeedback, setCopyFeedback] = useState('')

    useEffect(() => {
        const completed = []
        STEPS.forEach(step => {
            if (db.get(`rb_step_${step.id}_artifact`)) {
                completed.push(step.id)
            }
        })
        setCompletedSteps(completed)

        try {
            const savedSub = db.get('rb_final_submission')
            if (savedSub) setSubmission(savedSub)
        } catch { }
    }, [])

    useEffect(() => {
        db.set('rb_checklist', checklist)
    }, [checklist])

    const handleInput = (key, value) => {
        const newSub = { ...submission, [key]: value }
        setSubmission(newSub)
        db.set('rb_final_submission', newSub)
    }

    const toggleChecklist = (id) => {
        setChecklist(prev => ({ ...prev, [id]: !prev[id] }))
    }

    const isValidUrl = (str) => {
        try {
            const url = new URL(str)
            return url.protocol === 'http:' || url.protocol === 'https:'
        } catch { return false }
    }

    const allStepsComplete = completedSteps.length === STEPS.length
    const allTestsPassed = CHECKLIST_ITEMS.every(item => checklist[item.id])
    const allLinksValid = isValidUrl(submission.lovable) && isValidUrl(submission.github) && isValidUrl(submission.deployed)

    const isShipped = allStepsComplete && allTestsPassed && allLinksValid

    const copyFinalSubmission = () => {
        const text = `
------------------------------------------
AI Resume Builder — Final Submission

Lovable Project: ${submission.lovable}
GitHub Repository: ${submission.github}
Live Deployment: ${submission.deployed}

Core Capabilities:
- Structured resume builder
- Deterministic ATS scoring
- Template switching
- PDF export with clean formatting
- Persistence + validation checklist
------------------------------------------
`.trim()

        navigator.clipboard.writeText(text).then(() => {
            setCopyFeedback('Copied!')
            setTimeout(() => setCopyFeedback(''), 2000)
        })
    }

    return (
        <div className="min-h-full bg-slate-50/50 p-10 animate-in fade-in duration-700 overflow-y-auto custom-scrollbar">
            <div className="max-w-6xl mx-auto space-y-12">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-slate-200">
                    <div className="space-y-2">
                        <div className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em] mb-2 px-3 py-1 bg-indigo-50 rounded-lg w-fit">
                            Project 3 Milestone
                        </div>
                        <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Project Finalization</h1>
                        <p className="text-slate-500 font-medium">Verify builds, run quality tests, and ship to production.</p>
                    </div>

                    <div className={`px-10 py-8 rounded-[2.5rem] border-2 flex items-center gap-8 shadow-2xl transition-all duration-700 ${isShipped
                        ? 'bg-white border-green-500 shadow-green-100'
                        : 'bg-white border-slate-100 shadow-slate-100'
                        }`}>
                        <div className={`w-20 h-20 rounded-3xl flex items-center justify-center transition-all duration-700 ${isShipped ? 'bg-green-500 text-white shadow-xl shadow-green-200' : 'bg-slate-50 text-slate-300'}`}>
                            <Rocket className={`w-10 h-10 ${isShipped ? 'animate-pulse' : ''}`} />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Project Status</p>
                            <p className={`text-3xl font-black tracking-tighter ${isShipped ? 'text-green-600' : 'text-slate-900'}`}>
                                {isShipped ? 'SHIPPED' : 'IN PROGRESS'}
                            </p>
                        </div>
                    </div>
                </div>

                {isShipped && (
                    <div className="p-8 bg-green-50 border border-green-100 rounded-[2rem] flex items-center gap-6 animate-in zoom-in-95 duration-500">
                        <div className="w-12 h-12 rounded-2xl bg-green-500 flex items-center justify-center text-white">
                            <Check className="w-6 h-6" />
                        </div>
                        <p className="text-lg font-black text-green-900 tracking-tight uppercase">Project 3 Shipped Successfully.</p>
                    </div>
                )}

                <div className="grid lg:grid-cols-12 gap-10">

                    {/* Left Column: Build Status */}
                    <div className="lg:col-span-4 space-y-10">
                        {/* 8 Step Status */}
                        <div className="space-y-4">
                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Build Steps Status</h4>
                            <Card className="border-none shadow-xl shadow-slate-200/50 rounded-[2rem] overflow-hidden bg-white">
                                <CardContent className="p-8">
                                    <div className="space-y-5">
                                        {STEPS.map((step) => {
                                            const isDone = completedSteps.includes(step.id)
                                            return (
                                                <div key={step.id} className="flex items-center gap-4 group">
                                                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center border-2 transition-all ${isDone
                                                        ? 'bg-green-50 border-green-200 text-green-500'
                                                        : 'bg-white border-slate-100 text-slate-200'
                                                        }`}>
                                                        {isDone ? <CheckCircle2 className="w-4 h-4" /> : <span className="text-[10px] font-black">{step.id}</span>}
                                                    </div>
                                                    <p className={`text-xs font-black tracking-widest uppercase ${isDone ? 'text-slate-900' : 'text-slate-300'}`}>
                                                        {step.label}
                                                    </p>
                                                </div>
                                            )
                                        })}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Interactive Checklist */}
                        <div className="space-y-4">
                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2 flex items-center justify-between">
                                Manual Quality Audit
                                <span className="text-indigo-500">{Object.keys(checklist).filter(k => checklist[k]).length}/{CHECKLIST_ITEMS.length}</span>
                            </h4>
                            <Card className="border-none shadow-xl shadow-slate-200/50 rounded-[2rem] overflow-hidden bg-white">
                                <CardContent className="p-6">
                                    <div className="space-y-1">
                                        {CHECKLIST_ITEMS.map((item) => (
                                            <button
                                                key={item.id}
                                                onClick={() => toggleChecklist(item.id)}
                                                className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${checklist[item.id] ? 'bg-indigo-50/50 text-indigo-900' : 'hover:bg-slate-50 text-slate-500'}`}
                                            >
                                                <div className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-all ${checklist[item.id] ? 'bg-indigo-500 border-indigo-500 text-white' : 'border-slate-200'}`}>
                                                    {checklist[item.id] && <Check className="w-3 h-3" />}
                                                </div>
                                                <span className="text-[11px] font-bold text-left">{item.label}</span>
                                            </button>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                    {/* Right Column: Links & Submission */}
                    <div className="lg:col-span-8 space-y-10">
                        <div className="space-y-4">
                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Artifact Collection</h4>
                            <Card className="border-none shadow-xl shadow-slate-200/50 rounded-[2.5rem] overflow-hidden bg-white">
                                <CardContent className="p-10 space-y-10">
                                    <div className="space-y-8">
                                        <LinkInput label="Lovable Project Link" icon={<Globe className="w-4 h-4" />} value={submission.lovable} onChange={(v) => handleInput('lovable', v)} isValid={isValidUrl(submission.lovable)} />
                                        <LinkInput label="GitHub Repository Link" icon={<Github className="w-4 h-4" />} value={submission.github} onChange={(v) => handleInput('github', v)} isValid={isValidUrl(submission.github)} />
                                        <LinkInput label="Deployed URL (Vercel/Netlify)" icon={<Rocket className="w-4 h-4" />} value={submission.deployed} onChange={(v) => handleInput('deployed', v)} isValid={isValidUrl(submission.deployed)} />
                                    </div>

                                    <div className="pt-10 border-t border-slate-50 space-y-6">
                                        <div className="flex items-center gap-3 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                                            <ShieldCheck className={`w-6 h-6 ${isShipped ? 'text-green-500' : 'text-slate-300'}`} />
                                            <p className="text-xs font-medium text-slate-500 leading-relaxed">
                                                All 8 steps must be verified, 10 quality tests passed, and all 3 valid artifact links provided to unlock the final submission export.
                                            </p>
                                        </div>

                                        <button
                                            onClick={copyFinalSubmission}
                                            disabled={!isShipped}
                                            className={`w-full group relative overflow-hidden py-6 rounded-2xl font-black uppercase tracking-[0.3em] text-xs transition-all duration-500 ${isShipped
                                                ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-2xl active:scale-[0.98]'
                                                : 'bg-slate-100 text-slate-300 cursor-not-allowed border border-slate-100'
                                                }`}
                                        >
                                            <span className="relative z-10 flex items-center justify-center gap-3">
                                                <Copy className="w-4 h-4" />
                                                {copyFeedback || 'Copy Final Submission'}
                                            </span>
                                        </button>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Summary of Capabilities */}
                        <div className="space-y-4">
                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Project Highlights</h4>
                            <div className="grid md:grid-cols-2 gap-4">
                                <CapabilityCard title="ATS Scoring" desc="Strict deterministic audit (+100 max) with real-time feedback." />
                                <CapabilityCard title="Visual UI" desc="Classic, Modern, and Minimal layouts with dynamic themes." />
                                <CapabilityCard title="Persistence" desc="Full localStorage sync for all data, templates, and themes." />
                                <CapabilityCard title="Export Ready" desc="A4 optimized PDF printing and filtered text-only copying." />
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

function LinkInput({ label, icon, value, onChange, isValid }) {
    return (
        <div className="space-y-3">
            <div className="flex justify-between items-center ml-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</label>
                {value && (
                    <span className={`text-[9px] font-black uppercase tracking-widest ${isValid ? 'text-green-500' : 'text-red-400'}`}>
                        {isValid ? 'Link Validated' : 'Invalid URL'}
                    </span>
                )}
            </div>
            <div className="relative flex items-center">
                <div className={`absolute left-5 transition-colors duration-300 ${isValid ? 'text-indigo-500' : 'text-slate-300'}`}>{icon}</div>
                <input
                    type="url"
                    placeholder="https://..."
                    className={`w-full pl-14 pr-6 py-5 bg-slate-50 border transition-all duration-300 rounded-2xl font-medium text-sm text-slate-900 placeholder:text-slate-200 focus:outline-none focus:ring-4 ${isValid ? 'border-green-100 focus:ring-green-500/5 bg-white' : 'border-slate-100 focus:ring-indigo-500/10'}`}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                />
            </div>
        </div>
    )
}

function CapabilityCard({ title, desc }) {
    return (
        <div className="p-6 bg-white border border-slate-100 rounded-3xl shadow-sm space-y-2 group hover:border-indigo-100 transition-all">
            <div className="flex items-center gap-2 mb-1">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                <h5 className="text-[10px] font-black text-slate-900 uppercase tracking-widest">{title}</h5>
            </div>
            <p className="text-[11px] text-slate-500 font-medium leading-relaxed">{desc}</p>
        </div>
    )
}
