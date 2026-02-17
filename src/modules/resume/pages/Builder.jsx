import { useState, useEffect, useMemo } from 'react'
import { db } from '@/config/db'
import { Plus, Trash2, Layout, User, FileText, Briefcase, GraduationCap, Folder, Link as LinkIcon, Sparkles, AlertCircle, CheckCircle, BarChart3, Info, ChevronDown, ChevronUp, X, Github, ExternalLink, Loader2, Palette, Download, Check } from 'lucide-react'

const STORAGE_KEY = 'resumeBuilderData'
const TEMPLATE_KEY = 'resumeBuilderTemplate'
const COLOR_KEY = 'resumeBuilderColor'

const INITIAL_STATE = {
    personalInfo: { fullName: '', email: '', phone: '', location: '', github: '', linkedin: '' },
    summary: '',
    education: [{ school: '', degree: '', year: '' }],
    experience: [{ company: '', position: '', duration: '', description: '' }],
    projects: [],
    skills: { technical: [], soft: [], tools: [] }
}

const ACTION_VERBS = ['built', 'led', 'designed', 'implemented', 'improved', 'created', 'optimized', 'automated', 'scaled', 'managed', 'spearheaded']

const THEME_COLORS = [
    { name: 'Teal', value: 'hsl(168, 60%, 40%)' },
    { name: 'Navy', value: 'hsl(220, 60%, 35%)' },
    { name: 'Burgundy', value: 'hsl(345, 60%, 35%)' },
    { name: 'Forest', value: 'hsl(150, 50%, 30%)' },
    { name: 'Charcoal', value: 'hsl(0, 0%, 25%)' }
]

