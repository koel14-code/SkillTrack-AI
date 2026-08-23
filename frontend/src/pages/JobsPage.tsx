import { useMemo, useState } from 'react'
import { ArrowRight, BriefcaseBusiness, MapPin, Search, Sparkles, TimerReset } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Sidebar } from '../components/layout/Sidebar'

const jobs = [
  {
    title: 'Data Analyst',
    company: 'SkillBridge Labs',
    location: 'Bengaluru',
    type: 'Full-time',
    skills: ['SQL', 'Power BI', 'Python'],
    experience: '1-3 years',
    urgency: 'High match',
    accent: 'bg-emerald-50 text-emerald-700',
  },
  {
    title: 'Junior ML Engineer',
    company: 'FutureWorks AI',
    location: 'Hyderabad',
    type: 'Hybrid',
    skills: ['Python', 'ML', 'Statistics'],
    experience: '1-2 years',
    urgency: 'Priority',
    accent: 'bg-violet-50 text-violet-700',
  },
  {
    title: 'Cloud Support Engineer',
    company: 'Nimbus Systems',
    location: 'Pune',
    type: 'Full-time',
    skills: ['Cloud', 'Linux', 'Networking'],
    experience: '0-2 years',
    urgency: 'Medium match',
    accent: 'bg-amber-50 text-amber-700',
  },
  {
    title: 'Customer Success Analyst',
    company: 'Nextwave',
    location: 'Remote',
    type: 'Remote',
    skills: ['Communication', 'CRM', 'Data'],
    experience: '1 year',
    urgency: 'High match',
    accent: 'bg-emerald-50 text-emerald-700',
  },
]

export function JobsPage() {
  const [search, setSearch] = useState('')
  const [jobType, setJobType] = useState('All')
  const [location, setLocation] = useState('All locations')

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesSearch =
        job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.company.toLowerCase().includes(search.toLowerCase()) ||
        job.skills.some((skill) => skill.toLowerCase().includes(search.toLowerCase()))

      const matchesType = jobType === 'All' || job.type === jobType
      const matchesLocation = location === 'All locations' || job.location === location

      return matchesSearch && matchesType && matchesLocation
    })
  }, [search, jobType, location])

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-8">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Open roles</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Jobs</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              Demo sample data for prototype review only. This view surfaces relevant jobs and career openings based on skills and training pathways.
            </p>
          </div>

          <div className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700">
            Demo data only
          </div>
        </div>

        <Card className="mb-6 border-slate-200 bg-white shadow-sm">
          <CardContent className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                aria-label="Search jobs"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by role, company or skill"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm text-slate-800 outline-none transition focus:border-slate-400 focus:bg-white"
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <select
                aria-label="Filter jobs by type"
                value={jobType}
                onChange={(event) => setJobType(event.target.value)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-slate-400 focus:bg-white"
              >
                <option value="All">All types</option>
                <option value="Full-time">Full-time</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Remote">Remote</option>
              </select>

              <select
                aria-label="Filter jobs by location"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-slate-400 focus:bg-white"
              >
                <option value="All locations">All locations</option>
                <option value="Bengaluru">Bengaluru</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Pune">Pune</option>
                <option value="Remote">Remote</option>
              </select>

              <Button variant="secondary" onClick={() => { setSearch(''); setJobType('All'); setLocation('All locations') }}>
                Reset
              </Button>
            </div>
          </CardContent>
        </Card>

        <section className="grid gap-6">
          {filteredJobs.map((job) => (
            <Card key={`${job.title}-${job.company}`} className="overflow-hidden">
              <CardHeader className="border-b border-slate-100 pb-4">
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <CardTitle className="text-xl">{job.title}</CardTitle>
                    <p className="mt-1 text-sm text-slate-500">{job.company}</p>
                  </div>
                  <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${job.accent}`}>
                    {job.urgency}
                  </span>
                </div>
              </CardHeader>

              <CardContent className="pt-4">
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                  <div className="rounded-xl bg-slate-50 p-3">
                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                      <MapPin className="h-3.5 w-3.5" /> Location
                    </div>
                    <p className="text-base font-semibold text-slate-900">{job.location}</p>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-3">
                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                      <BriefcaseBusiness className="h-3.5 w-3.5" /> Type
                    </div>
                    <p className="text-base font-semibold text-slate-900">{job.type}</p>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-3">
                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                      <TimerReset className="h-3.5 w-3.5" /> Experience
                    </div>
                    <p className="text-base font-semibold text-slate-900">{job.experience}</p>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-3">
                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                      <Sparkles className="h-3.5 w-3.5" /> Skills
                    </div>
                    <p className="text-base font-semibold text-slate-900">{job.skills.length} key skills</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <span key={skill} className="rounded-full bg-white px-2.5 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200">
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Role fit</p>
                    <p className="mt-1 text-sm font-medium text-slate-800">{job.urgency}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="secondary">View Details</Button>
                    <Button className="gap-2">
                      Apply
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </section>
      </main>
    </div>
  )
}
