import type { Genre, Movie } from '../types/movie'

// An empty string means the dropdown's first option: everything, or A to Z
export const WATCHED_OPTIONS = ['Watched', 'To watch'] as const
export const SORT_OPTIONS = ['Newest first', 'Highest rated'] as const

export interface MovieFilters {
  search: string
  genre: Genre | ''
  watched: (typeof WATCHED_OPTIONS)[number] | ''
  sort: (typeof SORT_OPTIONS)[number] | ''
}

export const DEFAULT_FILTERS: MovieFilters = { search: '', genre: '', watched: '', sort: '' }

function compareMovies(a: Movie, b: Movie, sort: MovieFilters['sort']): number {
  const byTitle = a.title.localeCompare(b.title)
  // '|| byTitle' puts movies with the same year or rating in title order
  if (sort === 'Newest first') return b.year - a.year || byTitle
  // -1 puts movies with no rating after those rated 0
  if (sort === 'Highest rated') return (b.rating ?? -1) - (a.rating ?? -1) || byTitle
  return byTitle
}

/** Returns the movies that match every filter, in the chosen order. */
export function applyFilters(movies: Movie[], filters: MovieFilters): Movie[] {
  const search = filters.search.trim().toLowerCase()

  // filter() makes a new array, so sorting it doesn't change the original list
  return movies
    .filter(
      (movie) =>
        movie.title.toLowerCase().includes(search) &&
        (!filters.genre || movie.genre === filters.genre) &&
        (!filters.watched || movie.watched === (filters.watched === 'Watched')),
    )
    .sort((a, b) => compareMovies(a, b, filters.sort))
}
