import type { Movie } from '../types/movie'
import { applyFilters, DEFAULT_FILTERS } from './movieFilters'
import type { MovieFilters } from './movieFilters'

const base: Omit<Movie, 'id' | 'title'> = {
  genre: 'Drama',
  year: 2000,
  runtime: 100,
  rating: null,
  watched: false,
  description: '',
}

const movies: Movie[] = [
  { ...base, id: '1', title: 'Parasite', genre: 'Thriller', year: 2019, rating: 9, watched: true },
  { ...base, id: '2', title: 'Coco', genre: 'Animation', year: 2017 },
  { ...base, id: '3', title: 'Cats', year: 2019, rating: 0, watched: true },
  { ...base, id: '4', title: 'Paddington', genre: 'Comedy', year: 2014, rating: 9, watched: true },
]

function titles(filters: Partial<MovieFilters>) {
  return applyFilters(movies, { ...DEFAULT_FILTERS, ...filters }).map((movie) => movie.title)
}

it('shows every movie from A to Z by default, without changing the original list', () => {
  const before = [...movies]
  expect(titles({})).toEqual(['Cats', 'Coco', 'Paddington', 'Parasite'])
  expect(movies).toEqual(before)
})

it('searches titles, ignoring capital letters and extra spaces', () => {
  expect(titles({ search: ' PA ' })).toEqual(['Paddington', 'Parasite'])
})

it('filters by genre and by watched status', () => {
  expect(titles({ genre: 'Animation' })).toEqual(['Coco'])
  expect(titles({ watched: 'Watched' })).toEqual(['Cats', 'Paddington', 'Parasite'])
  expect(titles({ watched: 'To watch' })).toEqual(['Coco'])
})

it('only returns movies that match every filter', () => {
  expect(titles({ search: 'pa', genre: 'Thriller', watched: 'Watched' })).toEqual(['Parasite'])
  expect(titles({ search: 'pa', watched: 'To watch' })).toEqual([])
})

it('sorts by year and rating, with ties in title order and unrated movies last', () => {
  expect(titles({ sort: 'Newest first' })).toEqual(['Cats', 'Parasite', 'Coco', 'Paddington'])
  expect(titles({ sort: 'Highest rated' })).toEqual(['Paddington', 'Parasite', 'Cats', 'Coco'])
})
