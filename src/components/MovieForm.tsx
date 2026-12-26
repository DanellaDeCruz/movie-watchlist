import { useState } from 'react'
import type { ChangeEvent, FocusEvent, SubmitEvent } from 'react'
import { GENRES } from '../types/movie'
import type { MovieInput } from '../types/movie'
import { toMovieInput, validateMovie } from '../utils/movieValidation'
import type { MovieFormValues } from '../utils/movieValidation'
import Button from './Button'
import ErrorMessage from './ErrorMessage'
import FormField from './FormField'
import FormSelect from './FormSelect'
import FormTextarea from './FormTextarea'
import './MovieForm.css'

const EMPTY_VALUES: MovieFormValues = {
  title: '',
  genre: '',
  year: '',
  runtime: '',
  rating: '',
  watched: false,
  description: '',
}

interface MovieFormProps {
  /** Left out when adding a movie, so the form starts empty */
  initialValues?: MovieFormValues
  submitLabel: string
  /** Saves the movie. If it fails, the form stays open and shows the error. */
  onSubmit: (input: MovieInput) => Promise<void>
}

function MovieForm({ initialValues = EMPTY_VALUES, submitLabel, onSubmit }: MovieFormProps) {
  const [values, setValues] = useState(initialValues)
  const [touched, setTouched] = useState<Partial<Record<keyof MovieFormValues, boolean>>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const errors = validateMovie(values)
  const isValid = Object.keys(errors).length === 0

  // One handler for every text field: 'name' says which value to change
  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
  }

  function handleWatchedChange(event: ChangeEvent<HTMLInputElement>) {
    const { checked } = event.target
    setValues((current) => ({ ...current, watched: checked }))
  }

  function handleBlur(
    event: FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    const { name } = event.target
    setTouched((current) => ({ ...current, [name]: true }))
  }

  /** The props every text field needs, so they aren't repeated for each one */
  function fieldProps(name: Exclude<keyof MovieFormValues, 'watched'>) {
    return {
      id: name,
      name,
      value: values[name],
      onChange: handleChange,
      onBlur: handleBlur,
      error: touched[name] ? errors[name] : undefined,
    }
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!isValid || submitting) return

    setSubmitting(true)
    setSubmitError(null)
    try {
      await onSubmit(toMovieInput(values))
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Could not save the movie')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="movie-form" onSubmit={handleSubmit} noValidate>
      <FormField {...fieldProps('title')} label="Title" required />
      <FormSelect
        {...fieldProps('genre')}
        label="Genre"
        options={GENRES}
        placeholder="Choose a genre"
        required
      />
      <div className="movie-form-row">
        {/* inputMode shows the number keypad on phones */}
        <FormField {...fieldProps('year')} label="Year" inputMode="numeric" required />
        <FormField
          {...fieldProps('runtime')}
          label="Runtime (minutes)"
          inputMode="numeric"
          required
        />
      </div>

      <label className="movie-form-checkbox">
        <input
          type="checkbox"
          name="watched"
          checked={values.watched}
          onChange={handleWatchedChange}
        />
        I have watched this movie
      </label>
      {values.watched && (
        <FormField
          {...fieldProps('rating')}
          label="Rating out of 10 (optional)"
          inputMode="numeric"
        />
      )}

      <FormTextarea {...fieldProps('description')} label="Description (optional)" rows={4} />

      {submitError && <ErrorMessage message={submitError} />}
      <Button type="submit" disabled={!isValid || submitting}>
        {submitting ? 'Saving...' : submitLabel}
      </Button>
    </form>
  )
}

export default MovieForm
