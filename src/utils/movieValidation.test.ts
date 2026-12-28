import { toFormValues, toMovieInput, validateMovie } from './movieValidation'
import type { MovieFormValues } from './movieValidation'

const validValues: MovieFormValues = {
  title: 'Arrival',
  genre: 'Sci-Fi',
  year: '2016',
  runtime: '116',
  rating: '9',
  watched: true,
  description: 'A linguist tries to talk to visitors from space.',
}

it('accepts valid values', () => {
  expect(validateMovie(validValues)).toEqual({})
})

it('reports every required field that is empty', () => {
  const errors = validateMovie({ ...validValues, title: '   ', genre: '', year: '', runtime: '' })
  expect(Object.keys(errors).sort()).toEqual(['genre', 'runtime', 'title', 'year'])
})

const nextYear = String(new Date().getFullYear() + 1)

it.each([
  ['year', '1887'],
  ['year', nextYear],
  ['year', '20.5'],
  ['runtime', '0'],
  ['runtime', '-90'],
  ['runtime', '601'],
  ['rating', '11'],
  ['rating', '7.5'],
] as const)('rejects %s of %s', (field, value) => {
  expect(Object.keys(validateMovie({ ...validValues, [field]: value }))).toEqual([field])
})

it('accepts the lowest and highest allowed numbers', () => {
  const currentYear = String(new Date().getFullYear())
  expect(validateMovie({ ...validValues, year: '1888', runtime: '1', rating: '0' })).toEqual({})
  expect(
    validateMovie({ ...validValues, year: currentYear, runtime: '600', rating: '10' }),
  ).toEqual({})
})

it('converts text to numbers and trims spaces', () => {
  expect(toMovieInput({ ...validValues, title: '  Arrival ' })).toEqual({
    ...validValues,
    title: 'Arrival',
    year: 2016,
    runtime: 116,
    rating: 9,
  })
})

it('saves no rating when it is blank or the movie is unwatched', () => {
  expect(toMovieInput({ ...validValues, rating: '' }).rating).toBeNull()
  expect(toMovieInput({ ...validValues, watched: false }).rating).toBeNull()
})

it.each([
  ['watched and rated', true, 8],
  ['watched but not rated', true, null],
  ['unwatched', false, null],
])('keeps the same data when a %s movie goes through the form', (_, watched, rating) => {
  const input = { ...toMovieInput(validValues), watched, rating }
  expect(toMovieInput(toFormValues({ ...input, id: 'm01' }))).toEqual(input)
})
