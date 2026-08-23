import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { LandingPage } from './pages/LandingPage'
import { AdminDashboard } from './pages/AdminDashboard'
import { SkillGapPage } from './pages/SkillGapPage'
import { StudentDashboard } from './pages/StudentDashboard'
import { PredictionPage } from './pages/PredictionPage'
import { CareerRecommendationsPage } from './pages/CareerRecommendationsPage'
import { LoginPage } from './pages/LoginPage'
import { TrainingProgramsPage } from './pages/TrainingProgramsPage'
import { CandidatesPage } from './pages/CandidatesPage'
import { SkillsPage } from './pages/SkillsPage'
import { EmploymentOutcomesPage } from './pages/EmploymentOutcomesPage'
import { JobsPage } from './pages/JobsPage'
import { AnalyticsPage } from './pages/AnalyticsPage'
import { SettingsPage } from './pages/SettingsPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/skill-gap" element={<SkillGapPage />} />
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/prediction" element={<PredictionPage />} />
        <Route path="/training" element={<TrainingProgramsPage />} />
        <Route path="/candidates" element={<CandidatesPage />} />
        <Route path="/skills" element={<SkillsPage />} />
        <Route path="/employment" element={<EmploymentOutcomesPage />} />
        <Route path="/recommendations" element={<CareerRecommendationsPage />} />
        <Route path="/career" element={<CareerRecommendationsPage />} />
        <Route path="/jobs" element={<JobsPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
