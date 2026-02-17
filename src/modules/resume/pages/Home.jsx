import { Link } from 'react-router-dom'
import { Rocket, ArrowRight, Shield, Zap, Layout } from 'lucide-react'

export default function Home() {
    return (
        <div className="min-h-full flex flex-col bg-white overflow-hidden relative">
            {/* Background Ornaments */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-indigo-50 rounded-full blur-[120px] opacity-50" />
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-purple-50 rounded-full blur-[100px] opacity-30" />

            {/* Hero Section */}
            <section className="relative flex-1 flex flex-col items-center justify-center px-6 py-24 text-center max-w-5xl mx-auto z-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 rounded-full border border-indigo-100 text-indigo-600 font-bold text-xs uppercase tracking-widest mb-8 animate-in fade-in slide-in-from-bottom-2 duration-700">
                    <Zap className="w-3.5 h-3.5" />
                    ATS-Buster AI — Build Track
                </div>

                <h1 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter leading-none mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    Beat the ATS <br />
                    <span className="text-indigo-600 italic">in 60 Seconds.</span>
                </h1>

                <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto mb-12 font-medium leading-relaxed animate-in fade-in slide-in-from-bottom-6 duration-700">
                    Stop getting rejected by bots. Our AI-driven engine analyzes job descriptions and optimizes your resume for maximum impact.
                </p>

                <div className="flex flex-col md:flex-row items-center gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700">
                    <Link
                        to="/resume/builder"
                        className="group flex items-center gap-3 px-10 py-5 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-[0.2em] text-xs transition-all hover:bg-slate-800 shadow-2xl shadow-slate-200 active:scale-95"
                    >
                        Upload Your Resume
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
                    </Link>
                    <Link
                        to="/rb/proof"
                        className="px-10 py-5 bg-white text-slate-600 border border-slate-200 rounded-2xl font-black uppercase tracking-[0.2em] text-xs transition-all hover:bg-slate-50 active:scale-95"
                    >
                        View Project Proof
                    </Link>
                </div>
            </section>

            {/* How it Works - Step 2 */}
            <section className="px-6 py-24 bg-slate-50 relative z-10 border-y border-slate-200">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.3em] mb-4">Process</h2>
                        <h3 className="text-4xl font-black text-slate-900 tracking-tight">How it Works</h3>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { step: '01', title: 'Paste Job Description', desc: 'Our AI scans the JD for critical keywords and requirements.', icon: FileText },
                            { step: '02', title: 'Upload Resume', desc: 'Securely upload your experience for a deep structural audit.', icon: Rocket },
                            { step: '03', title: 'Get AI Score', desc: 'Instant feedback with missing skills and ATS readiness score.', icon: Zap }
                        ].map((item, idx) => (
                            <div key={idx} className="group p-8 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500">
                                <div className="flex items-center justify-between mb-8">
                                    <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center group-hover:bg-indigo-600 transition-colors duration-500">
                                        <item.icon className="w-6 h-6 text-indigo-600 group-hover:text-white transition-colors duration-500" />
                                    </div>
                                    <span className="text-4xl font-black text-slate-100 group-hover:text-indigo-50 transition-colors duration-500">{item.step}</span>
                                </div>
                                <h4 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h4>
                                <p className="text-slate-500 text-sm font-medium leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="px-6 py-20 relative z-10 bg-white">
                <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
                    <div className="p-8 bg-slate-50 border border-slate-100 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                        <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center mb-6">
                            <Layout className="w-6 h-6 text-indigo-600" />
                        </div>
                        <h3 className="text-lg font-black text-slate-900 mb-2 uppercase tracking-tight">Structured Layout</h3>
                        <p className="text-slate-500 text-sm font-medium">Industry-standard templates that pass Applicant Tracking Systems with ease.</p>
                    </div>
                    <div className="p-8 bg-slate-50 border border-slate-100 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                        <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center mb-6">
                            <Shield className="w-6 h-6 text-purple-600" />
                        </div>
                        <h3 className="text-lg font-black text-slate-900 mb-2 uppercase tracking-tight">Total Privacy</h3>
                        <p className="text-slate-500 text-sm font-medium">Your data stays in the browser. We don't store your personal information on our servers.</p>
                    </div>
                    <div className="p-8 bg-slate-50 border border-slate-100 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                        <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center mb-6">
                            <Rocket className="w-6 h-6 text-indigo-600" />
                        </div>
                        <h3 className="text-lg font-black text-slate-900 mb-2 uppercase tracking-tight">Instant Preview</h3>
                        <p className="text-slate-500 text-sm font-medium">See live changes as you type. Real-time feedback for a seamless building experience.</p>
                    </div>
                </div>
            </section>
        </div>
    )
}
