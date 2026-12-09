import { render, screen } from '@testing-library/react'

import FloatingButtons from '../../../components/layout/FloatingButtons'

import { ThemeSwitchButtonTestId } from '../../../components/layout/buttons/ThemeSwitch'
import { ClearStorageButtonTestId } from '../../../components/layout/buttons/ClearStorage'


describe('FloatingButtons component', () => {
    beforeEach(() => {

    })
    afterEach(() => { })

    it('renders a component with two buttons: theme switch and clear storage', () => {
        render(<FloatingButtons />)

        const themeSwitchButton = screen.getByTestId(ThemeSwitchButtonTestId)
        const clearStorageButton = screen.getByTestId(ClearStorageButtonTestId)

        expect(themeSwitchButton).toBeInTheDocument()
        expect(clearStorageButton).toBeInTheDocument()
    })
})
