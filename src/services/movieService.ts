import type { Movie, MovieInput } from '../types/movie'

// BASE_URL is the 'base' value from vite.config.ts ('/movie-watchlist/'), in dev and on GitHub Pages.
// The JSON path is defined once, here only.
const DATA_URL = `${import.meta.env.BASE_URL}data/movies.json`
const DELAY_MS = 400

// In memory "database". Null until the JSON has been loaded once.
// Changes live here until the page is refreshed, then the JSON is loaded again.
let movies: Movie[] | null = null

function delay(ms: number = DELAY_MS): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function loadMovies(): Promise<Movie[]> {
  if (movies) return movies
  // fetch only rejects when the request can't be made at all, e.g. when offline
  const response = await fetch(DATA_URL).catch(() => {
    throw new Error('Could not load movies. Check your connection and try again.')
  })
  // An HTTP error such as 404 doesn't reject, so it is checked separately
  if (!response.ok) {
    throw new Error(`Could not load movies (HTTP ${response.status})`)
  }
  movies = (await response.json()) as Movie[]
  return movies
}

function findMovieOrThrow(list: Movie[], id: string): Movie {
  const movie = list.find((m) => m.id === id)
  if (!movie) {
    throw new Error('Movie not found')
  }
  return movie
}

export async function getMovies(): Promise<Movie[]> {
  await delay()
  const list = await loadMovies()
  return [...list]
}

export async function getMovieById(id: string): Promise<Movie> {
  await delay()
  const list = await loadMovies()
  return findMovieOrThrow(list, id)
}

export async function createMovie(input: MovieInput): Promise<Movie> {
  await delay()
  const list = await loadMovies()
  const newMovie: Movie = { ...input, id: crypto.randomUUID() }
  movies = [...list, newMovie]
  return newMovie
}

export async function updateMovie(id: string, input: MovieInput): Promise<Movie> {
  await delay()
  const list = await loadMovies()
  findMovieOrThrow(list, id)
  const updated: Movie = { ...input, id }
  movies = list.map((m) => (m.id === id ? updated : m))
  return updated
}

export async function deleteMovie(id: string): Promise<void> {
  await delay()
  const list = await loadMovies()
  findMovieOrThrow(list, id)
  movies = list.filter((m) => m.id !== id)
}

/** Test helper: clears the in-memory data so each test starts from the JSON again. */
export function resetMovieCache(): void {
  movies = null
}
