import { useCallback, useEffect, useState } from 'react'

const THEME_STORAGE_KEY = 'theme'
const DARK = 'dark'
const LIGHT = 'light'

// Le thème initial est posé par le script de index.html (choix enregistré ou préférence système).
function readInitialTheme() {
  return document.documentElement.dataset.theme === DARK ? DARK : LIGHT
}

function storeTheme(theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Stockage indisponible (navigation privée…) : le thème ne sera simplement pas mémorisé.
  }
}

export function useTheme() {
  const [theme, setTheme] = useState(readInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  // On n'enregistre le thème que lorsque le visiteur le choisit explicitement :
  // sinon le site continue de suivre la préférence du système.
  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = current === DARK ? LIGHT : DARK
      storeTheme(next)
      return next
    })
  }, [])

  return { isDark: theme === DARK, toggleTheme }
}
