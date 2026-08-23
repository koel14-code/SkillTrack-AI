import { ArrowRight, BarChart3, BrainCircuit, BriefcaseBusiness, CheckCircle2, Layers3, Sparkles, Target, TrendingUp } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { LandingNav } from '../components/layout/LandingNav'

const problems = [
  {
    title: 'Fragmented Data',
    description: 'Employment and training data is scattered across different systems.',
    icon: Layers3,
  },
  {
    title: 'Hidden Skill Gaps',
    description: 'Organizations cannot easily identify the difference between candidate skills and industry requirements.',
    icon: Target,
  },
  {
    title: 'Limited Outcome Tracking',
    description: 'Training completion does not necessarily mean employment.',
    icon: TrendingUp,
  },
  {
    title: 'Lack of Impact Measurement',
    description: 'Organizations struggle to determine which programs actually improve employment.',
    icon: BarChart3,
  },
]

const steps = [
  { id: '01', title: 'Collect', description: 'Collect candidate, training, skill and employment data.' },
  { id: '02', title: 'Analyze', description: 'Analyze skills, outcomes and industry requirements.' },
  { id: '03', title: 'Predict', description: 'Use AI/ML to predict employability and identify skill gaps.' },
  { id: '04', title: 'Recommend', description: 'Recommend relevant skills, courses and career paths.' },
]

const featureCards = [
  { title: 'AI-based skill analytics', description: 'Track skills, map them to jobs and detect gaps before candidates apply.', icon: BrainCircuit },
  { title: 'Outcome measurement', description: 'Evaluate whether training programs meaningfully improve employability.', icon: TrendingUp },
  { title: 'Career guidance', description: 'Recommend high-fit courses and job pathways based on real performance signatures.', icon: BriefcaseBusiness },
]

export function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <LandingNav />

      <main id="home">
        <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-24">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm">
              <Sparkles className="h-4 w-4 text-amber-500" />
              AI-powered skill intelligence
            </div>
            <h1 className="max-w-xl text-5xl font-bold leading-tight tracking-tight text-slate-900 lg:text-6xl">
              From Skills to Employment — Measure What Matters.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              An AI-powered platform for tracking employment outcomes, identifying skill gaps, and measuring the real impact of skill-development initiatives.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button size="lg" onClick={() => navigate('/login')}>
                Get Started <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg" onClick={() => navigate('/admin')}>
                Explore Dashboard
              </Button>
            </div>
            <div className="mt-10 flex items-center gap-6 text-sm text-slate-600">
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600" /> 50+ training programs</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600" /> Real-time analytics</div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-br from-slate-200 via-white to-slate-100 blur-2xl" />
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_30px_80px_rgba(15,23,42,0.10)]">
              <div className="grid gap-4 sm:grid-cols-2">
                <Card className="bg-slate-900 text-white">
                  <CardHeader>
                    <CardTitle className="text-white">Training</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="mt-3 space-y-3">
                      <div className="h-2 w-full rounded-full bg-white/20" />
                      <div className="h-2 w-4/5 rounded-full bg-emerald-400" />
                      <div className="h-2 w-3/5 rounded-full bg-sky-400" />
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Skills</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm"><span>Python</span><span>82%</span></div>
                      <div className="h-2 rounded-full bg-slate-100"><div className="h-full w-[82%] rounded-full bg-blue-500" /></div>
                      <div className="flex justify-between text-sm"><span>SQL</span><span>68%</span></div>
                      <div className="h-2 rounded-full bg-slate-100"><div className="h-full w-[68%] rounded-full bg-violet-500" /></div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="sm:col-span-2">
                  <CardHeader>
                    <CardTitle>Employment Outcome</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 sm:grid-cols-3">
                      <div className="rounded-xl bg-emerald-50 p-4">
                        <p className="text-xs uppercase tracking-[0.2em] text-emerald-700">Placed</p>
                        <p className="mt-2 text-3xl font-bold text-emerald-700">6,840</p>
                      </div>
                      <div className="rounded-xl bg-blue-50 p-4">
                        <p className="text-xs uppercase tracking-[0.2em] text-blue-700">Avg. score</p>
                        <p className="mt-2 text-3xl font-bold text-blue-700">72</p>
                      </div>
                      <div className="rounded-xl bg-violet-50 p-4">
                        <p className="text-xs uppercase tracking-[0.2em] text-violet-700">Impact</p>
                        <p className="mt-2 text-3xl font-bold text-violet-700">78%</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Problem</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">Fragmented data leads to weak employment outcomes.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {problems.map(({ title, description, icon: Icon }) => (
              <Card key={title} className="h-full">
                <CardHeader>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-900">
                    <Icon className="h-5 w-5" />
                  </div>
                </CardHeader>
                <CardContent>
                  <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section id="features" className="bg-slate-900 py-20 text-white">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-12 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-300">Solution</p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white">Turn silos into measurable outcomes.</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {steps.map((step) => (
                <div key={step.id} className="rounded-2xl border border-slate-700 bg-slate-800/70 p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-300">{step.id}</p>
                  <h3 className="mt-4 text-2xl font-semibold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="impact" className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Impact</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">Enterprise-grade analytics for skilling initiatives.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {featureCards.map(({ title, description, icon: Icon }) => (
              <Card key={title} className="h-full">
                <CardHeader>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                    <Icon className="h-5 w-5" />
                  </div>
                </CardHeader>
                <CardContent>
                  <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
