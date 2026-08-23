import { ArrowRight, Menu } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../ui/button'

export function LandingNav() {
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-sm font-semibold text-white">
            ST
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">AI-powered</p>
            <h1 className="text-lg font-bold text-slate-900">SkillTrack AI</h1>
          </div>
        </div>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <a href="#home" className="hover:text-slate-900">Home</a>
          <a href="#how-it-works" className="hover:text-slate-900">How It Works</a>
          <a href="#features" className="hover:text-slate-900">Features</a>
          <a href="#impact" className="hover:text-slate-900">Impact</a>
          <a href="#about" className="hover:text-slate-900">About</a>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link to="/login" className="text-sm font-medium text-slate-700">Login</Link>
          <Button onClick={() => navigate('/login')}>
            Get Started
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 md:hidden">
          <Menu className="h-5 w-5" />
        </button>
      </div>
    </header>
  )
}
