import { useMemo, useState } from 'react'
import { ArrowRight, BriefcaseBusiness, Filter, Search, Star } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Sidebar } from '../components/layout/Sidebar'

const skills = [
  {
    name: 'Python',
    category: 'Programming',
    proficiency: 'Advanced',
    learners: 1840,
    demand: 'High demand',
    accent: 'bg-emerald-50 text-emerald-700',
  },
  {
    name: 'SQL',
    category: 'Data Analytics',
    proficiency: 'Intermediate',
    learners: 1625,
    demand: 'High demand',
    accent: 'bg-emerald-50 text-emerald-700',
  },
  {
    name: 'Cloud Computing',
    category: 'Infrastructure',
    proficiency: 'Intermediate',
    learners: 1290,
    demand: 'Growing',
    accent: 'bg-sky-50 text-sky-700',
  },
  {
    name: 'Machine Learning',
    category: 'AI',
    proficiency: 'Advanced',
    learners: 970,
    demand: 'High demand',
    accent: 'bg-violet-50 text-violet-700',
  },
  {
    name: 'Power BI',
    category: 'Business Intelligence',
    proficiency: 'Intermediate',
    learners: 1180,
    demand: 'Growing',
    accent: 'bg-amber-50 text-amber-700',
  },
  {
    name: 'Communication',
    category: 'Soft Skills',
    proficiency: 'Strong',
    learners: 1560,
    demand: 'Stable',
    accent: 'bg-slate-200 text-slate-700',
  },
]

export function SkillsPage() {
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All categories')

  const categories = ['All categories', ...new Set(skills.map((skill) => skill.category))]

  const filteredSkills = useMemo(() => {
    return skills.filter((skill) => {
      const matchesSearch =
        skill.name.toLowerCase().includes(search.toLowerCase()) ||
        skill.category.toLowerCase().includes(search.toLowerCase())

      const matchesCategory = categoryFilter === 'All categories' || skill.category === categoryFilter
      return matchesSearch && matchesCategory
    })
  }, [search, categoryFilter])

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-8">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Skill inventory</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Skills</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              Demo sample data for prototype review only. This page tracks high-priority skills, learner coverage, and demand signals across skill-building programs.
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
                aria-label="Search skills"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search skills or categories"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm text-slate-800 outline-none transition focus:border-slate-400 focus:bg-white"
              />
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <Filter className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <select
                  aria-label="Filter skills by category"
                  value={categoryFilter}
                  onChange={(event) => setCategoryFilter(event.target.value)}
                  className="appearance-none rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-8 text-sm text-slate-800 outline-none transition focus:border-slate-400 focus:bg-white"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <Button
                variant="secondary"
                onClick={() => {
                  setCategoryFilter('All categories')
                  setSearch('')
                }}
                className="whitespace-nowrap"
              >
                Clear
              </Button>
            </div>
          </CardContent>
        </Card>

        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredSkills.length > 0 ? (
            filteredSkills.map((skill) => (
              <Card key={skill.name} className="overflow-hidden">
                <CardHeader className="border-b border-slate-100 pb-4">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${skill.accent}`}>
                      {skill.demand}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
                      <BriefcaseBusiness className="h-4 w-4" />
                    </div>
                  </div>
                  <CardTitle className="text-xl leading-6">{skill.name}</CardTitle>
                </CardHeader>

                <CardContent className="space-y-4 pt-4">
                  <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-sm">
                    <span className="text-slate-500">Category</span>
                    <span className="font-semibold text-slate-900">{skill.category}</span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-sm">
                    <span className="flex items-center gap-2 text-slate-500">
                      <Star className="h-4 w-4" /> Proficiency
                    </span>
                    <span className="font-semibold text-slate-900">{skill.proficiency}</span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-sm">
                    <span className="text-slate-500">Learners</span>
                    <span className="font-semibold text-slate-900">{skill.learners.toLocaleString()}</span>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white p-3">
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="text-slate-500">Demand signal</span>
                      <span className="font-semibold text-slate-900">{skill.demand}</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-slate-900"
                        style={{
                          width:
                            skill.demand === 'High demand'
                              ? '88%'
                              : skill.demand === 'Growing'
                                ? '72%'
                                : '58%',
                        }}
                      />
                    </div>
                  </div>

                  <Button className="w-full gap-2" variant="secondary">
                    View Details
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="border-dashed border-slate-300 bg-white md:col-span-2 xl:col-span-3">
              <CardContent className="p-8 text-center">
                <p className="text-lg font-semibold text-slate-800">No skills match your search.</p>
                <p className="mt-2 text-sm text-slate-500">Try another keyword or change the category filter.</p>
              </CardContent>
            </Card>
          )}
        </section>
      </main>
    </div>
  )
}
