import { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext(null)

const LARGE_FONT_KEY = 'tianxiaozhi_large_font'

export function AppProvider({ children }) {
  const [largeFont, setLargeFont] = useState(() => {
    try {
      return localStorage.getItem(LARGE_FONT_KEY) === '1'
    } catch {
      return false
    }
  })

  const [highlightCrop, setHighlightCrop] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(LARGE_FONT_KEY, largeFont ? '1' : '0')
    } catch {
      // ignore
    }
    if (largeFont) {
      document.documentElement.classList.add('large-font')
    } else {
      document.documentElement.classList.remove('large-font')
    }
  }, [largeFont])

  const toggleLargeFont = () => setLargeFont((v) => !v)

  return (
    <AppContext.Provider value={{ largeFont, toggleLargeFont, highlightCrop, setHighlightCrop }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
