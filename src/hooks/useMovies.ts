import { useCallback } from 'react'
import { getMovieById, getMovies } from '../services/movieService'
import { useAsync } from './useAsync'

/** Loads the full movie list. */
export function useMovies() {
  return useAsync(getMovies)
}

/** Loads one movie, and loads again if the id changes. */
export function useMovie(id: string) {
  const load = useCallback(() => getMovieById(id), [id])
  return useAsync(load)
}
