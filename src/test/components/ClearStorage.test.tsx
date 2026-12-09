import { render, screen } from '@testing-library/react'
import ClearStorage, { ClearStorageButtonTestId, ClearStorageIconTestId } from '../../components/layout/buttons/ClearStorage'
import userEvent from '@testing-library/user-event'


describe('ClearStorage button', () => {
    beforeEach(() => {
        localStorage.setItem('sum', '10')
        localStorage.setItem('odd', '2')
    })

    afterEach(() => {
        localStorage.clear()
    })

    it('renders a clear-storage button with an icon', () => {
        render(<ClearStorage onReload={vi.fn()} />)

        const button = screen.getByTestId(ClearStorageButtonTestId)
        const icon = screen.getByTestId(ClearStorageIconTestId)

        expect(button).toBeInTheDocument()
        expect(icon).toBeInTheDocument()
    })

    it('clears the storage and reloads the page with the onReload function', async () => {
        const user = userEvent.setup()
        const reloadMock = vi.fn()

        render(<ClearStorage onReload={reloadMock} />)

        await user.click(screen.getByTestId(ClearStorageButtonTestId))

        expect(localStorage.getItem('sum')).toBeNull()
        expect(localStorage.getItem('odd')).toBeNull()

        expect(Object.keys(localStorage)).toHaveLength(0)

        expect(reloadMock).toHaveBeenCalledOnce()
    })

    it("the storage is rendered when the onReload function is ommited", async () => {
        const user = userEvent.setup()

        render(<ClearStorage />)

        await user.click(screen.getByTestId(ClearStorageButtonTestId))
    })
})