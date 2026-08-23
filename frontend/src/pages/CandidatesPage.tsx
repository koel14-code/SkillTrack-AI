import { useMemo, useState } from 'react'
import { ArrowRight, BriefcaseBusiness, Filter, GraduationCap, Search, Star } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Sidebar } from '../components/layout/Sidebar'

const candidates = [
  {
    name: 'Ananya Sharma',
    education: 'B.Tech Computer Science',
    skills: ['Python', 'SQL', 'Machine Learning'],
    experience: '2 years',
    assessment: 88,
    status: 'Employed',
    accent: 'bg-emerald-50 text-emerald-700',
  },
  {
    name: 'Rohit Nair',
    education: 'B.Sc Data Science',
    skills: ['Python', 'Power BI', 'Statistics'],
    experience: '1 year',
    assessment: 81,
    status: 'Interviewing',
    accent: 'bg-amber-50 text-amber-700',
  },
  {
    name: 'Meera Iyer',
    education: 'MCA',
    skills: ['SQL', 'Tableau', 'Communication'],
    experience: '3 years',
    assessment: 76,
    status: 'Shortlisted',
    accent: 'bg-sky-50 text-sky-700',
  },
  {
    name: 'Karan Sethi',
    education: 'B.E. IT',
    skills: ['Python', 'Cloud', 'ML'],
    experience: '2 years',
    assessment: 73,
    status: 'Training',
    accent: 'bg-violet-50 text-violet-700',
  },
  {
    name: 'Priya Menon',
    education: 'B.Sc Computer Applications',
    skills: ['JavaScript', 'React', 'UI/UX'],
    experience: '1.5 years',
    assessment: 84,
    status: 'Employed',
    accent: 'bg-emerald-50 text-emerald-700',
  },
  {
    name: 'Vikram Joshi',
    education: 'M.Tech AI',
    skills: ['TensorFlow', 'Python', 'Data Modeling'],
    experience: '4 years',
    assessment: 91,
    status: 'Interviewing',
    accent: 'bg-amber-50 text-amber-700',
  },
]

export function CandidatesPage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const filteredCandidates = useMemo(() => {
    return candidates.filter((candidate) => {
      const matchesSearch =
        candidate.name.toLowerCase().includes(search.toLowerCase()) ||
        candidate.education.toLowerCase().includes(search.toLowerCase()) ||
        candidate.skills.some((skill) => skill.toLowerCase().includes(search.toLowerCase()))

      const matchesStatus = statusFilter === 'All' || candidate.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [search, statusFilter])

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-8">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Talent pipeline</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Candidates</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              Demo sample data for prototype review only. This view highlights learner profiles, skill readiness, and employment outcomes for dashboard demonstration.
            </p>
          </div>

          <div className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700">
            Demo data only
          </div>
        </div>

        <Card className="mb-6 border-slate-200 bg-white shadow-sm">
          <CardContent className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                aria-label="Search candidates"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by name, education, or skill"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm text-slate-800 outline-none transition focus:border-slate-400 focus:bg-white"
              />
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <Filter className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <select
                  aria-label="Filter candidates by status"
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value)}
                  className="appearance-none rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-8 text-sm text-slate-800 outline-none transition focus:border-slate-400 focus:bg-white"
                >
                  <option value="All">All statuses</option>
                  <option value="Employed">Employed</option>
                  <option value="Interviewing">Interviewing</option>
                  <option value="Shortlisted">Shortlisted</option>
                  <option value="Training">Training</option>
                </select>
              </div>

              <Button
                variant="secondary"
                onClick={() => {
                  setSearch('')
                  setStatusFilter('All')
                }}
                className="whitespace-nowrap"
              >
                Clear
              </Button>
            </div>
          </CardContent>
        </Card>

        <section className="grid gap-6">
          {filteredCandidates.length > 0 ? (
            filteredCandidates.map((candidate) => (
              <Card key={candidate.name} className="overflow-hidden">
                <CardHeader className="border-b border-slate-100 pb-4">
                  <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div>
                      <CardTitle className="text-xl">{candidate.name}</CardTitle>
                      <p className="mt-1 text-sm text-slate-500">{candidate.education}</p>
                    </div>
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${candidate.accent}`}>
                      {candidate.status}
                    </span>
                  </div>
                </CardHeader>

                <CardContent className="pt-4">
                  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
                    <div className="rounded-xl bg-slate-50 p-3">
                      <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                        <BriefcaseBusiness className="h-3.5 w-3.5" /> Experience
                      </div>
                      <p className="text-base font-semibold text-slate-900">{candidate.experience}</p>
                    </div>

                    <div className="rounded-xl bg-slate-50 p-3">
                      <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                        <GraduationCap className="h-3.5 w-3.5" /> Skills
                      </div>
                      <p className="text-base font-semibold text-slate-900">{candidate.skills.length}</p>
                    </div>

                    <div className="rounded-xl bg-slate-50 p-3">
                      <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                        <Star className="h-3.5 w-3.5" /> Score
                      </div>
                      <p className="text-base font-semibold text-slate-900">{candidate.assessment}/100</p>
                    </div>

                    <div className="rounded-xl bg-slate-50 p-3 md:col-span-2 xl:col-span-2">
                      <div className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Skills</div>
                      <div className="flex flex-wrap gap-2">
                        {candidate.skills.map((skill) => (
                          <span key={skill} className="rounded-full bg-white px-2.5 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Employment status</p>
                      <p className="mt-1 text-sm font-medium text-slate-800">{candidate.status}</p>
                    </div>
                    <Button variant="secondary" className="gap-2">
                      View Details
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="border-dashed border-slate-300 bg-white">
              <CardContent className="p-8 text-center">
                <p className="text-lg font-semibold text-slate-800">No candidates match your search.</p>
                <p className="mt-2 text-sm text-slate-500">Try a different name, skill, or status filter.</p>
              </CardContent>
            </Card>
          )}
        </section>
      </main>
    </div>
  )
}
