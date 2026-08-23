import { useMemo, useState } from 'react'
import { BarChart3, Filter, TrendingUp } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Sidebar } from '../components/layout/Sidebar'
import { Button } from '../components/ui/button'

const trendData = [
  { month: 'Jan', users: 48, completions: 28 },
  { month: 'Feb', users: 52, completions: 30 },
  { month: 'Mar', users: 58, completions: 35 },
  { month: 'Apr', users: 62, completions: 38 },
  { month: 'May', users: 66, completions: 42 },
  { month: 'Jun', users: 71, completions: 46 },
  { month: 'Jul', users: 75, completions: 49 },
  { month: 'Aug', users: 78, completions: 53 },
]

const demographicData = [
  { label: 'Women', value: 46 },
  { label: 'Men', value: 42 },
  { label: 'Other / Non-binary', value: 12 },
]

const skillsData = [
  { name: 'Python', score: 88 },
  { name: 'SQL', score: 74 },
  { name: 'Cloud', score: 68 },
  { name: 'AI / ML', score: 71 },
  { name: 'Communication', score: 79 },
]

export function AnalyticsPage() {
  const [range, setRange] = useState('Last 6 months')
  const trendSummary = useMemo(() => {
    const active = trendData[trendData.length - 1]
    const initial = trendData[0]
    const increase = ((active.users - initial.users) / initial.users) * 100
    return { active, increase }
  }, [])

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-8">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Insight dashboard</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Analytics</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              Demo sample data for prototype review only. This dashboard tracks learner activity, skill lift, and regional training engagement.
            </p>
          </div>

          <div className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700">
            Demo data only
          </div>
        </div>

        <Card className="mb-6 border-slate-200 bg-white shadow-sm">
          <CardContent className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <BarChart3 className="h-4 w-4" /> Dashboard window
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <Filter className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <select
                  value={range}
                  onChange={(event) => setRange(event.target.value)}
                  className="appearance-none rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-8 text-sm text-slate-800 outline-none transition focus:border-slate-400 focus:bg-white"
                >
                  <option>Last 6 months</option>
                  <option>Last 12 months</option>
                  <option>Last 24 months</option>
                </select>
              </div>
              <Button variant="secondary">Refresh</Button>
            </div>
          </CardContent>
        </Card>

        <section className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            { label: 'Active learners', value: '12,480', change: '+14.2%' },
            { label: 'Course completion', value: '82.7%', change: '+4.6%' },
            { label: 'Employment uplift', value: '78%', change: '+9.1%' },
            { label: 'Avg. skill score', value: '72/100', change: '+6.8%' },
          ].map((item) => (
            <Card key={item.label}>
              <CardContent className="p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{item.label}</p>
                <p className="mt-4 text-3xl font-bold text-slate-900">{item.value}</p>
                <div className="mt-2 flex items-center gap-2 text-sm text-emerald-600">
                  <TrendingUp className="h-4 w-4" /> {item.change}
                </div>
              </CardContent>
            </Card>
          ))}
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
          <Card>
            <CardHeader>
              <CardTitle>Engagement trend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex h-64 items-end gap-3 rounded-2xl bg-slate-50 p-4">
                {trendData.map((point) => (
                  <div key={point.month} className="flex flex-1 flex-col items-center justify-end gap-2">
                    <div className="flex h-44 w-full items-end gap-1">
                      <div className="h-full flex-1 rounded-t-xl bg-slate-200" style={{ height: `${point.users * 1.8}px` }} />
                      <div className="h-full flex-1 rounded-t-xl bg-slate-900" style={{ height: `${point.completions * 2.4}px` }} />
                    </div>
                    <span className="text-xs text-slate-500">{point.month}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Demographics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {demographicData.map((entry) => (
                <div key={entry.label}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-slate-600">{entry.label}</span>
                    <span className="font-semibold text-slate-900">{entry.value}%</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-slate-900" style={{ width: `${entry.value}%` }} />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        <section className="mt-6 grid gap-6 xl:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Top skill momentum</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {skillsData.map((skill) => (
                <div key={skill.name}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-slate-600">{skill.name}</span>
                    <span className="font-semibold text-slate-900">{skill.score}/100</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-emerald-500" style={{ width: `${skill.score}%` }} />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Current learners</p>
                <p className="mt-2 text-2xl font-bold text-slate-900">{trendSummary.active.users}k</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Growth</p>
                <p className="mt-2 text-2xl font-bold text-emerald-600">+{trendSummary.increase.toFixed(1)}%</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Priority area</p>
                <p className="mt-2 text-lg font-semibold text-slate-900">Cloud and AI readiness</p>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  )
}
