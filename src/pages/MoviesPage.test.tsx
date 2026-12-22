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
