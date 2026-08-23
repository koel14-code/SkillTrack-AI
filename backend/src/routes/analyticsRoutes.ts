import { Router } from 'express'

const router = Router()

router.get('/', (_req, res) => {
  res.json({
    totalCandidates: 12480,
    trainingParticipants: 7340,
    employmentRate: 68.4,
    trainingCompletionRate: 82.7,
    averageSkillScore: 72,
    identifiedSkillGaps: 1240,
    employmentTrend: [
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
    ],
    programEmployment: [
      { program: 'Digital Skills', employed: 78 },
      { program: 'AI & Data', employed: 84 },
      { program: 'Cloud', employed: 72 },
      { program: 'Retail', employed: 63 },
      { program: 'Healthcare', employed: 58 },
      { program: 'Manufacturing', employed: 61 },
    ],
    topSkillGaps: [
      { skill: 'Python', gap: 48 },
      { skill: 'Data Analysis', gap: 42 },
      { skill: 'Cloud Computing', gap: 39 },
      { skill: 'Communication', gap: 35 },
      { skill: 'Cybersecurity', gap: 32 },
      { skill: 'Machine Learning', gap: 41 },
    ],
    sectorData: [
      { name: 'IT', value: 42 },
      { name: 'Finance', value: 20 },
      { name: 'Healthcare', value: 16 },
      { name: 'Manufacturing', value: 13 },
      { name: 'Retail', value: 9 },
    ],
  })
})

router.get('/skill-gaps/:studentId', (req, res) => {
  const { studentId } = req.params

  if (studentId === 'stu-1') {
    return res.json({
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
      summary: {
        critical: 'Machine Learning: 45%',
        moderate: 'SQL: 35%',
        low: 'Python: 20%',
      },
    })
  }

  return res.json({
    required: [],
    current: [],
    summary: { critical: 'No major skill gaps identified', moderate: 'No moderate gaps', low: 'No low gaps' },
  })
})

export default router
