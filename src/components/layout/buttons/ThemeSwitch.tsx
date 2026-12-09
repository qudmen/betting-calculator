import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import { applyTheme, getStoredTheme, type Theme } from '../../../lib/theme'

export const ThemeSwitchButtonTestId = 'theme-switch-button'
export const ThemeSwitchIconTestId = 'theme-switch-icon'

export default function ThemeSwitch() {
  const [theme, setTheme] = useState<Theme>(() => getStoredTheme())

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  function toggleTheme() {
    setTheme((previous) => (previous === 'dark' ? 'light' : 'dark'))
  }

  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      className="btn btn-outline-secondary d-flex align-items-center justify-content-center p-0 rounded-2 shadow-sm"
      style={styles.button}
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      data-testid={ThemeSwitchButtonTestId}
    >
      {isDark ? (
        <Sun
          size={20}
          aria-hidden
          data-testid={ThemeSwitchIconTestId}
        />
      ) : (
        <Moon
          size={20}
          aria-hidden
          data-testid={ThemeSwitchIconTestId}
        />
      )}
    </button>
  )
}

const styles = {
  button: {
    width: '2.5rem',
    height: '2.5rem',
  },
} as const