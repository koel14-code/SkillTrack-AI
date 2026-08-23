import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Sidebar } from '../components/layout/Sidebar'
import { careerRoles } from '../data/mockData'

export function CareerRecommendationsPage() {
  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-8">
        <div className="mb-6">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Career Recommendation</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">AI-powered role fit</h1>
        </div>

        <section className="grid gap-6 lg:grid-cols-3">
          {careerRoles.map((role) => (
            <Card key={role.title}>
              <CardHeader>
                <div className="flex items-center justify-between gap-4">
                  <CardTitle>{role.title}</CardTitle>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-sm font-semibold text-emerald-700">Match: {role.match}%</span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-sm text-slate-600">Missing skills:</p>
                <ul className="space-y-2">
                  {role.missing.map((skill) => (
                    <li key={skill} className="rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-700">{skill}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </section>
      </main>
    </div>
  )
}
