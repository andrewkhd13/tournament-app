import { createContext, useContext } from 'react'
import { useViewMode } from '../hooks/useViewMode'

const ViewContext = createContext(null)

export function ViewProvider({ children }) {
  const viewMode = useViewMode()
  return <ViewContext.Provider value={viewMode}>{children}</ViewContext.Provider>
}

export const useView = () => useContext(ViewContext)
