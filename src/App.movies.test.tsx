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

it('edits a movie from a pre-filled form', async () => {
  const user = userEvent.setup()
  render(
    <MemoryRouter initialEntries={['/movies/m01/edit']}>
      <App />
    </MemoryRouter>,
  )

  const title = await screen.findByLabelText('Title')
  expect(title).toHaveValue('Inception')
  expect(screen.getByLabelText('Genre')).toHaveValue('Sci-Fi')
  expect(screen.getByLabelText('Year')).toHaveValue('2010')
  expect(screen.getByLabelText('Runtime (minutes)')).toHaveValue('148')
  expect(screen.getByLabelText(/rating/i)).toHaveValue('9')

  await user.clear(title)
  await user.type(title, 'Inception (Director Cut)')
  await user.click(screen.getByRole('button', { name: 'Save changes' }))

  expect(await screen.findByText('Inception (Director Cut) was updated.')).toBeInTheDocument()
  expect(
    await screen.findByRole('heading', { level: 1, name: 'Inception (Director Cut)' }),
  ).toBeInTheDocument()
})

it('shows an error instead of the form when the movie does not exist', async () => {
  render(
    <MemoryRouter initialEntries={['/movies/unknown/edit']}>
      <App />
    </MemoryRouter>,
  )

  expect(await screen.findByRole('alert')).toHaveTextContent('Movie not found')
  expect(screen.queryByLabelText('Title')).not.toBeInTheDocument()
})

it('deletes a movie only after the user confirms', async () => {
  const user = userEvent.setup()
  render(
    <MemoryRouter initialEntries={['/movies/m01']}>
      <App />
    </MemoryRouter>,
  )

  await user.click(await screen.findByRole('button', { name: 'Delete movie' }))
  await user.click(screen.getByRole('button', { name: 'Cancel' }))
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  expect(screen.getByRole('heading', { level: 1, name: 'Inception' })).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'Delete movie' }))
  await user.click(screen.getByRole('button', { name: 'Delete' }))

  // It was the only movie, so the list is now empty
  expect(await screen.findByText('Inception was deleted.')).toBeInTheDocument()
  expect(await screen.findByText('No movies yet')).toBeInTheDocument()
})

it('hides edit and delete from logged-out users', async () => {
  useAuthStore.setState({ session: null })
  render(
    <MemoryRouter initialEntries={['/movies/m01']}>
      <App />
    </MemoryRouter>,
  )

  expect(
    await screen.findByRole('link', { name: 'Log in to edit or delete this movie' }),
  ).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Delete movie' })).not.toBeInTheDocument()
  expect(screen.queryByRole('link', { name: 'Edit movie' })).not.toBeInTheDocument()
})
