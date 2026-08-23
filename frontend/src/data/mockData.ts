export const navItems = [
  { label: 'Dashboard', href: '/admin', icon: 'LayoutDashboard' },
  { label: 'Candidates', href: '/candidates', icon: 'Users' },
  { label: 'Skills', href: '/skills', icon: 'BriefcaseBusiness' },
  { label: 'Skill Gap Analysis', href: '/skill-gap', icon: 'Gauge' },
  { label: 'Training Programs', href: '/training', icon: 'GraduationCap' },
  { label: 'Employment Outcomes', href: '/employment', icon: 'TrendingUp' },
  { label: 'AI Predictions', href: '/prediction', icon: 'Sparkles' },
  { label: 'Recommendations', href: '/recommendations', icon: 'Bot' },
  { label: 'Jobs', href: '/jobs', icon: 'Briefcase' },
  { label: 'Analytics', href: '/analytics', icon: 'BarChart3' },
  { label: 'Settings', href: '/settings', icon: 'Settings' },
  { label: 'Logout', href: '/', icon: 'LogOut' },
]

export const kpiCards = [
  { label: 'Total Candidates', value: '12,480', change: '+12.4%', accent: 'bg-blue-50 text-blue-700' },
  { label: 'Training Participants', value: '7,340', change: '+9.1%', accent: 'bg-emerald-50 text-emerald-700' },
  { label: 'Employment Rate', value: '68.4%', change: '+3.8%', accent: 'bg-violet-50 text-violet-700' },
  { label: 'Training Completion Rate', value: '82.7%', change: '+4.2%', accent: 'bg-amber-50 text-amber-700' },
  { label: 'Average Skill Score', value: '72/100', change: '+6.5%', accent: 'bg-cyan-50 text-cyan-700' },
  { label: 'Identified Skill Gaps', value: '1,240', change: '-5.1%', accent: 'bg-rose-50 text-rose-700' },
]

export const employmentTrend = [
  { month: 'Jan', rate: 56 },
  { month: 'Feb', rate: 58 },
  { month: 'Mar', rate: 61 },
  { month: 'Apr', rate: 64 },
  { month: 'May', rate: 66 },
  { month: 'Jun', rate: 68 },
  { month: 'Jul', rate: 70 },
  { month: 'Aug', rate: 69 },
  { month: 'Sep', rate: 72 },
  { month: 'Oct', rate: 75 },
]

export const programEmployment = [
  { program: 'Digital Skills', employed: 78 },
  { program: 'AI & Data', employed: 84 },
  { program: 'Cloud', employed: 72 },
  { program: 'Retail', employed: 63 },
  { program: 'Healthcare', employed: 58 },
  { program: 'Manufacturing', employed: 61 },
]

export const topSkillGaps = [
  { skill: 'Python', gap: 48 },
  { skill: 'Data Analysis', gap: 42 },
  { skill: 'Cloud Computing', gap: 39 },
  { skill: 'Communication', gap: 35 },
  { skill: 'Cybersecurity', gap: 32 },
  { skill: 'Machine Learning', gap: 41 },
]

export const sectorData = [
  { name: 'IT', value: 42 },
  { name: 'Finance', value: 20 },
  { name: 'Healthcare', value: 16 },
  { name: 'Manufacturing', value: 13 },
  { name: 'Retail', value: 9 },
]

export const programTableData = [
  { name: 'AI & Data Analytics', participants: 1200, completion: 84, employment: 72, salary: 710000, skillImprovement: 38, impact: 84 },
  { name: 'Cloud Infrastructure', participants: 980, completion: 80, employment: 69, salary: 675000, skillImprovement: 32, impact: 79 },
  { name: 'Digital Marketing', participants: 740, completion: 76, employment: 58, salary: 560000, skillImprovement: 28, impact: 66 },
  { name: 'Cybersecurity', participants: 640, completion: 81, employment: 66, salary: 690000, skillImprovement: 34, impact: 78 },
  { name: 'Healthcare Support', participants: 520, completion: 88, employment: 60, salary: 480000, skillImprovement: 26, impact: 62 },
]

export const candidateSkills = [
  { skill: 'Python', score: 80 },
  { skill: 'SQL', score: 60 },
  { skill: 'Machine Learning', score: 55 },
  { skill: 'Communication', score: 85 },
  { skill: 'Power BI', score: 66 },
]

export const studentProfile = {
  name: 'Aarav Sharma',
  profileCompletion: 85,
  skillScore: 72,
  employmentProbability: 78,
  skillGaps: ['Advanced SQL', 'Deep Learning', 'Cloud Deployment'],
  recommendations: [
    { title: 'SQL for Data Analytics', duration: '4 weeks', difficulty: 'Intermediate', skills: ['SQL', 'Power BI'], reason: 'Strong alignment with your target analyst role' },
    { title: 'Machine Learning Fundamentals', duration: '6 weeks', difficulty: 'Intermediate', skills: ['ML', 'Python'], reason: 'Boosts employability in data and AI roles' },
    { title: 'Cloud Computing Essentials', duration: '5 weeks', difficulty: 'Beginner', skills: ['AWS', 'Cloud'], reason: 'Improves readiness for modern tech jobs' },
  ],
}

export const gapAnalysisData = {
  required: [
    { skill: 'Python', score: 85 },
    { skill: 'SQL', score: 80 },
    { skill: 'Machine Learning', score: 75 },
    { skill: 'Communication', score: 70 },
  ],
  current: [
    { skill: 'Python', score: 65 },
    { skill: 'SQL', score: 45 },
    { skill: 'Machine Learning', score: 30 },
    { skill: 'Communication', score: 75 },
  ],
}

export const predictionFactors = {
  positive: ['Strong Python skills', 'Internship experience', 'Training completion'],
  negative: ['Low SQL proficiency', 'Lack of industry certification'],
}

export const careerRoles = [
  { title: 'Data Analyst', match: 87, missing: ['Advanced SQL', 'Power BI'] },
  { title: 'ML Engineer', match: 72, missing: ['Deep Learning', 'MLOps'] },
  { title: 'Software Developer', match: 68, missing: ['System Design', 'DSA'] },
]

export const candidateMatches = [
  { name: 'Surbhi Verma', score: 92, experience: 2, location: 'Bengaluru', skills: ['Python', 'SQL', 'Power BI'] },
  { name: 'Rohit Nair', score: 88, experience: 1, location: 'Pune', skills: ['Python', 'Excel', 'Statistics'] },
  { name: 'Meera Iyer', score: 83, experience: 3, location: 'Hyderabad', skills: ['SQL', 'Tableau', 'Communication'] },
  { name: 'Karan Sethi', score: 76, experience: 2, location: 'Delhi', skills: ['Python', 'Cloud', 'ML'] },
]

export const radarChartData = [
  { subject: 'Python', score: 86 },
  { subject: 'SQL', score: 60 },
  { subject: 'ML', score: 58 },
  { subject: 'Communication', score: 82 },
  { subject: 'Cloud', score: 50 },
  { subject: 'Analytics', score: 72 },
]

export const governmentOverview = {
  trained: 10450,
  completed: 8760,
  employed: 5860,
  skillsMostLacking: ['Cloud Computing', 'Advanced SQL', 'Digital Literacy'],
  highestImpactPrograms: ['AI & Data Analytics', 'Cybersecurity', 'Cloud Infrastructure'],
  highestDemandIndustries: ['IT', 'Finance', 'Healthcare'],
  regions: ['Bengaluru', 'Delhi NCR', 'Hyderabad', 'Pune'],
}
