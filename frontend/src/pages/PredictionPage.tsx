import { useState } from 'react'
import { AlertTriangle, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Sidebar } from '../components/layout/Sidebar'
import { predictionFactors } from '../data/mockData'

type PredictionFormState = {
  education: string
  experience: string
  skills: string
  assessmentScore: string
  trainingCompleted: string
  internshipExperience: string
}

type PredictionResult = {
  employment_probability: number
  prediction: string
  important_factors: string[]
  positive_factors: string[]
  negative_factors: string[]
  note: string
}

const initialFormState: PredictionFormState = {
  education: 'B.Tech Computer Science',
  experience: '2 years',
  skills: 'Python, SQL, ML',
  assessmentScore: '82',
  trainingCompleted: 'Yes',
  internshipExperience: 'Yes',
}

const parseBoolean = (value: string) => /^(yes|true|1)/i.test(value.trim())

const parseExperience = (value: string) => {
  const numeric = Number(String(value).replace(/[^\d.]/g, ''))
  return Number.isFinite(numeric) && numeric > 0 ? numeric : 2
}

export function PredictionPage() {
  const [form, setForm] = useState<PredictionFormState>(initialFormState)
  const [result, setResult] = useState<PredictionResult | null>(null)
  const [error, setError] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (field: keyof PredictionFormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  const handlePredict = async () => {
    setIsLoading(true)
    setError('')

    try {
      const payload = {
        education: form.education.trim() || 'B.Tech Computer Science',
        experience: parseExperience(form.experience),
        skills: form.skills
          .split(',')
          .map((skill) => skill.trim())
          .filter(Boolean),
        assessmentScore: Number(form.assessmentScore) || 72,
        trainingCompleted: parseBoolean(form.trainingCompleted),
        internshipExperience: parseBoolean(form.internshipExperience),
      }

      const response = await fetch('http://localhost:5000/api/predictions/employment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      const data = await response.json().catch(() => null)

      if (!response.ok) {
        throw new Error(data?.message || 'Prediction failed. Please try again.')
      }

      setResult({
        employment_probability: Number(data.employment_probability ?? 0),
        prediction: data.prediction ?? 'Moderate',
        important_factors: data.important_factors ?? [],
        positive_factors: data.positive_factors ?? predictionFactors.positive,
        negative_factors: data.negative_factors ?? predictionFactors.negative,
        note: data.note ?? 'AI prediction is an analytical estimate and should not be used as the sole basis for employment decisions.',
      })
    } catch (fetchError) {
      const message = fetchError instanceof Error ? fetchError.message : 'Unable to fetch prediction results.'
      setError(message)
      setResult(null)
    } finally {
      setIsLoading(false)
    }
  }

  const probabilityValue = result ? Math.round(result.employment_probability * 100) : 78
  const positiveFactors = result?.positive_factors?.length ? result.positive_factors : predictionFactors.positive
  const negativeFactors = result?.negative_factors?.length ? result.negative_factors : predictionFactors.negative

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-8">
        <div className="mb-6">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">AI Employment Prediction</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Employment Probability</h1>
        </div>

        <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <Card>
            <CardHeader>
              <CardTitle>Candidate profile input</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-slate-200 p-3">
                  <label className="mb-2 block text-sm font-medium text-slate-700">Education</label>
                  <input
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2"
                    value={form.education}
                    onChange={(event) => handleChange('education', event.target.value)}
                  />
                </div>
                <div className="rounded-xl border border-slate-200 p-3">
                  <label className="mb-2 block text-sm font-medium text-slate-700">Experience</label>
                  <input
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2"
                    value={form.experience}
                    onChange={(event) => handleChange('experience', event.target.value)}
                  />
                </div>
                <div className="rounded-xl border border-slate-200 p-3">
                  <label className="mb-2 block text-sm font-medium text-slate-700">Skills</label>
                  <input
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2"
                    value={form.skills}
                    onChange={(event) => handleChange('skills', event.target.value)}
                  />
                </div>
                <div className="rounded-xl border border-slate-200 p-3">
                  <label className="mb-2 block text-sm font-medium text-slate-700">Assessment score</label>
                  <input
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2"
                    value={form.assessmentScore}
                    onChange={(event) => handleChange('assessmentScore', event.target.value)}
                  />
                </div>
                <div className="rounded-xl border border-slate-200 p-3">
                  <label className="mb-2 block text-sm font-medium text-slate-700">Training completed</label>
                  <input
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2"
                    value={form.trainingCompleted}
                    onChange={(event) => handleChange('trainingCompleted', event.target.value)}
                  />
                </div>
                <div className="rounded-xl border border-slate-200 p-3">
                  <label className="mb-2 block text-sm font-medium text-slate-700">Internship</label>
                  <input
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2"
                    value={form.internshipExperience}
                    onChange={(event) => handleChange('internshipExperience', event.target.value)}
                  />
                </div>
              </div>
              <Button className="mt-2 gap-2" onClick={handlePredict} disabled={isLoading}>
                {isLoading ? 'Predicting...' : 'Predict outcome'} <ArrowRight className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Prediction result</CardTitle>
            </CardHeader>
            <CardContent>
              {error ? (
                <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  {error}
                </div>
              ) : (
                <div className="rounded-2xl bg-emerald-50 p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">Employment Probability</p>
                  <p className="mt-4 text-5xl font-bold text-emerald-700">{probabilityValue}%</p>
                  {result && <p className="mt-2 text-sm font-medium text-emerald-700">{result.prediction} outlook</p>}
                </div>
              )}

              {!error && (
                <div className="mt-6 space-y-5">
                  <div>
                    <div className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" /> Positive factors
                    </div>
                    <ul className="space-y-2 text-sm text-slate-600">
                      {positiveFactors.map((factor) => (
                        <li key={factor} className="rounded-lg bg-emerald-50 px-3 py-2">{factor}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">
                      <AlertTriangle className="h-4 w-4" /> Negative factors
                    </div>
                    <ul className="space-y-2 text-sm text-slate-600">
                      {negativeFactors.map((factor) => (
                        <li key={factor} className="rounded-lg bg-amber-50 px-3 py-2">{factor}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-600">
                <Sparkles className="mb-2 h-4 w-4 text-sky-600" />
                {result?.note ?? 'AI prediction is an analytical estimate and should not be used as the sole basis for employment decisions.'}
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  )
}
