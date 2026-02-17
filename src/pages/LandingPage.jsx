import { Link } from 'react-router-dom'
import { FileText, Rocket, LayoutDashboard } from 'lucide-react'

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col">
            {/* Header */}
            <header className="py-16 text-center">
                <h1 className="text-5xl font-black text-slate-900 mb-4">
                    KodNest <span className="text-indigo-600">Premium</span>
                </h1>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto px-4">
                    The ultimate ecosystem for job seekers. Analyze job descriptions, build premium resumes, and master your technical interviews in one place.
                </p>
                <Link
                    to="/dashboard"
                    className="inline-block mt-8 px-8 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-slate-800 transition-colors shadow-lg"
                >
                    Access Dashboard
                </Link>
            </header>

            {/* App Cards */}
            <main className="flex-1 max-w-6xl mx-auto px-6 pb-16 w-full">
                <div className="grid md:grid-cols-3 gap-6">
                    {/* Job Notification Tracker */}
                    <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col">
                        <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mb-6">
                            <LayoutDashboard className="w-7 h-7 text-blue-600" />
                        </div>
                        <h2 className="text-xl font-bold text-slate-900 mb-3">Job Notification Tracker</h2>
                        <p className="text-sm text-slate-600 mb-6 flex-1">
                            Paste job notifications to extract skills, generate checklists, and track your application readiness.
                        </p>
                        <Link
                            to="/dashboard"
                            className="block text-center py-3 px-6 bg-blue-600 text-white rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-blue-700 transition-colors"
                        >
                            START TRACKING
                        </Link>
                    </div>

                    {/* AI Resume Builder */}
                    <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col">
                        <div className="w-14 h-14 rounded-xl bg-indigo-100 flex items-center justify-center mb-6">
                            <FileText className="w-7 h-7 text-indigo-600" />
                        </div>
                        <h2 className="text-xl font-bold text-slate-900 mb-3">AI Resume Builder</h2>
                        <p className="text-sm text-slate-600 mb-6 flex-1">
                            Create high-impact, ATS-optimized resumes with real-time scoring, tailored suggestions, and professional PDF templates.
                        </p>
                        <Link
                            to="/resume/builder"
                            className="block text-center py-3 px-6 bg-indigo-600 text-white rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-indigo-700 transition-colors"
                        >
                            BUILD RESUME
                        </Link>
                    </div>

                    {/* Placement Prep */}
                    <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col">
                        <div className="w-14 h-14 rounded-xl bg-purple-100 flex items-center justify-center mb-6">
                            <Rocket className="w-7 h-7 text-purple-600" />
                        </div>
                        <h2 className="text-xl font-bold text-slate-900 mb-3">Placement Prep</h2>
                        <p className="text-sm text-slate-600 mb-6 flex-1">
                            Practice DSA problems, simulate mock interviews, and track your readiness across all technical domains to land your dream job.
                        </p>
                        <Link
                            to="/rb"
                            className="block text-center py-3 px-6 bg-purple-600 text-white rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-purple-700 transition-colors"
                        >
                            START PREP
                        </Link>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="py-8 text-center text-sm text-slate-500">
                <p>© 2024 KodNest Premium. All rights reserved.</p>
            </footer>
        </div>
    )
}
