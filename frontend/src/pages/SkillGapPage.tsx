import { ArrowRight, Gauge, TrendingDown } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Sidebar } from '../components/layout/Sidebar'
import { gapAnalysisData } from '../data/mockData'

const required = gapAnalysisData.required
const current = gapAnalysisData.current

export function SkillGapPage() {
  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Analysis</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Skill Gap Analysis</h1>
          </div>
          <Button className="gap-2">
            Compare cohorts <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <Card>
            <CardHeader>
              <CardTitle>Required vs Current Skills</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              {required.map((item, index) => {
                const currentScore = current[index].score
                const gap = item.score - currentScore

                return (
                  <div key={item.skill}>
                    <div className="mb-2 flex items-center justify-between text-sm font-medium text-slate-700">
                      <span>{item.skill}</span>
                      <span>{currentScore}% / {item.score}%</span>
                    </div>
                    <div className="relative h-3 rounded-full bg-slate-100">
                      <div className="absolute inset-y-0 left-0 rounded-full bg-blue-600" style={{ width: `${currentScore}%` }} />
                      <div className="absolute inset-y-0 right-0 rounded-full bg-slate-200" style={{ width: `${100 - item.score}%` }} />
                    </div>
                    <div className="mt-1 flex justify-between text-xs text-slate-500">
                      <span>Current</span>
                      <span>Difference: {gap}%</span>
                    </div>
                  </div>
                )
              })}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Gap Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4">
                <div className="flex items-center gap-2 text-rose-700">
                  <TrendingDown className="h-4 w-4" />
                  <span className="text-sm font-semibold uppercase tracking-[0.2em]">Critical Gap</span>
                </div>
                <p className="mt-3 text-2xl font-bold text-rose-700">Machine Learning: 45%</p>
              </div>
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
                <div className="flex items-center gap-2 text-amber-700">
                  <Gauge className="h-4 w-4" />
                  <span className="text-sm font-semibold uppercase tracking-[0.2em]">Moderate Gap</span>
                </div>
                <p className="mt-3 text-2xl font-bold text-amber-700">SQL: 35%</p>
              </div>
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                <div className="flex items-center gap-2 text-emerald-700">
                  <ArrowRight className="h-4 w-4" />
                  <span className="text-sm font-semibold uppercase tracking-[0.2em]">Low Gap</span>
                </div>
                <p className="mt-3 text-2xl font-bold text-emerald-700">Python: 20%</p>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  )
}
