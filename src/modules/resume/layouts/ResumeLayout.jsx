import { NavLink, Outlet } from 'react-router-dom'
import { FileText, Eye, ShieldCheck, Rocket } from 'lucide-react'
import AppSwitcher from '@/shared/components/AppSwitcher'

export default function ResumeLayout() {
    return (
        <div className="min-h-screen bg-slate-50 font-sans flex flex-col">
            {/* Top Navigation */}
            <nav className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-50">
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                            <Rocket className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-black text-slate-900 tracking-tighter uppercase text-sm">AI Resume Builder</span>
                    </div>
                    <AppSwitcher />
                </div>

                <div className="flex items-center gap-1 md:gap-4">
                    <NavLink
                        to="/builder"
                        className={({ isActive }) =>
                            `flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${isActive ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                            }`
                        }
                    >
                        <FileText className="w-3.5 h-3.5" />
                        Builder
                    </NavLink>
                    <NavLink
                        to="/preview"
                        className={({ isActive }) =>
                            `flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${isActive ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                            }`
                        }
                    >
                        <Eye className="w-3.5 h-3.5" />
                        Preview
                    </NavLink>
                    <NavLink
                        to="/proof"
                        className={({ isActive }) =>
                            `flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${isActive ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                            }`
                        }
                    >
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Proof
                    </NavLink>
                </div>

                <div className="hidden md:block">
                    <div className="px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-[10px] font-black uppercase tracking-widest border border-slate-200">
                        Premium Edition
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                <Outlet />
            </main>
        </div>
    )
}
