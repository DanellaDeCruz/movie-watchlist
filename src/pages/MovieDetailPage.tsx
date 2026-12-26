import { Link, useParams } from 'react-router'
import ErrorMessage from '../components/ErrorMessage'
import LoadingSpinner from '../components/LoadingSpinner'
import WatchedBadge from '../components/WatchedBadge'
import { useMovie } from '../hooks/useMovies'
import './MovieDetailPage.css'

function MovieDetailPage() {
  // Reads the ':id' part of the URL, e.g. 'm01' from /movies/m01
  const { id = '' } = useParams<{ id: string }>()
  const { state, retry } = useMovie(id)

  return (
    <section>
      <Link to="/movies">Back to movies</Link>
      <h1>{state.status === 'success' ? state.data.title : 'Movie details'}</h1>

      {state.status === 'loading' && <LoadingSpinner label="Loading movie..." />}

      {state.status === 'error' && <ErrorMessage message={state.message} onRetry={retry} />}

      {state.status === 'success' && (
        <>
          <WatchedBadge watched={state.data.watched} />
          {state.data.description && <p>{state.data.description}</p>}
          <dl className="movie-facts">
            <dt>Genre</dt>
            <dd>{state.data.genre}</dd>
            <dt>Year</dt>
            <dd>{state.data.year}</dd>
            <dt>Runtime</dt>
            <dd>{state.data.runtime} minutes</dd>
            <dt>Rating</dt>
            <dd>{state.data.rating === null ? 'Not rated' : `${state.data.rating}/10`}</dd>
          </dl>
          <Link to={`/movies/${id}/edit`}>Edit movie</Link>
        </>
      )}
    </section>
  )
}

export default MovieDetailPage
