import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import App from './App'
import { resetMovieCache } from './services/movieService'
import { useAuthStore } from './store/authStore'
import { useNotificationStore } from './store/notificationStore'
import type { Movie } from './types/movie'

const existingMovie: Movie = {
  id: 'm01',
  title: 'Inception',
  genre: 'Sci-Fi',
  year: 2010,
  runtime: 148,
  rating: 9,
  watched: true,
  description: 'A thief steals secrets through dreams.',
}

beforeEach(() => {
  resetMovieCache()
  useNotificationStore.setState({ notification: null })
  useAuthStore.setState({
    session: { token: 'test-token', email: 'demo@example.com', expiresAt: Date.now() + 60_000 },
  })
  // Only the network is faked, so the real form, service and pages run together
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => new Response(JSON.stringify([existingMovie]))),
  )
})

afterEach(() => {
  vi.unstubAllGlobals()
})

it('adds a movie, confirms it and shows it in the list', async () => {
  const user = userEvent.setup()
  render(
    <MemoryRouter initialEntries={['/movies/new']}>
      <App />
    </MemoryRouter>,
  )

  await user.type(screen.getByLabelText('Title'), 'Arrival')
  await user.selectOptions(screen.getByLabelText('Genre'), 'Sci-Fi')
  await user.type(screen.getByLabelText('Year'), '2016')
  await user.type(screen.getByLabelText('Runtime (minutes)'), '116')
  await user.click(screen.getByRole('button', { name: 'Add movie' }))

  // The new movie's own page opens, with a message to confirm it was saved
  expect(await screen.findByText('Arrival was added to your watchlist.')).toBeInTheDocument()
  expect(await screen.findByRole('heading', { level: 1, name: 'Arrival' })).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'Dismiss' }))
  expect(screen.queryByText('Arrival was added to your watchlist.')).not.toBeInTheDocument()

  const nav = screen.getByRole('navigation', { name: 'Main' })
  await user.click(within(nav).getByRole('link', { name: 'Movies' }))
  expect(await screen.findByRole('link', { name: 'Arrival' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Inception' })).toBeInTheDocument()
})
