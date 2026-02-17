import { db } from '@/config/db'
import { useOutletContext, useLocation, useNavigate } from 'react-router-dom'
import { Card, CardContent } from '@/shared/components/ui/card'
import { CheckCircle2, Copy, ArrowRight, AlertTriangle, ExternalLink, Sparkles, Terminal } from 'lucide-react'
import { useState, useEffect } from 'react'

const STEP_CONTENT = {
    '01-problem': {
        title: 'The Problem',
        description: 'Define the core problem we are solving with AI.',
        content: (
            <div className="space-y-6 text-slate-700 leading-relaxed">
                <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-xl">
                    <p className="text-indigo-900 font-medium italic">"75% of resumes are rejected by ATS before a human even sees them."</p>
                </div>
                <p>Modern job seekers face a massive hurdle: <strong>Applicant Tracking Systems (ATS)</strong>. These systems scan for specific keywords and formatting. If a resume doesn't match the job description (JD) perfectly, it's discarded.</p>
                <h3 className="text-lg font-bold text-slate-900 mt-6">Core Challenges</h3>
                <ul className="space-y-3">
                    <li className="flex gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 shrink-0" />
                        <span><strong>Manual Effort:</strong> Tailoring a resume for every job takes hours.</span>
                    </li>
                    <li className="flex gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 shrink-0" />
                        <span><strong>Keyword Gap:</strong> Missing even one critical skill can result in immediate rejection.</span>
                    </li>
                    <li className="flex gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 shrink-0" />
                        <span><strong>Formatting Traps:</strong> Complex layouts often break ATS parsers.</span>
                    </li>
                </ul>
            </div>
        ),
        lovableTask: 'Build a premium landing page for "ATS-Buster AI". Include a hero section with the headline "Beat the ATS in 60 Seconds" and a clear Call-to-Action button to "Upload Your Resume". Use a sleek indigo and slate color palette.',
    },
    '02-market': {
        title: 'Market Analysis',
        description: 'Understand the landscape and target audience.',
        content: (
            <div className="space-y-6 text-slate-700">
                <p>The recruitment tech market is expanding rapidly. While tools like Jobscan exist, they are often complex or expensive for freshers.</p>
                <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
                        <h4 className="font-bold text-slate-900 text-sm mb-1 text-center uppercase tracking-wider">Primary Target</h4>
                        <p className="text-xs text-slate-500 text-center">College students & early-career professionals in tech.</p>
                    </div>
                    <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
                        <h4 className="font-bold text-slate-900 text-sm mb-1 text-center uppercase tracking-wider">Market Gap</h4>
                        <p className="text-xs text-slate-500 text-center">Affordable, instant AI-driven tailored suggestions.</p>
                    </div>
                </div>
            </div>
        ),
        lovableTask: 'Create a "How it Works" section with 3 steps: 1. Paste Job Description, 2. Upload Resume, 3. Get AI Score. Use a modern grid layout with clean icons and subtle hover animations.',
    },
    '03-architecture': {
        title: 'System Architecture',
        description: 'Design the tech stack and data flow.',
        content: (
            <div className="space-y-6">
                <p className="text-slate-700">A robust AI application requires a scalable frontend and a secure way to process sensitive resume data.</p>
                <div className="overflow-hidden border border-slate-200 rounded-xl">
                    <table className="w-full text-sm">
                        <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                            <tr>
                                <th className="px-4 py-3 text-left">Layer</th>
                                <th className="px-4 py-3 text-left">Technology</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 italic">
                            <tr>
                                <td className="px-4 py-3 font-medium text-slate-900">Frontend</td>
                                <td className="px-4 py-3">React + Vite + Tailwind CSS</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-3 font-medium text-slate-900">AI Logic</td>
                                <td className="px-4 py-3">OpenAI / LLM Integration</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-3 font-medium text-slate-900">Storage</td>
                                <td className="px-4 py-3">LocalStorage (Browser-safe)</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        ),
        lovableTask: 'Implement the core dashboard navigation. Create a sidebar that allows users to toggle between "Resume Scan", "Optimization History", and "My Profile". Ensure it looks premium on both mobile and desktop.',
    },
    '04-hld': {
        title: 'High Level Design',
        description: 'Map out the core components and modules.',
        content: (
            <div className="space-y-4">
                <p className="text-slate-700">We need to define the data flow from raw input to AI analysis.</p>
                <div className="p-6 bg-slate-900 rounded-xl font-mono text-xs text-indigo-400 space-y-2">
                    <div>[Input] JD + Resume PDF</div>
                    <div className="pl-4 border-l border-slate-700 text-slate-500">↓ Text Extraction Module</div>
                    <div>[Process] AI Keyword Matching</div>
                    <div className="pl-4 border-l border-slate-700 text-slate-500">↓ Scoring Algorithm</div>
                    <div>[Output] Score + Gaps + Suggestions</div>
                </div>
            </div>
        ),
        lovableTask: 'Create the "Resume Scan" main view. Add a large, interactive drag-and-drop file upload zone. Design it with a dotted border, a centered upload icon, and a "supported formats: PDF" label.',
    },
    '05-lld': {
        title: 'Low Level Design',
        description: 'Define detailed logic and component props.',
        content: <p className="text-slate-700 leading-relaxed">Design the detailed component hierarchy: `ResumeUploader` (handling file state), `AnalysisResult` (rendering the JSON structure), `KeywordGauge` (visualizing the match percentage).</p>,
        lovableTask: 'Implement the "Mock Analysis" state. When a file is dropped, show a beautiful progress bar or a spinning AI icon that says "Analyzing your resume...". After 3 seconds, transition to a placeholder results view.',
    },
    '06-build': {
        title: 'Build Phase',
        description: 'Assemble the core logic and UI.',
        content: <p className="text-slate-700 leading-relaxed">Connect the UI components to the state management layer. Ensure the JD and Resume text can be passed to the AI prompt generator.</p>,
        lovableTask: 'Build the "AI Analysis Result" page. Show a circular match score (e.g., 85%), a list of "Matching Keywords", and a critical list of "Missing Skills" highlighted in red.',
    },
    '07-test': {
        title: 'Testing',
        description: 'Verify edge cases and fix bugs.',
        content: <p className="text-slate-700 leading-relaxed">Test how the AI handles different file sizes and variations in Job Descriptions. Implement error boundaries for API failures.</p>,
        lovableTask: 'Add "Real-time Feedback" bubbles. When a user pastes a JD, show a small "Word Count" and "Complexity" badge instantly using basic JS logic.',
    },
    '08-ship': {
        title: 'Ship Prep',
        description: 'Final polish and deployment ready.',
        content: <p className="text-slate-700 leading-relaxed">Clean up the CSS, add loading skeletons, and ensure the app is lightning fast on edge deployments.</p>,
        lovableTask: 'Final Polish: Add a "Download Optimized PDF" button clearly visible in the results. Ensure all transitions are smooth (use framer-motion or CSS transitions) for a premium feel.',
    },
}

