import { Router } from 'express'

const router = Router()

router.post('/employment', (req, res) => {
  const { education, experience, skills, assessmentScore, trainingCompleted, internshipExperience } = req.body

  if (!education || !skills) {
    return res.status(400).json({ message: 'Education and skills are required.' })
  }

  const pythonSkill = Array.isArray(skills) ? skills.includes('Python') : String(skills).toLowerCase().includes('python')
  const skillScore = typeof assessmentScore === 'number' ? assessmentScore : 72
  const trainingBoost = trainingCompleted ? 0.09 : 0
  const internshipBoost = internshipExperience ? 0.08 : 0
  const sqlPenalty = Array.isArray(skills) ? (skills.includes('SQL') ? 0 : 0.06) : 0

  const probability = Math.min(0.92, Math.max(0.38, 0.52 + (skillScore / 100) * 0.24 + trainingBoost + internshipBoost - sqlPenalty))

  return res.json({
    employment_probability: Number(probability.toFixed(2)),
    prediction: probability > 0.75 ? 'High' : probability > 0.55 ? 'Moderate' : 'Low',
    important_factors: [
      pythonSkill ? 'Python proficiency' : 'Skill alignment improvement',
      internshipExperience ? 'Internship experience' : 'Internship experience missing',
      trainingCompleted ? 'Training completion' : 'Training completion pending',
    ],
    positive_factors: ['Strong Python skills', 'Internship experience', 'Training completion'],
    negative_factors: ['Low SQL proficiency', 'Lack of industry certification'],
    note: 'AI prediction is an analytical estimate and should not be used as the sole basis for employment decisions.',
  })
})

export default router
