import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { TournamentProvider } from './context/TournamentContext'
import { SettingsProvider } from './context/SettingsContext'
import { ViewProvider, useView } from './context/ViewContext'
import { KitsProvider } from './context/KitsContext'
import AppLayout from './components/layout/AppLayout'
import MobileLayout from './components/layout/MobileLayout'
import Login from './pages/auth/Login'
import Dashboard from './pages/dashboard/Dashboard'
import History from './pages/history/History'
import Players from './pages/players/Players'
import PlayerDetail from './pages/players/PlayerDetail'
import TournamentPage from './pages/tournament/Tournament'
import MyClub from './pages/myclub/MyClub'
import './styles/global.css'

function ProtectedRoute({ children }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return children
}

function AppRoutes() {
  const { user } = useAuth()
  const { isMobile } = useView()

  const Layout = isMobile ? MobileLayout : AppLayout

  const pages = (
    <>
      <Route index element={<Dashboard />} />
      <Route path="history" element={<History />} />
      <Route path="history/:seasonId" element={<History />} />
      <Route path="players" element={<Players />} />
      <Route path="players/:playerId" element={<PlayerDetail />} />
      <Route path="tournament" element={<TournamentPage />} />
      <Route path="my-club" element={<MyClub />} />
    </>
  )

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login />} />
      <Route path="/" element={
        <ProtectedRoute>
          <Layout />
        </ProtectedRoute>
      }>
        {pages}
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SettingsProvider>
          <ViewProvider>
            <KitsProvider>
            <TournamentProvider>
              <AppRoutes />
            </TournamentProvider>
            </KitsProvider>
          </ViewProvider>
        </SettingsProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
