import { Link, useLocation } from 'react-router-dom'
import { FileText, Rocket, LayoutDashboard } from 'lucide-react'

export default function AppSwitcher() {
    const location = useLocation()

    const apps = [
        { path: '/', icon: FileText, label: 'Resume', color: 'indigo' },
        { path: '/rb', icon: Rocket, label: 'Build Track', color: 'purple' },
        { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', color: 'blue' },
    ]

    const isActive = (path) => {
        if (path === '/') return location.pathname === '/' || location.pathname.startsWith('/builder') || location.pathname.startsWith('/preview') || location.pathname.startsWith('/proof')
        return location.pathname.startsWith(path)
    }

    return (
        <div className="flex items-center gap-2">
            {apps.map(({ path, icon: Icon, label, color }) => (
                <Link
                    key={path}
                    to={path}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${isActive(path)
                            ? `bg-${color}-600 text-white shadow-lg`
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                >
                    <Icon className="w-3.5 h-3.5" />
                    <span className="hidden md:inline">{label}</span>
                </Link>
            ))}
        </div>
    )
}
