import { createContext, useContext } from 'react'
import { useKits } from '../hooks/useKits'

const KitsContext = createContext(null)

export function KitsProvider({ children }) {
  const kitsData = useKits()
  return <KitsContext.Provider value={kitsData}>{children}</KitsContext.Provider>
}

export const useKitsContext = () => useContext(KitsContext)
