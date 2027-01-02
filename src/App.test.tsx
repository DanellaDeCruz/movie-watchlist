import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import App from './App'

// MemoryRouter lets a test start the app at any URL without a browser.
function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

it('shows the home page at /', () => {
  renderAt('/')
  expect(screen.getByRole('heading', { level: 1, name: /movie watchlist/i })).toBeInTheDocument()
  expect(screen.getByRole('navigation', { name: /main/i })).toBeInTheDocument()
})

it('shows the not-found page for an unknown route', () => {
  renderAt('/this-does-not-exist')
  expect(screen.getByRole('heading', { level: 1, name: /page not found/i })).toBeInTheDocument()
  expect(document.title).toBe('Page not found | Movie Watchlist')
})
