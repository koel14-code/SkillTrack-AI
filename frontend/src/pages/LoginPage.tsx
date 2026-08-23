import { ArrowRight, LockKeyhole, ShieldCheck, UserRound } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

import { Button } from '../components/ui/button'

export function LoginPage() {
  const navigate = useNavigate()

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    navigate('/admin')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12 text-slate-900">
      <div className="w-full max-w-md rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-base font-semibold text-white">
            ST
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">AI-powered</p>
            <h1 className="text-xl font-bold text-slate-900">SkillTrack AI</h1>
          </div>
        </div>

        <div className="mb-6">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky-700">Login</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Welcome back</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-slate-700">Email address</label>
            <div className="relative">
              <UserRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="email"
                type="email"
                defaultValue="admin@skilltrack.ai"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm text-slate-900 outline-none ring-0 transition focus:border-slate-400"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium text-slate-700">Password</label>
            <div className="relative">
              <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="password"
                type="password"
                defaultValue="password123"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm text-slate-900 outline-none ring-0 transition focus:border-slate-400"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-sm text-slate-600">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-sky-600" />
              Remember me
            </label>
            <Link to="/admin" className="font-medium text-sky-700 hover:text-sky-800">Need access?</Link>
          </div>

          <Button type="submit" className="w-full gap-2">
            Sign in
            <ArrowRight className="h-4 w-4" />
          </Button>
        </form>

        <div className="mt-6 rounded-2xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          <div className="flex items-center gap-2 font-medium">
            <ShieldCheck className="h-4 w-4" />
            Secure access for government and training teams
          </div>
        </div>
      </div>
    </div>
  )
}
