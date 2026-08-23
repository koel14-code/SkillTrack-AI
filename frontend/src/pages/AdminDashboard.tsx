import { useMemo, useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { ArrowUpRight, Briefcase, Download, Filter } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Sidebar } from '../components/layout/Sidebar'
import {
  employmentTrend,
  kpiCards,
  programEmployment,
  programTableData,
  sectorData,
  topSkillGaps,
} from '../data/mockData'

const pieColors = ['#0f172a', '#2563eb', '#10b981', '#f59e0b', '#ec4899']

const defaultFilters = {
  period: 'All',
  region: 'All',
  sector: 'All',
  program: 'All',
}

const filterOptions = {
  period: ['All', 'Q1', 'Q2', 'Q3', 'Q4'],
  region: ['All', 'Bengaluru', 'Delhi NCR', 'Hyderabad', 'Pune'],
  sector: ['All', 'IT', 'Finance', 'Healthcare', 'Manufacturing', 'Retail'],
  program: ['All', 'Digital Skills', 'AI & Data', 'Cloud', 'Retail', 'Healthcare', 'Manufacturing'],
}

export function AdminDashboard() {
  const [showFilters, setShowFilters] = useState(false)
  const [draftFilters, setDraftFilters] = useState(defaultFilters)
  const [appliedFilters, setAppliedFilters] = useState(defaultFilters)

  const periodScale: Record<string, number> = { All: 1, Q1: 0.88, Q2: 0.96, Q3: 1.05, Q4: 1.14 }
  const regionScale: Record<string, number> = { All: 1, Bengaluru: 1.12, 'Delhi NCR': 1.08, Hyderabad: 1.03, Pune: 1.06 }
  const sectorScale: Record<string, number> = { All: 1, IT: 1.18, Finance: 1.08, Healthcare: 0.94, Manufacturing: 0.9, Retail: 0.82 }

  const filteredDashboard = useMemo(() => {
    const scale = periodScale[appliedFilters.period] * regionScale[appliedFilters.region] * sectorScale[appliedFilters.sector]

    const adjustedKpis = kpiCards.map((card, index) => {
      const baseValues = [12480, 7340, 68.4, 82.7, 72, 1240]
      const numeric = baseValues[index]
      const adjusted = index < 2 ? Math.round(numeric * scale) : index === 2 || index === 3 || index === 4 ? Number((numeric * scale).toFixed(1)) : Math.round(numeric * scale)

      const formatted = index === 2 || index === 3 || index === 4
        ? `${adjusted.toFixed(1)}${index === 4 ? '/100' : '%'}`
        : index === 5
          ? new Intl.NumberFormat('en-IN').format(adjusted)
          : new Intl.NumberFormat('en-IN').format(adjusted)

      return {
        ...card,
        value: formatted,
        change: index === 5 ? '-5.1%' : index === 2 ? '+3.8%' : index === 3 ? '+4.2%' : index === 4 ? '+6.5%' : card.change,
      }
    })

    const adjustedTrend = employmentTrend.map((item, index) => {
      const base = item.rate * scale
      const adjustedRate = Math.min(92, Math.max(45, Number((base + (index % 3) * 1.2).toFixed(0))))
      return { ...item, rate: adjustedRate }
    })

    const adjustedPrograms = programEmployment.map((item) => {
      const nextProgram = appliedFilters.program === 'All' || item.program === appliedFilters.program
      const multiplier = nextProgram ? scale : scale * 0.72
      return {
        ...item,
        employed: Math.min(96, Math.max(46, Math.round(item.employed * multiplier))),
      }
    })

    const adjustedSkillGaps = topSkillGaps.map((item) => {
      const multiplier = appliedFilters.sector === 'All' ? 1 : sectorScale[appliedFilters.sector]
      return {
        ...item,
        gap: Math.min(80, Math.max(18, Math.round(item.gap * multiplier))),
      }
    })

    const adjustedSectors = sectorData.map((item) => {
      const nextSector = appliedFilters.sector === 'All' || item.name === appliedFilters.sector
      return {
        ...item,
        value: nextSector ? Math.max(8, Math.round(item.value * scale)) : Math.max(6, Math.round(item.value * 0.7)),
      }
    })

    const adjustedTable = programTableData.map((row) => {
      const programMatch = appliedFilters.program === 'All' || row.name.toLowerCase().includes(appliedFilters.program.toLowerCase())
      const multiplier = programMatch ? scale : scale * 0.8
      return {
        ...row,
        participants: Math.max(300, Math.round(row.participants * multiplier)),
        completion: Math.min(96, Math.max(55, Math.round(row.completion * multiplier))),
        employment: Math.min(94, Math.max(42, Math.round(row.employment * multiplier))),
        salary: Math.round(row.salary * multiplier),
        skillImprovement: Math.min(88, Math.max(18, Math.round(row.skillImprovement * multiplier))),
        impact: Math.min(96, Math.max(52, Math.round(row.impact * multiplier))),
      }
    })

    return { adjustedKpis, adjustedTrend, adjustedPrograms, adjustedSkillGaps, adjustedSectors, adjustedTable }
  }, [appliedFilters])

  const applyFilters = () => {
    setAppliedFilters(draftFilters)
    setShowFilters(false)
  }

  const exportDashboard = () => {
    const rows: string[] = []
    const generatedAt = new Date().toISOString()
    rows.push('SkillTrack AI Dashboard Export')
    rows.push(`Generated At,${generatedAt}`)
    rows.push(`Period,${appliedFilters.period}`)
    rows.push(`Region,${appliedFilters.region}`)
    rows.push(`Sector,${appliedFilters.sector}`)
    rows.push(`Program,${appliedFilters.program}`)
    rows.push('')
    rows.push('Section,Label,Value')
    filteredDashboard.adjustedKpis.forEach((card) => {
      rows.push(`KPI,${card.label},"${card.value}"`)
    })
    rows.push('')
    rows.push('Month,Rate')
    filteredDashboard.adjustedTrend.forEach((item) => {
      rows.push(`${item.month},${item.rate}`)
    })
    rows.push('')
    rows.push('Program,Employed')
    filteredDashboard.adjustedPrograms.forEach((item) => {
      rows.push(`${item.program},${item.employed}`)
    })
    rows.push('')
    rows.push('Skill,Gap')
    filteredDashboard.adjustedSkillGaps.forEach((item) => {
      rows.push(`${item.skill},${item.gap}`)
    })
    rows.push('')
    rows.push('Program,Participants,Completion,Employment,Salary,SkillImprovement,Impact')
    filteredDashboard.adjustedTable.forEach((row) => {
      rows.push(`${row.name},${row.participants},${row.completion},${row.employment},${row.salary},${row.skillImprovement},${row.impact}`)
    })

    const csvContent = rows.join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    const timestamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-')
    link.href = url
    link.download = `skilltrack-ai-dashboard-${timestamp}.csv`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-8">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Government Impact Overview</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Skill & Employment Analytics</h1>
          </div>
          <div className="relative flex items-center gap-3">
            <Button variant="outline" className="gap-2" onClick={() => setShowFilters((value) => !value)}>
              <Filter className="h-4 w-4" /> Filter
            </Button>
            <Button className="gap-2" onClick={exportDashboard}>
              <Download className="h-4 w-4" /> Export
            </Button>

            {showFilters && (
              <div className="absolute right-0 top-14 z-20 w-80 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-900">Filter dashboard</p>
                  <button type="button" className="text-xs font-medium text-slate-500" onClick={() => setShowFilters(false)}>
                    Close
                  </button>
                </div>

                <div className="space-y-4">
                  {Object.entries(filterOptions).map(([key, options]) => (
                    <div key={key} className="space-y-2">
                      <label className="text-xs font-medium uppercase tracking-[0.15em] text-slate-500">
                        {key}
                      </label>
                      <select
                        value={draftFilters[key as keyof typeof draftFilters]}
                        onChange={(event) =>
                          setDraftFilters((current) => ({
                            ...current,
                            [key]: event.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none focus:border-slate-400"
                      >
                        {options.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex justify-end gap-2">
                  <Button variant="outline" size="sm" onClick={() => {
                    setDraftFilters(defaultFilters)
                    setAppliedFilters(defaultFilters)
                    setShowFilters(false)
                  }}>
                    Reset
                  </Button>
                  <Button size="sm" onClick={applyFilters}>Apply</Button>
                </div>
              </div>
            )}
          </div>
        </div>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredDashboard.adjustedKpis.map((card) => (
            <Card key={card.label} className="overflow-hidden">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">{card.label}</p>
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${card.accent}`}>{card.change}</span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-end justify-between">
                  <p className="text-3xl font-bold tracking-tight text-slate-900">{card.value}</p>
                  <ArrowUpRight className="h-5 w-5 text-slate-400" />
                </div>
              </CardContent>
            </Card>
          ))}
        </section>

        <section className="mt-8 grid gap-6 xl:grid-cols-3">
          <Card className="xl:col-span-2">
            <CardHeader>
              <CardTitle>Employment Trend</CardTitle>
            </CardHeader>
            <CardContent className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={filteredDashboard.adjustedTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" stroke="#64748b" />
                  <YAxis stroke="#64748b" domain={[40, 100]} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="rate" fill="#0f172a" radius={[6, 6, 0, 0]} />
                  <Line type="monotone" dataKey="rate" stroke="#2563eb" strokeWidth={2.5} dot={{ r: 3 }} />
                </ComposedChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Employment by Sector</CardTitle>
            </CardHeader>
            <CardContent className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={filteredDashboard.adjustedSectors} dataKey="value" nameKey="name" innerRadius={55} outerRadius={82} paddingAngle={2}>
                    {filteredDashboard.adjustedSectors.map((entry, index) => (
                      <Cell key={entry.name} fill={pieColors[index % pieColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </section>

        <section className="mt-8 grid gap-6 xl:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Employment by Training Program</CardTitle>
            </CardHeader>
            <CardContent className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={filteredDashboard.adjustedPrograms} layout="vertical" margin={{ left: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis type="number" stroke="#64748b" />
                  <YAxis type="category" dataKey="program" width={100} stroke="#64748b" />
                  <Tooltip />
                  <Bar dataKey="employed" fill="#22c55e" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Top Skill Gaps</CardTitle>
            </CardHeader>
            <CardContent className="h-80">
              <div className="space-y-5 pt-4">
                {filteredDashboard.adjustedSkillGaps.map((item) => (
                  <div key={item.skill}>
                    <div className="mb-2 flex justify-between text-sm font-medium text-slate-700">
                      <span>{item.skill}</span>
                      <span>{item.gap}%</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-slate-100">
                      <div className="h-2.5 rounded-full bg-gradient-to-r from-blue-500 to-violet-500" style={{ width: `${item.gap}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mt-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Training Program Effectiveness</CardTitle>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Briefcase className="h-4 w-4" /> Platform-defined impact score
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="min-w-full text-left">
                  <thead>
                    <tr className="border-b border-slate-200 text-sm text-slate-500">
                      <th className="py-3 pr-4 font-medium">Program</th>
                      <th className="py-3 pr-4 font-medium">Participants</th>
                      <th className="py-3 pr-4 font-medium">Completion</th>
                      <th className="py-3 pr-4 font-medium">Employment</th>
                      <th className="py-3 pr-4 font-medium">Average Salary</th>
                      <th className="py-3 pr-4 font-medium">Skill Improvement</th>
                      <th className="py-3 pr-4 font-medium">Impact Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredDashboard.adjustedTable.map((row) => (
                      <tr key={row.name} className="border-b border-slate-100 text-sm text-slate-700">
                        <td className="py-3 pr-4 font-medium text-slate-900">{row.name}</td>
                        <td className="py-3 pr-4">{new Intl.NumberFormat('en-IN').format(row.participants)}</td>
                        <td className="py-3 pr-4">{row.completion}%</td>
                        <td className="py-3 pr-4">{row.employment}%</td>
                        <td className="py-3 pr-4">₹{new Intl.NumberFormat('en-IN').format(row.salary)}</td>
                        <td className="py-3 pr-4">{row.skillImprovement}%</td>
                        <td className="py-3 pr-4">
                          <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-700">{row.impact}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  )
}
