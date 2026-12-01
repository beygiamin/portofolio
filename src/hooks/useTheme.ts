import { useCallback, useEffect, useState } from 'react'

export type Theme = 'dark' | 'light'

const storageKey = 'system-disturber:theme:v1'

function readThemePreference(): Theme {
  try {
    return window.localStorage.getItem(storageKey) === 'light' ? 'light' : 'dark'
  } catch (error) {
    console.error('Unable to read the theme preference.', error)
    return 'dark'
  }
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readThemePreference)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      window.localStorage.setItem(storageKey, theme)
    } catch (error) {
      console.error('Unable to save the theme preference.', error)
    }
  }, [theme])

  const toggle = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }, [])

  return { theme, toggle }
}
