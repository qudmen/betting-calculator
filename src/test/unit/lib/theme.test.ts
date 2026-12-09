import { getStoredTheme, applyTheme, THEME_STORAGE_KEY } from '../../../lib/theme'

describe('Theme switch functionality - ThemeSwitch helpers', () => {
    beforeEach(() => {
        localStorage.setItem(THEME_STORAGE_KEY, 'light')
        document.documentElement.dataset.theme = 'light'
    })

    afterEach(() => {
        localStorage.clear()
        document.documentElement.dataset.theme = 'light'
    })

    it('getting the light theme from localStorage', async () => {
        expect(getStoredTheme()).toBe('light')
    })
    it('undefined theme in localStorage', async () => {
        localStorage.removeItem(THEME_STORAGE_KEY)
        expect(getStoredTheme()).toBe('dark')
    })
    it('getting the dark theme from localStorage', async () => {
        localStorage.setItem(THEME_STORAGE_KEY, 'dark')
        expect(getStoredTheme()).toBe('dark')
    })

    it('applying the light theme', async () => {
        applyTheme('light')
        expect(document.documentElement.dataset.theme).toBe('light')
        expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light')
        expect(getStoredTheme()).toBe('light')
    })
    it('applying the dark theme', async () => {
        applyTheme('dark')
        expect(document.documentElement.dataset.theme).toBe('dark')
        expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
        expect(getStoredTheme()).toBe('dark')
    })
})