import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import morgan from 'morgan'

import authRoutes from './routes/authRoutes.js'
import studentRoutes from './routes/studentRoutes.js'
import analyticsRoutes from './routes/analyticsRoutes.js'
import predictionRoutes from './routes/predictionRoutes.js'

const app = express()
const port = Number(process.env.PORT || 5000)

app.use(cors({ origin: process.env.FRONTEND_URL || '*', credentials: true }))
app.use(express.json())
app.use(morgan('dev'))

app.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'skilltrack-ai-backend', timestamp: new Date().toISOString() })
})

app.use('/api/auth', authRoutes)
app.use('/api/students', studentRoutes)
app.use('/api/analytics', analyticsRoutes)
app.use('/api/predictions', predictionRoutes)

app.listen(port, () => {
  console.log(`SkillTrack AI backend running on http://localhost:${port}`)
})
