import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import BetForm from './BetForm'

describe('BetForm', () => {
    it('renders', () => {
        render(<BetForm onAddRecord={() => { }} />)
        expect(screen.getByRole('button', { name: /calculate/i })).toBeInTheDocument()
    })
})