import type { Genre, Movie, MovieInput } from '../types/movie'

/** What the form holds while the user types. Inputs give text, so numbers start as strings. */
export interface MovieFormValues {
  title: string
  genre: Genre | ''
  year: string
  runtime: string
  rating: string
  watched: boolean
  description: string
}

/** One optional message per field. An empty object means the form is valid. */
export type MovieErrors = Partial<Record<keyof MovieFormValues, string>>

const MAX_TITLE_LENGTH = 100
const MAX_DESCRIPTION_LENGTH = 300
const FIRST_FILM_YEAR = 1888
const MAX_RUNTIME = 600

/** True for whole numbers from min to max. Rejects blanks, decimals and negatives. */
function isWholeNumberBetween(text: string, min: number, max: number): boolean {
  const trimmed = text.trim()
  if (!/^\d+$/.test(trimmed)) return false
  const value = Number(trimmed)
  return value >= min && value <= max
}

export function validateMovie(values: MovieFormValues): MovieErrors {
  const errors: MovieErrors = {}
  const currentYear = new Date().getFullYear()

  if (!values.title.trim()) {
    errors.title = 'Enter a title'
  } else if (values.title.trim().length > MAX_TITLE_LENGTH) {
    errors.title = `Title must be ${MAX_TITLE_LENGTH} characters or fewer`
  }

  if (!values.genre) {
    errors.genre = 'Choose a genre'
  }

  if (!isWholeNumberBetween(values.year, FIRST_FILM_YEAR, currentYear)) {
    errors.year = `Enter a year from ${FIRST_FILM_YEAR} to ${currentYear}`
  }

  if (!isWholeNumberBetween(values.runtime, 1, MAX_RUNTIME)) {
    errors.runtime = `Enter the runtime in minutes, from 1 to ${MAX_RUNTIME}`
  }

  // A rating is optional, and only applies to a movie that has been watched
  if (values.watched && values.rating.trim() && !isWholeNumberBetween(values.rating, 0, 10)) {
    errors.rating = 'Enter a whole number from 0 to 10, or leave it blank'
  }

  if (values.description.trim().length > MAX_DESCRIPTION_LENGTH) {
    errors.description = `Description must be ${MAX_DESCRIPTION_LENGTH} characters or fewer`
  }

  return errors
}

/** Turns a saved movie into form values, so the edit form can start pre-filled. */
export function toFormValues(movie: Movie): MovieFormValues {
  return {
    title: movie.title,
    genre: movie.genre,
    year: String(movie.year),
    runtime: String(movie.runtime),
    rating: movie.rating === null ? '' : String(movie.rating),
    watched: movie.watched,
    description: movie.description,
  }
}

/** Turns valid form values into the data the movie service expects. */
export function toMovieInput(values: MovieFormValues): MovieInput {
  if (!values.genre) {
    throw new Error('Choose a genre')
  }
  const hasRating = values.watched && values.rating.trim() !== ''

  return {
    title: values.title.trim(),
    genre: values.genre,
    year: Number(values.year),
    runtime: Number(values.runtime),
    rating: hasRating ? Number(values.rating) : null,
    watched: values.watched,
    description: values.description.trim(),
  }
}
