import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import ThemeSwitch, { ThemeSwitchButtonTestId, ThemeSwitchIconTestId } from '../../components/layout/buttons/ThemeSwitch'
import { getStoredTheme, THEME_STORAGE_KEY } from '../../lib/theme'


describe('ThemeSwitch button (UI)', () => {
    it('renders a theme-switch button with an icon', () => {
        render(<ThemeSwitch />)

        const button = screen.getByTestId(ThemeSwitchButtonTestId)
        const icon = screen.getByTestId(ThemeSwitchIconTestId)

        expect(button).toBeInTheDocument()
        expect(icon).toBeInTheDocument()
    })
})

describe('ThemeSwitch button (functionality)', () => {
    beforeEach(() => {
        localStorage.setItem(THEME_STORAGE_KEY, 'light')
    })

    afterEach(() => {
        localStorage.clear()
    })

    it('toggles the theme when the button is clicked', async () => {
        const user = userEvent.setup()

        render(<ThemeSwitch />)

        await user.click(screen.getByTestId(ThemeSwitchButtonTestId))

        expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
        expect(document.documentElement.dataset.theme).toBe('dark')
    })

    it('checks the stored theme in localStorage', async () => {
        const user = userEvent.setup()
        expect(getStoredTheme()).toBe('light')

        render(<ThemeSwitch />)

        expect(document.documentElement.dataset.theme).toBe('light')

        await user.click(screen.getByTestId(ThemeSwitchButtonTestId))

        expect(getStoredTheme()).toBe('dark')
    })

    it('sets the localStorage theme to undefined and tests theme rendering', async () => {
        localStorage.removeItem(THEME_STORAGE_KEY)
        expect(getStoredTheme()).toBe('dark')

        render(<ThemeSwitch />)

        expect(document.documentElement.dataset.theme).toBe('dark')
    })

})