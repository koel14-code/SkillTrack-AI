import { BarChart3, Bot, Briefcase, BriefcaseBusiness, Gauge, GraduationCap, LayoutDashboard, LogOut, Settings, Sparkles, TrendingUp, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { navItems } from '../../data/mockData'

const iconMap = {
  LayoutDashboard,
  Users,
  BriefcaseBusiness,
  Gauge,
  GraduationCap,
  TrendingUp,
  Sparkles,
  Bot,
  Briefcase,
  BarChart3,
  Settings,
  LogOut,
}

export function Sidebar() {
  return (
    <aside className="hidden min-h-screen w-72 border-r border-slate-200 bg-slate-50/80 p-5 lg:flex lg:flex-col">
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-sm font-semibold text-white">
          ST
        </div>
        <div>
          <p className="text-sm font-medium text-slate-500">AI platform</p>
          <h1 className="text-xl font-bold text-slate-900">SkillTrack AI</h1>
        </div>
      </div>

      <nav className="space-y-1">
        {navItems.map((item) => {
          const Icon = iconMap[item.icon as keyof typeof iconMap] || LayoutDashboard

          return (
            <Link
              key={item.label}
              to={item.href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                item.label === 'Dashboard' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Icon size={16} />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="mt-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Impact</p>
        <p className="mt-2 text-3xl font-bold text-slate-900">78%</p>
        <p className="mt-1 text-sm text-slate-600">Average employment uplift</p>
      </div>
    </aside>
  )
}
