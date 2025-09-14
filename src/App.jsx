import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { ExamProvider } from './contexts/ExamContext'
import { ProctoringProvider } from './contexts/ProctoringContext'
import AppShell from './components/layout/AppShell'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import ExamBuilderPage from './pages/ExamBuilderPage'
import ExamTakingPage from './pages/ExamTakingPage'
import ProctoringReviewPage from './pages/ProctoringReviewPage'
import SettingsPage from './pages/SettingsPage'
import LandingPage from './pages/LandingPage'

function App() {
  return (
    <AuthProvider>
      <ExamProvider>
        <ProctoringProvider>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/app" element={<AppShell />}>
              <Route index element={<DashboardPage />} />
              <Route path="dashboard" element={<DashboardPage />} />
              <Route path="exam-builder" element={<ExamBuilderPage />} />
              <Route path="exam-builder/:examId" element={<ExamBuilderPage />} />
              <Route path="proctoring-review" element={<ProctoringReviewPage />} />
              <Route path="settings" element={<SettingsPage />} />
            </Route>
            <Route path="/exam/:examId" element={<ExamTakingPage />} />
          </Routes>
        </ProctoringProvider>
      </ExamProvider>
    </AuthProvider>
  )
}

export default App