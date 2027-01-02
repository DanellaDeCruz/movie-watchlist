import { Link, useNavigate, useParams } from 'react-router'
import ErrorMessage from '../components/ErrorMessage'
import LoadingSpinner from '../components/LoadingSpinner'
import MovieForm from '../components/MovieForm'
import { usePageTitle } from '../hooks/usePageTitle'
import { useMovie } from '../hooks/useMovies'
import { updateMovie } from '../services/movieService'
import { useNotificationStore } from '../store/notificationStore'
import type { MovieInput } from '../types/movie'
import { toFormValues } from '../utils/movieValidation'

function EditMoviePage() {
  usePageTitle('Edit movie')
  const { id = '' } = useParams<{ id: string }>()
  const { state, retry } = useMovie(id)
  const navigate = useNavigate()
  const showNotification = useNotificationStore((store) => store.showNotification)

  // MovieForm shows the error if updateMovie fails
  async function handleSubmit(input: MovieInput) {
    const movie = await updateMovie(id, input)
    showNotification(`${movie.title} was updated.`)
    navigate(`/movies/${id}`)
  }

  return (
    <section>
      {state.status === 'error' ? (
        <Link to="/movies" className="text-link">Back to movies</Link>
      ) : (
        <Link to={`/movies/${id}`} className="text-link">
          Cancel and go back
        </Link>
      )}
      <h1>Edit movie</h1>

      {state.status === 'loading' && <LoadingSpinner label="Loading movie..." />}

      {state.status === 'error' && <ErrorMessage message={state.message} onRetry={retry} />}

      {/* The form only appears once the movie has loaded, because useState
          reads its starting values the first time a component is shown */}
      {state.status === 'success' && (
        <MovieForm
          initialValues={toFormValues(state.data)}
          submitLabel="Save changes"
          onSubmit={handleSubmit}
        />
      )}
    </section>
  )
}

export default EditMoviePage
