import { Outlet, NavLink } from 'react-router-dom'
import { LayoutDashboard, Code2, ClipboardCheck, BookOpen, User, FileText, History, FileCheck } from 'lucide-react'
import AppSwitcher from '@/shared/components/AppSwitcher'

const navItems = [
  { to: '/dashboard/analyze', icon: FileText, label: 'Resume Scan' },
  { to: '/dashboard/history', icon: History, label: 'Optimization History' },
  { to: '/dashboard/profile', icon: User, label: 'My Profile' },
]

export default function DashboardLayout() {
  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Sidebar */}
      <aside className="w-56 flex-shrink-0 bg-white border-r border-slate-200 flex flex-col">
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/dashboard'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-14 flex-shrink-0 flex items-center justify-between px-6 bg-white border-b border-slate-200">
          <div className="flex items-center gap-6">
            <h1 className="text-lg font-semibold text-slate-900">Placement Prep</h1>
            <AppSwitcher />
          </div>
          <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center">
            <User className="w-5 h-5 text-primary" />
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
