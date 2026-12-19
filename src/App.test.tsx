import { render, screen } from '@testing-library/react'
import App from './App'

// Smoke test: confirms Vitest + React Testing Library are wired up.
// Replace with real component tests later (see plan, 31 Dec).
it('renders the app heading', () => {
  render(<App />)
  expect(screen.getByRole('heading', { name: /movie watchlist/i })).toBeInTheDocument()
})