export default function RBStep() {
    const { STEPS, currentStepIndex, unlockedSteps } = useOutletContext()
    const location = useLocation()
    const navigate = useNavigate()

    const stepKey = location.pathname.split('/').pop()
    const data = STEP_CONTENT[stepKey] || { title: 'Unknown', content: 'Step not found', lovableTask: '' }

    const [artifact, setArtifact] = useState('')
    const [copyFeedback, setCopyFeedback] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    const stepNumber = currentStepIndex + 1
    const artifactKey = `rb_step_${stepNumber}_artifact`
    const isCompleted = unlockedSteps.includes(STEPS[currentStepIndex + 1]?.path) || !!db.get(artifactKey)

    useEffect(() => {
        const saved = db.get(artifactKey)
        setArtifact(saved || '')
    }, [stepKey])

    const handleCopy = () => {
        navigator.clipboard.writeText(data.lovableTask).then(() => {
            setCopyFeedback('Copied!')
            setTimeout(() => setCopyFeedback(''), 2000)
        })
    }

    const handleArtifactSubmit = () => {
        if (!artifact.trim() || isSubmitting) return

        setIsSubmitting(true)
        // Simulate a slight delay for "verification" feel
        setTimeout(() => {
            db.set(artifactKey, artifact)
            setIsSubmitting(false)
            // Refresh logic to update parent sidebar/progress
            window.location.reload()
        }, 800)
    }

    return (
        <div className="flex h-full w-full overflow-hidden">
            {/* Left: Workspace Content (70%) */}
            <div className="w-[70%] flex flex-col h-full bg-white relative overflow-hidden border-r border-slate-200">
                {/* Fixed Header in Workspace */}
                <div className="px-10 py-8 border-b border-slate-100 bg-slate-50/30 flex-shrink-0">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest bg-indigo-50 px-2 py-0.5 rounded">CONTEXT HEADER</span>
                        <div className="h-px flex-1 bg-slate-100" />
                    </div>
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight">{data.title}</h2>
                    <p className="text-slate-500 mt-1 font-medium">{data.description}</p>
                </div>

                {/* Scrollable Workspace Body */}
                <div className="flex-1 overflow-y-auto p-10 custom-scrollbar pb-32">
                    <div className="max-w-3xl animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {data.content}

                        <div className="mt-12 p-6 bg-indigo-900 rounded-2xl text-white shadow-xl shadow-indigo-200 relative overflow-hidden group">
                            <Sparkles className="absolute top-4 right-4 w-12 h-12 text-white/10 group-hover:scale-110 transition-transform duration-500" />
                            <div className="relative z-10">
                                <h4 className="font-bold flex items-center gap-2 mb-3 tracking-widest uppercase text-xs">
                                    <Terminal className="w-4 h-4 text-indigo-300" />
                                    {`>_ Main workspace`}
                                </h4>
                                <p className="text-indigo-100 text-sm leading-relaxed mb-6">
                                    Read the technical context above, then use the <strong>Build Panel</strong> on the right to implement this step in Lovable. Once you obtain your screenshot/link, paste it to unlock the next phase.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right: Build Panel (30%) */}
            <div className="w-[30%] bg-slate-50 border-l border-slate-200 flex flex-col h-full z-10">
                <div className="h-16 flex items-center px-6 border-b border-slate-200 bg-white flex-shrink-0">
                    <div className="flex items-center gap-2">
                        <Terminal className="w-4 h-4 text-slate-400" />
                        <span className="text-xs font-black text-slate-900 uppercase tracking-widest">{`>_ BUILD PANEL`}</span>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-8 custom-scrollbar">
                    {/* Prompt Box */}
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest font-black">COPY THIS INTO LOVABLE</label>
                            {copyFeedback && <span className="text-[10px] font-bold text-green-500 uppercase">{copyFeedback}</span>}
                        </div>
                        <div className="group relative">
                            <div className="absolute -inset-0.5 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500" />
                            <div className="relative p-4 bg-white border border-slate-200 rounded-2xl shadow-sm">
                                <p className="text-[13px] text-slate-700 italic leading-relaxed mb-4 font-medium">
                                    "{data.lovableTask}"
                                </p>
                                <button
                                    onClick={handleCopy}
                                    className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-black uppercase tracking-[0.2em] rounded-lg transition-all flex items-center justify-center gap-2 shadow-md active:scale-[0.98]"
                                >
                                    <Copy className="w-3 h-3" />
                                    COPY
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* External Link */}
                    <div className="px-5 py-5 bg-white border border-slate-200 rounded-2xl shadow-sm flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">
                                <Sparkles className="w-5 h-5 text-indigo-500" />
                            </div>
                            <span className="text-[11px] font-black text-slate-900 uppercase tracking-widest">STUDIO</span>
                        </div>
                        <a
                            href="https://lovable.dev"
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-slate-800 transition-all shadow-md active:scale-95"
                        >
                            BUILD IN LOVABLE
                            <ExternalLink className="w-3 h-3" />
                        </a>
                    </div>

                    {/* Artifact Submission */}
                    <div className="mt-auto pt-8 border-t border-slate-200 flex flex-col gap-4 mb-24">
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">IT WORKED / ERROR / ADD SCREENSHOT</label>
                        </div>

                        {isCompleted ? (
                            <div className="p-4 bg-green-500 text-white rounded-2xl shadow-lg shadow-green-100 animate-in zoom-in duration-300">
                                <div className="flex items-center gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-white" />
                                    <span className="font-black uppercase text-[10px] tracking-widest">Verified</span>
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-col gap-3">
                                <input
                                    type="text"
                                    value={artifact}
                                    onChange={(e) => setArtifact(e.target.value)}
                                    placeholder="Paste screenshot URL here..."
                                    className="w-full px-4 py-3.5 text-xs bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium placeholder:text-slate-300"
                                />
                                <button
                                    onClick={handleArtifactSubmit}
                                    disabled={!artifact.trim() || isSubmitting}
                                    className="w-full py-4 bg-primary text-white text-[10px] font-black uppercase tracking-[0.25em] rounded-2xl hover:bg-primary/90 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-2 active:scale-[0.98]"
                                >
                                    {isSubmitting ? (
                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    ) : (
                                        <>VERIFY <ArrowRight className="w-3 h-3" /></>
                                    )}
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
