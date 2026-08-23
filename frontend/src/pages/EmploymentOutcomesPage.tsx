import { useMemo, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Sidebar } from '../components/layout/Sidebar'

const outcomeData = [
  { name: 'Software Development', employed: 82, placements: 1340, trend: '+12.4%', status: 'Strong' },
  { name: 'Data Analytics', employed: 76, placements: 1185, trend: '+9.8%', status: 'Strong' },
  { name: 'Cloud Infrastructure', employed: 71, placements: 980, trend: '+7.3%', status: 'Growing' },
  { name: 'Digital Marketing', employed: 63, placements: 810, trend: '+5.9%', status: 'Stable' },
  { name: 'Healthcare Support', employed: 58, placements: 740, trend: '+4.7%', status: 'Stable' },
]

const monthlyTrend = [
  { month: 'Jan', rate: 52 },
  { month: 'Feb', rate: 55 },
  { month: 'Mar', rate: 58 },
  { month: 'Apr', rate: 61 },
  { month: 'May', rate: 64 },
  { month: 'Jun', rate: 66 },
  { month: 'Jul', rate: 69 },
  { month: 'Aug', rate: 71 },
  { month: 'Sep', rate: 73 },
  { month: 'Oct', rate: 75 },
]

export function EmploymentOutcomesPage() {
  const [statusFilter, setStatusFilter] = useState('All')
  const [search, setSearch] = useState('')

  const filteredOutcomes = useMemo(() => {
    return outcomeData.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase())
      const matchesStatus = statusFilter === 'All' || item.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [search, statusFilter])

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-8">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Outcome monitoring</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Employment Outcomes</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              Demo sample data for prototype review only. This page highlights employment rates, placements, and progression across training pathways.
            </p>
          </div>

          <div className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700">
            Demo data only
          </div>
        </div>

        <Card className="mb-6 border-slate-200 bg-white shadow-sm">
          <CardContent className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
            <input
              aria-label="Search employment outcomes"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search outcome stream"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-slate-400 focus:bg-white md:max-w-md"
            />

            <div className="flex items-center gap-3">
              <select
                aria-label="Filter employment outcomes by status"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-slate-400 focus:bg-white"
              >
                <option value="All">All statuses</option>
                <option value="Strong">Strong</option>
                <option value="Growing">Growing</option>
                <option value="Stable">Stable</option>
              </select>

              <Button variant="secondary" onClick={() => { setSearch(''); setStatusFilter('All') }}>
                Reset
              </Button>
            </div>
          </CardContent>
        </Card>

        <section className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <Card>
            <CardContent className="p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Employment rate</p>
              <p className="mt-4 text-3xl font-bold text-slate-900">72.6%</p>
              <div className="mt-2 flex items-center gap-2 text-sm text-emerald-600">
                <ArrowUpRight className="h-4 w-4" /> +6.2% vs last quarter
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Placements</p>
              <p className="mt-4 text-3xl font-bold text-slate-900">5,860</p>
              <div className="mt-2 text-sm text-slate-600">Across active programs</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Avg. wage uplift</p>
              <p className="mt-4 text-3xl font-bold text-slate-900">31%</p>
              <div className="mt-2 text-sm text-slate-600">From baseline to placement</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Program retention</p>
              <p className="mt-4 text-3xl font-bold text-slate-900">84.1%</p>
              <div className="mt-2 text-sm text-slate-600">After 6 months</div>
            </CardContent>
          </Card>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
          <Card>
            <CardHeader>
              <CardTitle>Employment trend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex h-56 items-end gap-3 rounded-2xl bg-slate-50 p-4">
                {monthlyTrend.map((point) => (
                  <div key={point.month} className="flex flex-1 flex-col items-center justify-end gap-2">
                    <div className="w-full rounded-t-xl bg-slate-900" style={{ height: `${point.rate * 2.1}px` }} />
                    <span className="text-xs text-slate-500">{point.month}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Outcome breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: 'Placed', value: '48%', color: 'bg-emerald-500' },
                { label: 'Interviewing', value: '27%', color: 'bg-amber-500' },
                { label: 'Training', value: '16%', color: 'bg-violet-500' },
                { label: 'Seeking roles', value: '9%', color: 'bg-slate-400' },
              ].map((item) => (
                <div key={item.label}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-slate-600">{item.label}</span>
                    <span className="font-semibold text-slate-900">{item.value}</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div className={`h-full rounded-full ${item.color}`} style={{ width: item.value }} />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        <section className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Placement by program</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {filteredOutcomes.map((item) => (
                <div key={item.name} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">{item.name}</h3>
                      <div className="mt-1 flex items-center gap-2 text-sm text-slate-600">
                        <span>{item.placements} placements</span>
                        <span>•</span>
                        <span>{item.trend}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        item.status === 'Strong'
                          ? 'bg-emerald-50 text-emerald-700'
                          : item.status === 'Growing'
                            ? 'bg-sky-50 text-sky-700'
                            : 'bg-amber-50 text-amber-700'
                      }`}>
                        {item.status}
                      </span>
                      <div className="text-right">
                        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Employment rate</p>
                        <p className="text-xl font-bold text-slate-900">{item.employed}%</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  )
}
