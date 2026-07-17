import { useState, useEffect } from 'react'

export function useViewMode() {
  const [mode, setMode] = useState(() => {
    const saved = localStorage.getItem('view_mode')
    if (saved) return saved
    // Автоопределение по ширине экрана
    return window.innerWidth < 768 ? 'mobile' : 'desktop'
  })

  useEffect(() => {
    localStorage.setItem('view_mode', mode)
  }, [mode])

  const toggleMode = () => setMode(m => m === 'desktop' ? 'mobile' : 'desktop')

  return { mode, setMode, toggleMode, isMobile: mode === 'mobile' }
}
