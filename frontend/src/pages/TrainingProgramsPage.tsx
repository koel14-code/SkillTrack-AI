import { ArrowRight, Clock3, GraduationCap, Sparkles } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Sidebar } from '../components/layout/Sidebar'

const trainingPrograms = [
  {
    name: 'AI & Data Analytics Bootcamp',
    category: 'Data Science',
    duration: '12 weeks',
    progress: '85% complete',
    status: 'In progress',
    accent: 'bg-emerald-50 text-emerald-700',
  },
  {
    name: 'Cloud Infrastructure Essentials',
    category: 'Cloud Computing',
    duration: '8 weeks',
    progress: '72% complete',
    status: 'In progress',
    accent: 'bg-sky-50 text-sky-700',
  },
  {
    name: 'Digital Skills Accelerator',
    category: 'Workforce Skills',
    duration: '6 weeks',
    progress: 'Completed',
    status: 'Completed',
    accent: 'bg-violet-50 text-violet-700',
  },
  {
    name: 'Cybersecurity Foundation',
    category: 'Security',
    duration: '10 weeks',
    progress: '45% complete',
    status: 'In progress',
    accent: 'bg-amber-50 text-amber-700',
  },
]

export function TrainingProgramsPage() {
  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-8">
        <div className="mb-6">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Learning & Upskilling</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Training Programs</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
            Structured pathways designed to close skill gaps, improve employability, and track learner readiness across government and industry-aligned programs.
          </p>
        </div>

        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {trainingPrograms.map((program) => (
            <Card key={program.name} className="overflow-hidden">
              <CardHeader className="border-b border-slate-100 pb-4">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${program.accent}`}>
                    {program.status}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
                    <GraduationCap className="h-4 w-4" />
                  </div>
                </div>
                <CardTitle className="text-xl leading-6">{program.name}</CardTitle>
              </CardHeader>

              <CardContent className="space-y-4 pt-4">
                <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-sm">
                  <span className="text-slate-500">Skill category</span>
                  <span className="font-semibold text-slate-900">{program.category}</span>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-sm">
                  <span className="flex items-center gap-2 text-slate-500">
                    <Clock3 className="h-4 w-4" /> Duration
                  </span>
                  <span className="font-semibold text-slate-900">{program.duration}</span>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-3">
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-slate-500">Completion</span>
                    <span className="font-semibold text-slate-900">{program.progress}</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-slate-900"
                      style={{ width: program.progress === 'Completed' ? '100%' : program.progress.replace('% complete', '') + '%' }}
                    />
                  </div>
                </div>

                <Button className="w-full gap-2" variant="secondary">
                  {program.status === 'Completed' ? 'View Program' : 'Start Training'}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </section>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">
            <Sparkles className="h-4 w-4" /> Program impact
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            These learning tracks are aligned to high-demand roles and the most common outcome gaps reported across the SkillTrack AI network.
          </p>
        </div>
      </main>
    </div>
  )
}