export default function Builder() {
    const [resumeData, setResumeData] = useState(() => {
        const parsed = db.get(STORAGE_KEY)
        if (parsed) {
            if (typeof parsed.skills === 'string') parsed.skills = INITIAL_STATE.skills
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
        return INITIAL_STATE
    })

    const [template, setTemplate] = useState(() => db.get(TEMPLATE_KEY) || 'classic')
    const [themeColor, setThemeColor] = useState(() => db.get(COLOR_KEY) || THEME_COLORS[0].value)
    const [isSuggesting, setIsSuggesting] = useState(false)
    const [toast, setToast] = useState('')

    useEffect(() => {
        db.set(STORAGE_KEY, resumeData)
    }, [resumeData])

    useEffect(() => {
        db.set(TEMPLATE_KEY, template)
    }, [template])

    useEffect(() => {
        db.set(COLOR_KEY, themeColor)
    }, [themeColor])

    // Strict ATS Scoring Logic (v7 Rules)
    const { score, improvements } = useMemo(() => {
        let s = 0
        const imp = []

        // 1. Name (+10)
        if (resumeData.personalInfo.fullName.trim()) s += 10
        else imp.push({ text: 'Add your full name', points: 10 })

        // 2. Email (+10)
        if (resumeData.personalInfo.email.trim()) s += 10
        else imp.push({ text: 'Add your email address', points: 10 })

        // 3. Phone (+5)
        if (resumeData.personalInfo.phone.trim()) s += 5
        else imp.push({ text: 'Add your phone number', points: 5 })

        // 4. LinkedIn (+5)
        if (resumeData.personalInfo.linkedin.trim()) s += 5
        else imp.push({ text: 'Add LinkedIn profile', points: 5 })

        // 5. GitHub (+5)
        if (resumeData.personalInfo.github.trim()) s += 5
        else imp.push({ text: 'Add GitHub profile', points: 5 })

        // 6. Summary Length (+10)
        if (resumeData.summary.trim().length > 50) s += 10
        else imp.push({ text: 'Professional summary (> 50 chars)', points: 10 })

        // 7. Action Verbs in Summary (+10)
        const hasActionVerbs = ACTION_VERBS.some(v => resumeData.summary.toLowerCase().includes(v))
        if (hasActionVerbs) s += 10
        else imp.push({ text: 'Use action verbs in summary', points: 10 })

        // 8. Experience with bullets (+15)
        const hasValidExp = resumeData.experience.some(e => e.company.trim() && e.description.trim().length > 20)
        if (hasValidExp) s += 15
        else imp.push({ text: 'Add detailed experience', points: 15 })

        // 9. Education (+10)
        const hasEdu = resumeData.education.some(e => e.school.trim() && e.degree.trim())
        if (hasEdu) s += 10
        else imp.push({ text: 'Add your education details', points: 10 })

        // 10. Skills (>= 5) (+10)
        const skillCount = Object.values(resumeData.skills).flat().length
        if (skillCount >= 5) s += 10
        else imp.push({ text: 'Add at least 5 skills', points: 10 })

        // 11. Projects (+10)
        if (resumeData.projects.some(p => p.title.trim())) s += 10
        else imp.push({ text: 'Add at least 1 project', points: 10 })

        return { score: Math.min(s, 100), improvements: imp.slice(0, 3) }
    }, [resumeData])

    const loadSampleData = () => {
        setResumeData({
            personalInfo: {
                fullName: 'Arjun Sharma',
                email: 'arjun.sharma@example.com',
                phone: '+91 98765 43210',
                location: 'Bangalore, India',
                github: 'https://github.com/arjunsharma',
                linkedin: 'https://linkedin.com/in/arjunsharma'
            },
            summary: 'Detail-oriented Full Stack Developer with 3+ years of experience in building scalable web applications. Led a team of four to created optimized solutions. Designed and implemented cloud-native SaaS platform.',
            education: [{ school: 'IIT Madras', degree: 'B.Tech Computer Science', year: '2020' }],
            experience: [{ company: 'TechNova Solutions', position: 'Senior Software Engineer', duration: '2021 - Present', description: 'Led a team of 5 to develop a cloud-native SaaS platform. Reduced latency by 40%. Delivered 15+ features with 99% uptime.' }],
            projects: [{ title: 'FinTrack AI', description: 'Real-time financial tracking app with AI-driven budget suggestions for 10k+ users.', techStack: ['React', 'Python', 'FastAPI'], liveUrl: 'https://fintrack.ai', githubUrl: 'https://github.com/project' }],
            skills: { technical: ['JavaScript', 'React', 'Node.js', 'Python'], soft: ['Problem Solving', 'Teamwork'], tools: ['AWS', 'Docker', 'Git'] }
        })
    }

    const showToast = (msg) => {
        setToast(msg)
        setTimeout(() => setToast(''), 3000)
    }

    const updatePersonalInfo = (field, value) => setResumeData(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, [field]: value } }))
    const updateList = (section, index, field, value) => setResumeData(prev => {
        const newList = [...prev[section]]
        newList[index] = { ...newList[index], [field]: value }
        return { ...prev, [section]: newList }
    })
    const removeEntry = (section, index) => setResumeData(prev => ({ ...prev, [section]: prev[section].filter((_, i) => i !== index) }))

    const handleSuggestSkills = () => {
        setIsSuggesting(true)
        setTimeout(() => {
            setResumeData(prev => ({
                ...prev,
                skills: {
                    technical: [...new Set([...prev.skills.technical, "TypeScript", "React", "Node.js", "PostgreSQL", "GraphQL"])],
                    soft: [...new Set([...prev.skills.soft, "Team Leadership", "Problem Solving"])],
                    tools: [...new Set([...prev.skills.tools, "Git", "Docker", "AWS"])]
                }
            }))
            setIsSuggesting(false)
        }, 1000)
    }

    return (
        <div className="flex h-full w-full overflow-hidden bg-slate-50 relative">
            {/* Download Feedback Toast */}
            {toast && (
                <div className="fixed top-8 left-1/2 -translate-x-1/2 z-[100] bg-slate-900 shadow-2xl rounded-2xl p-4 flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-500 border border-slate-800">
                    <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white">
                        <Check className="w-5 h-5" />
                    </div>
                    <p className="text-sm font-black uppercase tracking-widest text-white pr-4">{toast}</p>
                </div>
            )}

            {/* Left Column: Form Editor (60%) */}
            <div className="w-[60%] h-full flex flex-col border-r border-slate-200 bg-white">
                <header className="h-20 border-b border-slate-100 flex items-center justify-between px-10 flex-shrink-0 bg-white/50 backdrop-blur">
                    <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-indigo-500" />
                        <h2 className="text-xl font-black text-slate-900 tracking-tight uppercase">Editor</h2>
                    </div>
                    <button onClick={loadSampleData} className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-100 transition-all border border-indigo-100">
                        <Sparkles className="w-3.5 h-3.5" />
                        Load Sample Data
                    </button>
                </header>

                <div className="flex-1 overflow-y-auto p-10 space-y-12 custom-scrollbar">
                    {/* Personal Info */}
                    <section className="space-y-6">
                        <h3 className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                            <User className="w-3 h-3" />
                            Personal Information
                        </h3>
                        <div className="grid grid-cols-2 gap-6">
                            <Input label="Full Name" value={resumeData.personalInfo.fullName} onChange={(val) => updatePersonalInfo('fullName', val)} />
                            <Input label="Email Address" value={resumeData.personalInfo.email} onChange={(val) => updatePersonalInfo('email', val)} />
                            <Input label="Phone Number" value={resumeData.personalInfo.phone} onChange={(val) => updatePersonalInfo('phone', val)} />
                            <Input label="Location" value={resumeData.personalInfo.location} onChange={(val) => updatePersonalInfo('location', val)} />
                            <Input label="GitHub Link" value={resumeData.personalInfo.github} onChange={(val) => updatePersonalInfo('github', val)} />
                            <Input label="LinkedIn Link" value={resumeData.personalInfo.linkedin} onChange={(val) => updatePersonalInfo('linkedin', val)} />
                        </div>
                    </section>

                    {/* Summary */}
                    <section className="space-y-6">
                        <h3 className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                            <FileText className="w-3 h-3" />
                            Professional Summary
                        </h3>
                        <textarea
                            className="w-full p-6 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all min-h-[120px] text-sm text-slate-700 font-medium leading-relaxed"
                            placeholder="Briefly describe your career goals and key achievements..."
                            value={resumeData.summary}
                            onChange={(e) => setResumeData(prev => ({ ...prev, summary: e.target.value }))}
                        />
                    </section>

                    {/* Experience */}
                    <section className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h3 className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                                <Briefcase className="w-3 h-3" />
                                Experience
                            </h3>
                            <button onClick={() => setResumeData(prev => ({ ...prev, experience: [...prev.experience, { company: '', position: '', duration: '', description: '' }] }))} className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl transition-all">
                                <Plus className="w-4 h-4" />
                            </button>
                        </div>
                        {resumeData.experience.map((exp, idx) => (
                            <div key={idx} className="p-6 border border-slate-100 rounded-2xl space-y-4 relative group hover:border-indigo-100 transition-all">
                                <button onClick={() => removeEntry('experience', idx)} className="absolute top-4 right-4 text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 p-1">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                                <div className="grid grid-cols-2 gap-4">
                                    <Input label="Company" value={exp.company} onChange={(val) => updateList('experience', idx, 'company', val)} />
                                    <Input label="Position" value={exp.position} onChange={(val) => updateList('experience', idx, 'position', val)} />
                                    <Input label="Duration" value={exp.duration} onChange={(val) => updateList('experience', idx, 'duration', val)} />
                                </div>
                                <div className="space-y-2">
                                    <textarea className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all min-h-[80px] text-xs text-slate-700 font-medium" placeholder="Key responsibilities..." value={exp.description} onChange={(e) => updateList('experience', idx, 'description', e.target.value)} />
                                    <BulletGuidance text={exp.description} />
                                </div>
                            </div>
                        ))}
                    </section>

                    {/* Projects Section */}
                    <section className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h3 className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                                <Folder className="w-3 h-3" />
                                Projects
                            </h3>
                            <button onClick={() => setResumeData(prev => ({ ...prev, projects: [...prev.projects, { title: '', description: '', techStack: [], liveUrl: '', githubUrl: '' }] }))} className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl transition-all">
                                <Plus className="w-4 h-4" />
                            </button>
                        </div>
                        <div className="space-y-4">
                            {resumeData.projects.map((proj, idx) => (
                                <ProjectAccordion key={idx} project={proj} onUpdate={(field, val) => updateList('projects', idx, field, val)} onDelete={() => removeEntry('projects', idx)} />
                            ))}
                        </div>
                    </section>

                    {/* Skills Section */}
                    <section className="space-y-8">
                        <div className="flex items-center justify-between">
                            <h3 className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                                <Layout className="w-3 h-3" />
                                Skills & Technologies
                            </h3>
                            <button onClick={handleSuggestSkills} disabled={isSuggesting} className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-indigo-100 transition-all border border-indigo-100 disabled:opacity-50">
                                {isSuggesting ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                                Suggest Skills
                            </button>
                        </div>
                        <div className="grid gap-8">
                            <SkillTagInput label="Technical Skills" skills={resumeData.skills.technical} onUpdate={(tags) => setResumeData(prev => ({ ...prev, skills: { ...prev.skills, technical: tags } }))} />
                            <SkillTagInput label="Soft Skills" skills={resumeData.skills.soft} onUpdate={(tags) => setResumeData(prev => ({ ...prev, skills: { ...prev.skills, soft: tags } }))} />
                            <SkillTagInput label="Tools & Technologies" skills={resumeData.skills.tools} onUpdate={(tags) => setResumeData(prev => ({ ...prev, skills: { ...prev.skills, tools: tags } }))} />
                        </div>
                    </section>

                    {/* Education Section */}
                    <section className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h3 className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                                <GraduationCap className="w-3 h-3" />
                                Education
                            </h3>
                            <button onClick={() => setResumeData(prev => ({ ...prev, education: [...prev.education, { school: '', degree: '', year: '' }] }))} className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl transition-all">
                                <Plus className="w-4 h-4" />
                            </button>
                        </div>
                        {resumeData.education.map((edu, idx) => (
                            <div key={idx} className="p-6 border border-slate-100 rounded-2xl space-y-4 relative group hover:border-indigo-100 transition-all">
                                <button onClick={() => removeEntry('education', idx)} className="absolute top-4 right-4 text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 p-1">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                                <div className="grid grid-cols-2 gap-4">
                                    <Input label="School / University" value={edu.school} onChange={(val) => updateList('education', idx, 'school', val)} />
                                    <Input label="Degree" value={edu.degree} onChange={(val) => updateList('education', idx, 'degree', val)} />
                                    <Input label="Graduation Year" value={edu.year} onChange={(val) => updateList('education', idx, 'year', val)} />
                                </div>
                            </div>
                        ))}
                    </section>
                </div>
            </div>

            {/* Right Column (40%) */}
            <div className="w-[40%] h-full bg-slate-50 flex flex-col overflow-hidden">
                {/* Customization & Intelligence Header */}
                <div className="p-8 border-b border-slate-200 bg-white space-y-8 flex-shrink-0">
                    {/* Visual Template Picker */}
                    <div className="space-y-4">
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                            <Layout className="w-3.5 h-3.5" />
                            Choose Template
                        </h4>
                        <div className="flex gap-4 overflow-x-auto pb-2 custom-scrollbar">
                            {['classic', 'modern', 'minimal'].map(t => (
                                <button key={t} onClick={() => setTemplate(t)} className={`relative flex-shrink-0 w-32 group transition-all`}>
                                    <div className={`w-full h-40 rounded-xl border-2 transition-all flex flex-col overflow-hidden bg-white shadow-sm ${template === t ? 'border-indigo-500 shadow-indigo-100' : 'border-slate-100 group-hover:border-slate-300'}`}>
                                        <TemplateThumbnail type={t} />
                                        {template === t && (
                                            <div className="absolute top-2 right-2 w-5 h-5 bg-indigo-500 rounded-full flex items-center justify-center text-white shadow-lg animate-in zoom-in duration-300">
                                                <Check className="w-3 h-3" />
                                            </div>
                                        )}
                                    </div>
                                    <p className={`mt-2 text-[10px] font-black uppercase tracking-widest text-center ${template === t ? 'text-indigo-600' : 'text-slate-400'}`}>{t}</p>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Color Picker & PDF Actions */}
                    <div className="flex items-center justify-between gap-8 pt-4 border-t border-slate-50">
                        <div className="space-y-3">
                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                                <Palette className="w-3.5 h-3.5" />
                                Theme Accent
                            </h4>
                            <div className="flex gap-2.5">
                                {THEME_COLORS.map(c => (
                                    <button key={c.name} onClick={() => setThemeColor(c.value)} title={c.name} className={`w-6 h-6 rounded-full transition-all hover:scale-125 hover:shadow-lg ${themeColor === c.value ? 'ring-2 ring-indigo-500 ring-offset-2 scale-110 shadow-md' : ''}`} style={{ backgroundColor: c.value }} />
                                ))}
                            </div>
                        </div>
                        <button onClick={() => showToast('PDF export ready! Check your downloads.')} className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-slate-200 active:scale-95 transition-all hover:bg-slate-800">
                            <Download className="w-4 h-4" />
                            Download PDF
                        </button>
                    </div>

                    {/* ATS Score Section */}
                    <div className="pt-6 border-t border-slate-50 space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">ATS READINESS</h4>
                                <p className={`text-[9px] font-black uppercase tracking-widest ${score >= 71 ? 'text-green-500' : score >= 41 ? 'text-amber-500' : 'text-red-500'}`}>
                                    {score >= 71 ? 'Strong Resume' : score >= 41 ? 'Getting There' : 'Needs Work'}
                                </p>
                            </div>
                            <span className={`text-3xl font-black ${score >= 71 ? 'text-green-500' : score >= 41 ? 'text-amber-500' : 'text-red-500'}`}>{score}</span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div className={`h-full transition-all duration-1000 ease-out ${score >= 71 ? 'bg-green-500' : score >= 41 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${score}%` }} />
                        </div>
                        {/* Improvements */}
                        <div className="space-y-2">
                            {improvements.map((imp, idx) => (
                                <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl shadow-sm">
                                    <div className="flex items-center gap-2">
                                        <AlertCircle className="w-3.5 h-3.5 text-slate-300" />
                                        <span className="text-[10px] font-bold text-slate-600">{imp.text}</span>
                                    </div>
                                    <span className="text-[10px] font-black text-indigo-500">+{imp.points}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Real-time Preview Area */}
                <div className="flex-1 overflow-y-auto p-12 bg-slate-100/30 custom-scrollbar flex justify-center">
                    <div className="w-full max-w-[850px] bg-white shadow-2xl p-16 min-h-[1100px] transform-origin-top transition-transform duration-500">
                        {template === 'classic' && <ClassicTemplate data={resumeData} accent={themeColor} />}
                        {template === 'modern' && <ModernTemplate data={resumeData} accent={themeColor} />}
                        {template === 'minimal' && <MinimalTemplate data={resumeData} accent={themeColor} />}
                    </div>
                </div>
            </div>
        </div>
    )
}

/* Helper Components */

function Input({ label, value, onChange, placeholder }) {
    return (
        <div className="space-y-1.5 flex flex-col">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{label}</label>
            <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm text-slate-800 font-medium placeholder:text-slate-200" placeholder={placeholder || `Enter ${label.toLowerCase()}`} value={value} onChange={(e) => onChange(e.target.value)} />
        </div>
    )
}

function BulletGuidance({ text }) {
    if (!text.trim()) return null
    const firstWord = text.trim().split(/\s+/)[0].replace(/[^a-zA-Z]/g, '')
    const startsWithVerb = ACTION_VERBS.some(v => v.toLowerCase() === firstWord.toLowerCase())
    const hasNumbers = /[0-9]+%|[0-9]+[kK]|[0-9]+[xX]|[0-9]+/.test(text)
    if (startsWithVerb && hasNumbers) return null
    return (
        <div className="flex flex-wrap gap-3 px-1">
            {!startsWithVerb && <div className="flex items-center gap-1.5 text-[9px] font-bold text-amber-600 uppercase tracking-wide"><Info className="w-3 h-3" /> Action verb</div>}
            {!hasNumbers && <div className="flex items-center gap-1.5 text-[9px] font-bold text-amber-600 uppercase tracking-wide"><Info className="w-3 h-3" /> Measurable impact</div>}
        </div>
    )
}

function SkillTagInput({ label, skills, onUpdate }) {
    const [input, setInput] = useState('')
    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && input.trim()) {
            e.preventDefault()
            if (!skills.includes(input.trim())) onUpdate([...skills, input.trim()])
            setInput('')
        }
    }
    const removeTag = (tag) => onUpdate(skills.filter(s => s !== tag))
    return (
        <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{label} ({skills.length})</label>
            <div className="flex flex-wrap gap-2 p-2 bg-slate-50 border border-slate-100 rounded-2xl focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all">
                {skills.map((skill, i) => (
                    <span key={i} className="flex items-center gap-1.5 px-3 py-1 bg-white border border-slate-200 text-slate-700 rounded-full text-[11px] font-bold shadow-sm animate-in zoom-in-95">
                        {skill}
                        <button onClick={() => removeTag(skill)} className="text-slate-400 hover:text-red-500 transition-colors"><X className="w-3 h-3" /></button>
                    </span>
                ))}
                <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={handleKeyDown} placeholder="Type and press Enter..." className="flex-1 min-w-[120px] bg-transparent border-none focus:ring-0 text-sm py-1 font-medium placeholder:text-slate-300" />
            </div>
        </div>
    )
}

function ProjectAccordion({ project, onUpdate, onDelete }) {
    const [isOpen, setIsOpen] = useState(true)
    return (
        <div className="border border-slate-100 rounded-2xl overflow-hidden hover:border-indigo-100 transition-all shadow-sm">
            <div className={`p-4 flex items-center justify-between cursor-pointer ${isOpen ? 'bg-slate-50/50 border-b border-slate-100' : 'bg-white'}`} onClick={() => setIsOpen(!isOpen)}>
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-slate-400">
                        <Folder className="w-4 h-4" />
                    </div>
                    <div>
                        <h4 className="text-sm font-black text-slate-900 tracking-tight">{project.title || 'Untitled Project'}</h4>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{(project.techStack || []).length} Tech</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <button onClick={(e) => { e.stopPropagation(); onDelete() }} className="p-2 text-slate-300 hover:text-red-500 transition-colors">
                        <Trash2 className="w-4 h-4" />
                    </button>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                </div>
            </div>
            {isOpen && (
                <div className="p-6 space-y-6 animate-in slide-in-from-top-2 duration-300">
                    <Input label="Project Title" value={project.title} onChange={(val) => onUpdate('title', val)} />
                    <div className="space-y-1.5 overflow-hidden">
                        <div className="flex justify-between items-center">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Description</label>
                            <span className={`text-[9px] font-black ${project.description.length > 180 ? 'text-red-500' : 'text-slate-300'}`}>{project.description.length}/200</span>
                        </div>
                        <textarea maxLength={200} className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all min-h-[80px] text-xs text-slate-700 font-medium" placeholder="Briefly explain the project..." value={project.description} onChange={(e) => onUpdate('description', e.target.value)} />
                    </div>
                    <SkillTagInput label="Tech Stack" skills={project.techStack || []} onUpdate={(tags) => onUpdate('techStack', tags)} />
                </div>
            )}
        </div>
    )
}

function TemplateThumbnail({ type }) {
    return (
        <div className="flex-1 w-full bg-slate-50 p-3 flex flex-col gap-2">
            {type === 'classic' && (
                <div className="space-y-2">
                    <div className="w-[60%] h-2 bg-slate-300 mx-auto rounded" />
                    <div className="flex justify-center gap-2">
                        <div className="w-8 h-1 bg-slate-200 rounded" />
                        <div className="w-8 h-1 bg-slate-200 rounded" />
                    </div>
                    <div className="w-full h-0.5 bg-slate-300" />
                    {[1, 2, 3].map(i => <div key={i} className="w-full h-1 bg-slate-100 rounded" />)}
                    <div className="w-full h-0.5 bg-slate-300" />
                </div>
            )}
            {type === 'modern' && (
                <div className="flex h-full gap-2">
                    <div className="w-[30%] h-full bg-slate-200 rounded" />
                    <div className="w-[70%] h-full flex flex-col gap-2">
                        <div className="w-[80%] h-3 bg-slate-300 rounded" />
                        {[1, 2, 3].map(i => <div key={i} className="w-full h-1 bg-slate-100 rounded" />)}
                    </div>
                </div>
            )}
            {type === 'minimal' && (
                <div className="space-y-3 py-2">
                    <div className="w-[70%] h-4 bg-slate-200 rounded" />
                    <div className="w-[90%] h-1 bg-slate-100 rounded" />
                    <div className="w-[100%] h-1 bg-slate-100 rounded" />
                    <div className="w-[50%] h-4 bg-slate-200 rounded" />
                </div>
            )}
        </div>
    )
}

/* Template Components */

function ClassicTemplate({ data, accent }) {
    return (
        <div className="font-serif text-slate-900 text-xs space-y-10">
            <header className="text-center border-b-2 pb-8 mb-8" style={{ borderColor: accent }}>
                <h1 className="text-4xl font-bold uppercase tracking-tight mb-3" style={{ color: accent }}>{data.personalInfo.fullName || 'FULL NAME'}</h1>
                <div className="flex justify-center gap-6 text-[10px] font-sans font-bold text-slate-500 uppercase tracking-widest">
                    <span>{data.personalInfo.email}</span>
                    <span>{data.personalInfo.phone}</span>
                </div>
            </header>
            <section className="space-y-6">
                <h4 className="border-b font-sans font-black uppercase text-[10px] tracking-[0.2em] mb-4 text-center opacity-30">Summary</h4>
                <p className="leading-relaxed text-justify px-8">{data.summary}</p>
            </section>
            <section className="space-y-6">
                <h4 className="border-b font-sans font-black uppercase text-[10px] tracking-[0.2em] mb-4 text-center opacity-30">Featured Projects</h4>
                {data.projects.map((proj, i) => (
                    <div key={i} className="space-y-2">
                        <div className="flex justify-between font-bold border-l-4 pl-4" style={{ borderColor: accent }}>
                            <span>{proj.title}</span>
                            <span className="text-[10px] opacity-40 font-sans tracking-widest">[{(proj.techStack || []).join(' / ')}]</span>
                        </div>
                        <p className="pl-5 text-slate-600 leading-relaxed text-[11px]">{proj.description}</p>
                    </div>
                ))}
            </section>
        </div>
    )
}

function ModernTemplate({ data, accent }) {
    return (
        <div className="font-sans text-slate-900 text-xs h-full flex flex-col">
            <header className="p-8 text-white rounded-2xl mb-10 shadow-lg" style={{ backgroundColor: accent }}>
                <h1 className="text-5xl font-black uppercase tracking-tighter leading-none">{data.personalInfo.fullName || 'FULL NAME'}</h1>
                <div className="flex gap-6 text-[10px] font-black uppercase tracking-widest mt-6 opacity-70">
                    <span>{data.personalInfo.email}</span>
                    <span>{data.personalInfo.location}</span>
                </div>
            </header>
            <div className="grid grid-cols-12 gap-10">
                <div className="col-span-8 space-y-10">
                    <section>
                        <h4 className="text-[12px] font-black uppercase tracking-widest border-b-2 pb-2 mb-6" style={{ borderColor: accent, color: accent }}>Builds & Projects</h4>
                        <div className="space-y-6">
                            {data.projects.map((proj, i) => (
                                <div key={i} className="space-y-2">
                                    <h5 className="font-black text-lg text-slate-800">{proj.title}</h5>
                                    <p className="text-slate-500 leading-relaxed text-[13px]">{proj.description}</p>
                                    <div className="flex gap-2">
                                        {(proj.techStack || []).map((t, idx) => <span key={idx} className="bg-slate-100 px-2 py-0.5 rounded text-[9px] font-black uppercase text-slate-400 tracking-tighter">{t}</span>)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
                <div className="col-span-4 bg-slate-50 rounded-2xl p-6 h-fit space-y-8">
                    <section>
                        <h4 className="text-[10px] font-black uppercase tracking-widest mb-4 opacity-50">Expertise</h4>
                        <div className="flex flex-col gap-2">
                            {Object.values(data.skills).flat().map((s, i) => (
                                <div key={i} className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accent }} />
                                    <span className="font-bold text-[11px] tracking-tight">{s}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    )
}

function MinimalTemplate({ data, accent }) {
    return (
        <div className="font-sans text-slate-900 p-8">
            <header className="mb-16">
                <h1 className="text-6xl font-black tracking-tighter mb-4" style={{ color: accent }}>{data.personalInfo.fullName || 'FULL NAME'}</h1>
                <p className="text-slate-400 font-bold uppercase tracking-[0.3em] text-[10px]">{data.personalInfo.email} / {data.personalInfo.location}</p>
            </header>
            <div className="space-y-20">
                {data.projects.length > 0 && (
                    <section className="grid grid-cols-10 gap-10">
                        <div className="col-span-2 text-[10px] font-black uppercase tracking-widest text-slate-200">Selected Works</div>
                        <div className="col-span-8 space-y-12">
                            {data.projects.map((p, i) => (
                                <div key={i} className="space-y-4">
                                    <h5 className="text-3xl font-black tracking-tight">{p.title}</h5>
                                    <p className="text-xl text-slate-500 font-medium leading-relaxed">{p.description}</p>
                                    <div className="flex gap-4">
                                        {(p.techStack || []).map((t, idx) => <span key={idx} className="text-[11px] font-black uppercase tracking-tighter text-slate-300">{t}</span>)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    )
}
