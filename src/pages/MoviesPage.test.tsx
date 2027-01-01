import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { getMovies } from '../services/movieService'
import type { Movie } from '../types/movie'
import MoviesPage from './MoviesPage'

// Replace the real service so the tests control what each request returns
vi.mock('../services/movieService')

const inception: Movie = {
  id: 'm01',
  title: 'Inception',
  genre: 'Sci-Fi',
  year: 2010,
  runtime: 148,
  rating: 9,
  watched: true,
  description: 'A thief who steals secrets through dreams.',
}

function renderPage() {
  render(
    <MemoryRouter>
      <MoviesPage />
    </MemoryRouter>,
  )
}

it('shows a loading message, then the movies', async () => {
  vi.mocked(getMovies).mockResolvedValue([inception])
  renderPage()

  expect(screen.getByRole('status')).toHaveTextContent('Loading movies...')
  expect(await screen.findByRole('link', { name: 'Inception' })).toHaveAttribute(
    'href',
    '/movies/m01',
  )
  expect(screen.queryByRole('status')).not.toBeInTheDocument()
})

it('shows an error and loads the movies after trying again', async () => {
  vi.mocked(getMovies)
    .mockRejectedValueOnce(new Error('Could not load movies'))
    .mockResolvedValue([inception])
  renderPage()

  expect(await screen.findByRole('alert')).toHaveTextContent('Could not load movies')
  await userEvent.click(screen.getByRole('button', { name: 'Try again' }))
  expect(await screen.findByRole('link', { name: 'Inception' })).toBeInTheDocument()
})

it('shows the empty state when there are no movies', async () => {
  vi.mocked(getMovies).mockResolvedValue([])
  renderPage()

  expect(await screen.findByRole('heading', { name: 'No movies yet' })).toBeInTheDocument()
})

it('filters the list, then shows everything again when the filters are cleared', async () => {
  const user = userEvent.setup()
  const coco: Movie = {
    ...inception,
    id: 'm02',
    title: 'Coco',
    genre: 'Animation',
    rating: null,
    watched: false,
  }
  vi.mocked(getMovies).mockResolvedValue([inception, coco])
  renderPage()

  await user.type(await screen.findByLabelText('Search by title'), 'inc')
  expect(screen.getByText('Showing 1 of 2 movies')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Inception' })).toBeInTheDocument()
  expect(screen.queryByRole('link', { name: 'Coco' })).not.toBeInTheDocument()

  await user.selectOptions(screen.getByLabelText('Status'), 'To watch')
  expect(screen.getByRole('heading', { name: 'No movies match your filters' })).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'Clear filters' }))
  expect(screen.getByText('Showing 2 of 2 movies')).toBeInTheDocument()
  expect(screen.getByLabelText('Search by title')).toHaveValue('')
})
