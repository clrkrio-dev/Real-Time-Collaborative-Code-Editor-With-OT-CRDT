import './assets/styles/App.css'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './assets/context/AuthContext'
import { SettingsProvider } from './assets/context/SettingsContext'
import ProtectedRoute from './assets/components/auth/ProtectedRoute'
import AppShell from './assets/components/layout/AppShell'
import LandingPage from './assets/pages/LandingPage'
import LoginPage from './assets/pages/LoginPage'
import DashboardPage from './assets/pages/DashboardPage'
import EditorPage from './assets/pages/EditorPage'
import HistoryPage from './assets/pages/HistoryPage'
import TeamPage from './assets/pages/TeamPage'
import SettingsPage from './assets/pages/SettingsPage'
import SignedOutPage from './assets/pages/SignedOutPage'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SettingsProvider>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signed-out" element={<SignedOutPage />} />
            <Route
              path="/app"
              element={
                <ProtectedRoute>
                  <AppShell />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<DashboardPage />} />
              <Route path="editor" element={<EditorPage />} />
              <Route path="history" element={<HistoryPage />} />
              <Route path="team" element={<TeamPage />} />
              <Route path="settings" element={<SettingsPage />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </SettingsProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}