export const GENRES = [
  'Action',
  'Animation',
  'Comedy',
  'Drama',
  'Horror',
  'Romance',
  'Sci-Fi',
  'Thriller',
] as const

export type Genre = (typeof GENRES)[number]

export interface Movie {
  id: string
  title: string
  genre: Genre
  year: number
  /** Runtime in minutes */
  runtime: number
  /** Personal rating out of 10, or null if not rated yet */
  rating: number | null
  watched: boolean
  description: string
}

/** The fields a user fills in when adding or editing a movie (id is generated) */
export type MovieInput = Omit<Movie, 'id'>
