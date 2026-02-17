import { useNavigate } from 'react-router-dom'
import { useState, useEffect, useMemo } from 'react'
import { db } from '@/config/db'
import { ArrowLeft, Printer, Copy, FileText, Download, Link as LinkIcon, AlertTriangle, CheckCircle, Github, ExternalLink, AlertCircle } from 'lucide-react'

const STORAGE_KEY = 'resumeBuilderData'
const TEMPLATE_KEY = 'resumeBuilderTemplate'
const COLOR_KEY = 'resumeBuilderColor'

const ACTION_VERBS = ['built', 'led', 'designed', 'implemented', 'improved', 'created', 'optimized', 'automated', 'scaled', 'managed', 'spearheaded']

export default function Preview() {
    const navigate = useNavigate()
    const [resumeData] = useState(() => {
        const parsed = db.get(STORAGE_KEY)
        if (parsed) {
            if (typeof parsed.skills === 'string') parsed.skills = { technical: [], soft: [], tools: [] }
            if (!parsed.projects) parsed.projects = []
            else {
                parsed.projects = parsed.projects.map(p => ({
                    title: p.title || p.name || '',
                    description: p.description || '',
                    techStack: Array.isArray(p.techStack) ? p.techStack : (p.tech ? [p.tech] : []),
                    liveUrl: p.liveUrl || p.link || '',
                    githubUrl: p.githubUrl || ''
                }))
            }
            return parsed
        }
        return null
    })

    const [template] = useState(() => db.get(TEMPLATE_KEY) || 'classic')
    const [themeColor] = useState(() => db.get(COLOR_KEY) || 'hsl(168, 60%, 40%)')
    const [copyFeedback, setCopyFeedback] = useState('')

    // Strict ATS Scoring Logic (Synced with Builder)
    const { score, improvements, status } = useMemo(() => {
        if (!resumeData) return { score: 0, improvements: [] }
        let s = 0
        const imp = []

        if (resumeData.personalInfo.fullName.trim()) s += 10
        else imp.push({ text: 'Add full name', points: 10 })

        if (resumeData.personalInfo.email.trim()) s += 10
        else imp.push({ text: 'Add email address', points: 10 })

        if (resumeData.personalInfo.phone.trim()) s += 5
        else imp.push({ text: 'Add phone number', points: 5 })

        if (resumeData.personalInfo.linkedin.trim()) s += 5
        else imp.push({ text: 'Add LinkedIn', points: 5 })

        if (resumeData.personalInfo.github.trim()) s += 5
        else imp.push({ text: 'Add GitHub', points: 5 })

        if (resumeData.summary.trim().length > 50) s += 10
        else imp.push({ text: 'Expand summary (>50 chars)', points: 10 })

        const hasActionVerbs = ACTION_VERBS.some(v => resumeData.summary.toLowerCase().includes(v))
        if (hasActionVerbs) s += 10
        else imp.push({ text: 'Use action verbs in summary', points: 10 })

        const hasValidExp = resumeData.experience.some(e => e.company.trim() && e.description.trim().length > 20)
        if (hasValidExp) s += 15
        else imp.push({ text: 'Add detailed experience', points: 15 })

        const hasEdu = resumeData.education.some(e => e.school.trim() && e.degree.trim())
        if (hasEdu) s += 10
        else imp.push({ text: 'Add education', points: 10 })

        const skillCount = Object.values(resumeData.skills).flat().length
        if (skillCount >= 5) s += 10
        else imp.push({ text: 'Add at least 5 skills', points: 10 })

        if (resumeData.projects.some(p => p.title.trim())) s += 10
        else imp.push({ text: 'Add at least 1 project', points: 10 })

        const status = s >= 71 ? 'Strong Resume' : s >= 41 ? 'Getting There' : 'Needs Work'
        const color = s >= 71 ? 'text-green-500' : s >= 41 ? 'text-amber-500' : 'text-red-500'
        const bgColor = s >= 71 ? 'bg-green-500' : s >= 41 ? 'bg-amber-500' : 'bg-red-500'

        return { score: Math.min(s, 100), improvements: imp, status, color, bgColor }
    }, [resumeData])

    if (!resumeData) {
        return (
            <div className="min-h-full flex flex-col items-center justify-center p-12 bg-slate-50">
                <h2 className="text-2xl font-black text-slate-900 mb-4 uppercase tracking-tighter">No Resume Data Found</h2>
                <button onClick={() => navigate('/builder')} className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest text-xs transition-all hover:bg-slate-800">Go to Builder</button>
            </div>
        )
    }

    const handlePrint = () => window.print()

    const copyAsText = () => {
        const data = resumeData
        let text = `${data.personalInfo.fullName}\n`
        text += `${data.personalInfo.email} | ${data.personalInfo.phone} | ${data.personalInfo.location}\n`
        if (data.personalInfo.github) text += `GitHub: ${data.personalInfo.github}\n`
        if (data.personalInfo.linkedin) text += `LinkedIn: ${data.personalInfo.linkedin}\n`
        text += `\nSUMMARY\n${data.summary}\n`

        if (data.experience.length > 0) {
            text += `\nEXPERIENCE\n`
            data.experience.forEach(exp => {
                if (!exp.company) return
                text += `${exp.position} at ${exp.company} (${exp.duration})\n${exp.description}\n\n`
            })
        }

        if (data.projects.length > 0) {
            text += `\nPROJECTS\n`
            data.projects.forEach(proj => {
                if (!proj.title) return
                text += `${proj.title} [${(proj.techStack || []).join(', ')}]\n`
                if (proj.liveUrl) text += `Live: ${proj.liveUrl}\n`
                if (proj.githubUrl) text += `GitHub: ${proj.githubUrl}\n`
                text += `${proj.description}\n\n`
            })
        }

        text += `\nSKILLS\n`
        if (data.skills.technical.length) text += `Technical: ${data.skills.technical.join(', ')}\n`
        if (data.skills.soft.length) text += `Soft Skills: ${data.skills.soft.join(', ')}\n`
        if (data.skills.tools.length) text += `Tools: ${data.skills.tools.join(', ')}\n`

        navigator.clipboard.writeText(text)
        setCopyFeedback('Copied!')
        setTimeout(() => setCopyFeedback(''), 2000)
    }

    return (
        <div className="min-h-full bg-slate-100/50 py-12 px-6 flex flex-col items-center custom-scrollbar overflow-y-auto">
            <style>{`
                @media print {
                    .no-print { display: none !important; }
                    body { background: white !important; margin: 0; padding: 0; }
                    .min-h-full { min-height: 0 !important; background: white !important; padding: 0 !important; }
                    .max-w-[850px] { max-width: 100% !important; border: none !important; box-shadow: none !important; padding: 0 !important; margin: 0 !important; }
                    .p-16 { padding: 0 !important; }
                    @page { margin: 15mm; }
                    section { break-inside: avoid; margin-bottom: 2rem; }
                }
            `}</style>

            <div className="max-w-[1200px] w-full mb-12 flex flex-col xl:flex-row gap-12 no-print">
                {/* Left: Score Card */}
                <div className="xl:w-1/3 space-y-6">
                    <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 flex flex-col items-center text-center">
                        <div className="relative w-48 h-48 mb-6">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-100" />
                                <circle
                                    cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent"
                                    strokeDasharray={552.92}
                                    strokeDashoffset={552.92 - (552.92 * score) / 100}
                                    strokeLinecap="round"
                                    className={`transition-all duration-1000 ease-out ${score >= 71 ? 'text-green-500' : score >= 41 ? 'text-amber-500' : 'text-red-500'}`}
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className={`text-5xl font-black ${score >= 71 ? 'text-green-500' : score >= 41 ? 'text-amber-500' : 'text-red-500'}`}>{score}</span>
                                <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest mt-1">ATS Score</span>
                            </div>
                        </div>
                        <h3 className={`text-xl font-black uppercase tracking-tighter mb-2 ${score >= 71 ? 'text-green-600' : score >= 41 ? 'text-amber-600' : 'text-red-600'}`}>
                            {status}
                        </h3>
                        <p className="text-xs font-medium text-slate-400 leading-relaxed max-w-[200px]">
                            {score >= 71 ? "Excellent! Your resume is highly optimized for filtering systems." : score >= 41 ? "Good progress. Follow the suggestions to hit a top score." : "Your resume needs more content to pass automated screeners."}
                        </p>
                    </div>

                    {/* Improvement Suggestions */}
                    {improvements.length > 0 && (
                        <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 space-y-6">
                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                                <AlertCircle className="w-4 h-4 text-indigo-500" />
                                Boost Your Score
                            </h4>
                            <div className="space-y-3">
                                {improvements.slice(0, 4).map((imp, idx) => (
                                    <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-2xl group hover:border-indigo-100 transition-all">
                                        <div className="flex flex-col">
                                            <span className="text-[10px] font-black text-slate-900 leading-tight uppercase tracking-tight">{imp.text}</span>
                                            <span className="text-[9px] font-bold text-slate-400">Missing requirement</span>
                                        </div>
                                        <div className="px-2 py-1 bg-white border border-slate-200 rounded-lg text-[10px] font-black text-indigo-500">+{imp.points}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Right: Actions & Preview */}
                <div className="xl:w-2/3 space-y-8">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <button onClick={() => navigate('/builder')} className="flex items-center gap-3 text-[11px] font-black text-slate-400 uppercase tracking-widest hover:text-slate-900 transition-colors group">
                            <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center group-hover:bg-slate-900 group-hover:border-slate-900 group-hover:text-white transition-all shadow-sm">
                                <ArrowLeft className="w-4 h-4" />
                            </div>
                            Continue Editing
                        </button>
                        <div className="flex items-center gap-4 w-full md:w-auto">
                            <button onClick={copyAsText} className="flex-1 md:flex-none flex items-center justify-center gap-3 px-8 py-4 bg-white border border-slate-200 text-[11px] font-black uppercase tracking-widest text-slate-600 rounded-2xl hover:text-slate-900 shadow-xl shadow-slate-200/50 transition-all">
                                {copyFeedback ? <CheckCircle className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                                {copyFeedback || 'Copy as Text'}
                            </button>
                            <button onClick={handlePrint} className="flex-1 md:flex-none flex items-center justify-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-2xl shadow-slate-900/20 active:scale-95 transition-all hover:bg-black">
                                <Printer className="w-4 h-4" />
                                Export PDF
                            </button>
                        </div>
                    </div>

                    <div className="bg-white shadow-2xl p-16 min-h-[1100px] rounded-3xl animate-in slide-in-from-bottom-8 duration-700">
                        {template === 'classic' && <ClassicView data={resumeData} accent={themeColor} />}
                        {template === 'modern' && <ModernView data={resumeData} accent={themeColor} />}
                        {template === 'minimal' && <MinimalView data={resumeData} accent={themeColor} />}
                    </div>
                </div>
            </div>
        </div>
    )
}

function ClassicView({ data, accent }) {
    return (
        <div className="font-serif text-slate-900 text-[13px] space-y-10">
            <header className="text-center border-b-2 pb-8 mb-8" style={{ borderColor: accent }}>
                <h1 className="text-5xl font-bold uppercase tracking-tight mb-4" style={{ color: accent }}>{data.personalInfo.fullName || 'FULL NAME'}</h1>
                <div className="flex justify-center gap-6 text-[11px] font-sans font-bold text-slate-600 uppercase tracking-widest">
                    <span>{data.personalInfo.email}</span>
                    <span>{data.personalInfo.phone}</span>
                    <span>{data.personalInfo.location}</span>
                </div>
            </header>
            <section className="space-y-6">
                <h4 className="border-b font-sans font-black uppercase text-[10px] tracking-[0.3em] text-slate-400 mb-4 text-center">Summary</h4>
                <p className="leading-relaxed text-justify px-8">{data.summary}</p>
            </section>
            {data.experience.length > 0 && (
                <section className="space-y-6">
                    <h4 className="border-b font-sans font-black uppercase text-[10px] tracking-[0.3em] text-slate-400 mb-6 text-center">Work Experience</h4>
                    {data.experience.filter(e => e.company).map((exp, i) => (
                        <div key={i} className="space-y-2">
                            <div className="flex justify-between font-bold text-base">
                                <span>{exp.position}</span>
                                <span className="text-slate-500 italic text-sm">{exp.duration}</span>
                            </div>
                            <p className="italic font-sans text-sm">{exp.company}</p>
                            <p className="leading-relaxed text-slate-700">{exp.description}</p>
                        </div>
                    ))}
                </section>
            )}
            {data.projects.length > 0 && (
                <section className="space-y-8">
                    <h4 className="border-b font-sans font-black uppercase text-[10px] tracking-[0.3em] text-slate-400 mb-6 text-center">Featured Projects</h4>
                    {data.projects.filter(p => p.title).map((proj, i) => (
                        <div key={i} className="space-y-2">
                            <div className="flex justify-between items-baseline font-bold text-sm border-l-4 pl-4" style={{ borderColor: accent }}>
                                <span className="underline">{proj.title}</span>
                                <span className="text-[9px] font-sans font-medium text-slate-400 uppercase tracking-widest">[{(proj.techStack || []).join(' / ')}]</span>
                            </div>
                            <p className="leading-relaxed text-slate-700 pl-5">{proj.description}</p>
                        </div>
                    ))}
                </section>
            )}
            <section className="space-y-6 text-center">
                <h4 className="border-b font-sans font-black uppercase text-[10px] tracking-[0.3em] text-slate-400 mb-6 text-center">Core Expertise</h4>
                <div className="space-y-4">
                    {Object.entries(data.skills).map(([label, list]) => list.length > 0 && (
                        <div key={label}><span className="font-bold font-sans text-[10px] uppercase text-slate-300 mr-2">{label}:</span><span className="font-sans font-bold">{list.join(' • ')}</span></div>
                    ))}
                </div>
            </section>
        </div>
    )
}

function ModernView({ data, accent }) {
    return (
        <div className="font-sans text-slate-900 text-sm h-full flex flex-col">
            <header className="p-10 text-white rounded-3xl mb-12 shadow-xl" style={{ backgroundColor: accent }}>
                <h1 className="text-6xl font-black uppercase tracking-tighter leading-none">{data.personalInfo.fullName || 'FULL NAME'}</h1>
                <div className="flex gap-8 text-[11px] font-black uppercase tracking-widest mt-6 opacity-70">
                    <span>{data.personalInfo.email}</span>
                    <span>{data.personalInfo.phone}</span>
                    <span>{data.personalInfo.location}</span>
                </div>
            </header>
            <div className="grid grid-cols-12 gap-16">
                <div className="col-span-8 space-y-12">
                    <section>
                        <h4 className="text-[14px] font-black uppercase tracking-[0.2em] border-b-2 pb-2 mb-8" style={{ borderColor: accent, color: accent }}>Background</h4>
                        <p className="text-slate-600 font-medium leading-relaxed mb-10">{data.summary}</p>
                        <div className="space-y-10">
                            {data.experience.map((exp, i) => (
                                <div key={i} className="space-y-2">
                                    <div className="flex justify-between items-baseline">
                                        <h5 className="text-xl font-black text-slate-800">{exp.position}</h5>
                                        <span className="text-[10px] font-black text-slate-300 uppercase">{exp.duration}</span>
                                    </div>
                                    <p className="text-[11px] font-black uppercase tracking-widest" style={{ color: accent }}>{exp.company}</p>
                                    <p className="text-slate-500 leading-relaxed pt-2">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                    <section>
                        <h4 className="text-[14px] font-black uppercase tracking-[0.2em] border-b-2 pb-2 mb-8" style={{ borderColor: accent, color: accent }}>Key Projects</h4>
                        <div className="grid gap-8">
                            {data.projects.map((proj, i) => (
                                <div key={i} className="space-y-4">
                                    <div className="flex justify-between items-center">
                                        <h5 className="text-2xl font-black text-slate-800 tracking-tight">{proj.title}</h5>
                                        <div className="flex gap-3">
                                            {proj.githubUrl && <a href={proj.githubUrl}><Github className="w-4 h-4 text-slate-300 hover:text-slate-900 transition-colors" /></a>}
                                            {proj.liveUrl && <a href={proj.liveUrl}><ExternalLink className="w-4 h-4 text-slate-300 hover:text-slate-900 transition-colors" /></a>}
                                        </div>
                                    </div>
                                    <p className="text-slate-500 leading-relaxed">{proj.description}</p>
                                    <div className="flex flex-wrap gap-2 pt-2">
                                        {(proj.techStack || []).map((t, idx) => <span key={idx} className="bg-slate-100 px-3 py-1 rounded-lg text-[10px] font-black uppercase text-slate-400 tracking-widest">{t}</span>)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
                <div className="col-span-4 bg-slate-50/50 rounded-3xl p-8 h-fit space-y-12">
                    <section>
                        <h4 className="text-[12px] font-black uppercase tracking-widest mb-6 opacity-30">Expertise</h4>
                        <div className="flex flex-col gap-4">
                            {Object.entries(data.skills).map(([label, list]) => list.length > 0 && (
                                <div key={label} className="space-y-2">
                                    <p className="text-[9px] font-black uppercase tracking-widest text-slate-300">{label}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {list.map((s, i) => <div key={i} className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl font-bold shadow-sm text-[11px]">{s}</div>)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    )
}

function MinimalView({ data, accent }) {
    return (
        <div className="font-sans text-slate-900 p-12">
            <header className="mb-24">
                <h1 className="text-7xl font-black tracking-tighter mb-6 leading-none" style={{ color: accent }}>{data.personalInfo.fullName || 'FULL NAME'}</h1>
                <p className="text-slate-300 font-bold uppercase tracking-[0.4em] text-[12px]">{data.personalInfo.email} / {data.personalInfo.phone} / {data.personalInfo.location}</p>
            </header>
            <div className="space-y-32">
                <section className="grid grid-cols-12 gap-12">
                    <div className="col-span-3 text-[12px] font-black uppercase tracking-[0.3em] text-slate-100 pt-2">Background</div>
                    <div className="col-span-9">
                        <p className="text-2xl text-slate-500 font-medium leading-relaxed">{data.summary}</p>
                    </div>
                </section>
                {data.projects.length > 0 && (
                    <section className="grid grid-cols-12 gap-12">
                        <div className="col-span-3 text-[12px] font-black uppercase tracking-[0.3em] text-slate-100 pt-2">Selected Work</div>
                        <div className="col-span-9 space-y-20">
                            {data.projects.map((p, i) => (
                                <div key={i} className="group">
                                    <h5 className="text-4xl font-black tracking-tight mb-4 group-hover:translate-x-2 transition-transform duration-300">{p.title}</h5>
                                    <p className="text-xl text-slate-500 font-medium leading-[1.8] mb-6">{p.description}</p>
                                    <div className="flex gap-6">
                                        {(p.techStack || []).map((t, idx) => <span key={idx} className="text-[12px] font-black uppercase tracking-widest text-slate-200">{t}</span>)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
                <section className="grid grid-cols-12 gap-12">
                    <div className="col-span-3 text-[12px] font-black uppercase tracking-[0.3em] text-slate-100 pt-2">Core Skills</div>
                    <div className="col-span-9 flex flex-wrap gap-x-12 gap-y-8">
                        {Object.values(data.skills).flat().map((s, i) => (
                            <span key={i} className="text-xl font-black flex items-center gap-4">
                                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: accent }} />
                                {s}
                            </span>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    )
}
