import {
  LayoutDashboard,
  Briefcase,
  FolderKanban,
  CalendarRange,
  Target,
  Wallet,
  ShieldAlert,
  Gavel,
  FileBarChart,
  Sparkles,
  Settings,
} from 'lucide-react'
import clsx from 'clsx'
import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Accueil', icon: LayoutDashboard, end: true },
  { to: '/portefeuille', label: 'Portefeuille', icon: Briefcase },
  { to: '/programmes', label: 'Programmes', icon: FolderKanban },
  { to: '/planning', label: 'Planning', icon: CalendarRange },
  { to: '/kpi-impact', label: 'KPI & Impact', icon: Target },
  { to: '/budgets', label: 'Budgets', icon: Wallet },
  { to: '/risques', label: 'Risques', icon: ShieldAlert },
  { to: '/decisions', label: 'Décisions', icon: Gavel },
  { to: '/rapports', label: 'Rapports', icon: FileBarChart },
  { to: '/assistant-ia', label: 'Assistant IA', icon: Sparkles },
  { to: '/administration', label: 'Administration', icon: Settings },
]

export function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white lg:flex">
      <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-ansut-orange to-ansut-blue text-lg text-white">
          🌐
        </div>
        <div>
          <div className="text-sm font-bold leading-tight text-slate-900">ANSUT Project 360</div>
          <div className="text-xs text-slate-500">Pilotage projets &amp; portefeuille</div>
        </div>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-ansut-blue text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
              )
            }
          >
            <Icon size={18} strokeWidth={2} />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
