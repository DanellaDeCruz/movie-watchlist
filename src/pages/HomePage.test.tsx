import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { getMovies } from '../services/movieService'
import type { Movie } from '../types/movie'
import HomePage from './HomePage'

vi.mock('../services/movieService')

function makeMovie(id: string, title: string, watched: boolean): Movie {
  return {
    id,
    title,
    genre: 'Drama',
    year: 2010,
    runtime: 120,
    rating: null,
    watched,
    description: '',
  }
}

function renderPage() {
  render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>,
  )
}

it('shows the totals and only the first three unwatched movies', async () => {
  vi.mocked(getMovies).mockResolvedValue([
    makeMovie('m01', 'Seen', true),
    makeMovie('m02', 'First', false),
    makeMovie('m03', 'Second', false),
    makeMovie('m04', 'Third', false),
    makeMovie('m05', 'Fourth', false),
  ])
  renderPage()

  const list = await screen.findByRole('list')
  const titles = within(list).getAllByRole('heading', { level: 3 })
  expect(titles.map((title) => title.textContent)).toEqual(['First', 'Second', 'Third'])

  const totals = screen.getAllByRole('definition').map((total) => total.textContent)
  expect(totals).toEqual(['5', '4', '1'])
})

it('shows an error and loads the watchlist after trying again', async () => {
  vi.mocked(getMovies)
    .mockRejectedValueOnce(new Error('Could not load movies'))
    .mockResolvedValue([])
  renderPage()

  expect(await screen.findByRole('alert')).toHaveTextContent('Could not load movies')
  await userEvent.click(screen.getByRole('button', { name: 'Try again' }))
  expect(await screen.findByText(/nothing left to watch/i)).toBeInTheDocument()
})
