import { Router } from 'express'

const router = Router()

const students = [
  {
    id: 'stu-1',
    name: 'Aarav Sharma',
    education: 'B.Tech Computer Science',
    skills: ['Python', 'SQL', 'Machine Learning', 'Communication'],
    employmentStatus: 'EMPLOYED',
    location: 'Bengaluru',
    profileCompletion: 85,
    employmentProbability: 78,
  },
  {
    id: 'stu-2',
    name: 'Surbhi Verma',
    education: 'B.Sc Data Science',
    skills: ['Python', 'Power BI', 'SQL'],
    employmentStatus: 'EMPLOYED',
    location: 'Pune',
    profileCompletion: 90,
    employmentProbability: 82,
  },
  {
    id: 'stu-3',
    name: 'Rohit Nair',
    education: 'Diploma in IT',
    skills: ['Excel', 'Python', 'Statistics'],
    employmentStatus: 'SEEKING',
    location: 'Hyderabad',
    profileCompletion: 72,
    employmentProbability: 60,
  },
]

router.get('/', (_req, res) => {
  res.json({ students })
})

router.get('/:id', (req, res) => {
  const student = students.find((entry) => entry.id === req.params.id)
  if (!student) {
    return res.status(404).json({ message: 'Student not found.' })
  }
  return res.json({ student })
})

router.put('/:id', (req, res) => {
  const student = students.find((entry) => entry.id === req.params.id)
  if (!student) {
    return res.status(404).json({ message: 'Student not found.' })
  }

  const updated = { ...student, ...req.body }
  Object.assign(student, updated)
  return res.json({ student })
})

export default router
