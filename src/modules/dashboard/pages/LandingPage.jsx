import { Link } from 'react-router-dom'
import { Code2, Video, BarChart3 } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Hero */}
      <header className="flex-1 flex flex-col justify-center items-center px-6 py-24 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
          Ace Your Placement
        </h1>
        <p className="mt-4 text-lg md:text-xl text-slate-600 max-w-xl">
          Practice, assess, and prepare for your dream job
        </p>
        <Link
          to="/dashboard"
          className="mt-8 inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium text-white bg-primary hover:bg-primary-hover transition-colors"
        >
          Get Started
        </Link>
      </header>

      {/* Features grid */}
      <section className="px-6 py-16 bg-white border-t border-slate-200">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          <div className="p-6 rounded-xl border border-slate-200 bg-slate-50/50 hover:border-primary/30 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <Code2 className="w-6 h-6" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-slate-900">Practice Problems</h2>
            <p className="mt-2 text-slate-600">
              Solve curated problems and build your coding foundation.
            </p>
          </div>
          <div className="p-6 rounded-xl border border-slate-200 bg-slate-50/50 hover:border-primary/30 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <Video className="w-6 h-6" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-slate-900">Mock Interviews</h2>
            <p className="mt-2 text-slate-600">
              Simulate real interviews with timed mock sessions.
            </p>
          </div>
          <div className="p-6 rounded-xl border border-slate-200 bg-slate-50/50 hover:border-primary/30 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <BarChart3 className="w-6 h-6" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-slate-900">Track Progress</h2>
            <p className="mt-2 text-slate-600">
              See your growth with clear stats and insights.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 px-6 border-t border-slate-200 text-center text-slate-500 text-sm">
        © {new Date().getFullYear()} Placement Prep. All rights reserved.
      </footer>
    </div>
  )
}
