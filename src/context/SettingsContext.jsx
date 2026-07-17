import { createContext, useContext, useState, useEffect } from 'react'
import { SEASONS as BASE_SEASONS } from '../data/db'

const SettingsContext = createContext(null)

const NAMES_KEY = 'tournament_season_names'
const APP_NAME_KEY = 'tournament_app_name'
const FINISHED_TOURNAMENTS_KEY = 'tournament_finished_history'

function loadSeasonNames() {
  try { return JSON.parse(localStorage.getItem(NAMES_KEY) || '{}') } catch { return {} }
}

function loadFinishedTournaments() {
  try { return JSON.parse(localStorage.getItem(FINISHED_TOURNAMENTS_KEY) || '[]') } catch { return [] }
}

export function SettingsProvider({ children }) {
  const [seasonNames, setSeasonNames] = useState(loadSeasonNames)
  const [appName, setAppName] = useState(() => localStorage.getItem(APP_NAME_KEY) || 'турнир названия')
  const [finishedTournaments, setFinishedTournaments] = useState(loadFinishedTournaments)

  useEffect(() => {
    localStorage.setItem(NAMES_KEY, JSON.stringify(seasonNames))
  }, [seasonNames])

  useEffect(() => {
    localStorage.setItem(APP_NAME_KEY, appName)
  }, [appName])

  // Периодически проверяем localStorage на предмет новых завершённых турниров
  // (TournamentContext пишет туда напрямую, чтобы избежать циклической зависимости контекстов)
  useEffect(() => {
    const checkForUpdates = () => {
      const fresh = loadFinishedTournaments()
      setFinishedTournaments(prev => {
        if (fresh.length !== prev.length) return fresh
        return prev
      })
    }
    const interval = setInterval(checkForUpdates, 1000)
    window.addEventListener('storage', checkForUpdates)
    return () => {
      clearInterval(interval)
      window.removeEventListener('storage', checkForUpdates)
    }
  }, [])

  const renameSeason = (seasonId, newName) => {
    setSeasonNames(prev => ({ ...prev, [seasonId]: newName }))
  }

  const getSeasonName = (seasonId) => {
    return seasonNames[seasonId] || BASE_SEASONS.find(s => s.id === seasonId)?.name
  }

  return (
    <SettingsContext.Provider value={{
      appName, setAppName,
      seasonNames, renameSeason, getSeasonName,
      finishedTournaments,
    }}>
      {children}
    </SettingsContext.Provider>
  )
}

export const useSettings = () => useContext(SettingsContext)
