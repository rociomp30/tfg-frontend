import { computed } from 'vue'
import { useQuasar } from 'quasar'

export const THEME_STORAGE_KEY = 'tfg-theme'

export function getStoredTheme() {
  if (typeof window === 'undefined') {
    return 'light'
  }

  return localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light'
}

export function useTheme() {
  const $q = useQuasar()

  function setTheme(mode) {
    const isDark = mode === 'dark'

    $q.dark.set(isDark)

    if (typeof window !== 'undefined') {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light')
      document.body.setAttribute('data-theme', isDark ? 'dark' : 'light')
    }
  }

  const isDarkTheme = computed({
    get: () => $q.dark.isActive,
    set: (value) => {
      setTheme(value ? 'dark' : 'light')
    },
  })

  return {
    isDarkTheme,
    setTheme,
  }
}
