import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import Button from '../components/Button'
import ButtonLink from '../components/ButtonLink'
import ConfirmDialog from '../components/ConfirmDialog'
import ErrorMessage from '../components/ErrorMessage'
import LoadingSpinner from '../components/LoadingSpinner'
import WatchedBadge from '../components/WatchedBadge'
import { usePageTitle } from '../hooks/usePageTitle'
import { useMovie } from '../hooks/useMovies'
import { deleteMovie } from '../services/movieService'
import { useAuthStore } from '../store/authStore'
import { useNotificationStore } from '../store/notificationStore'
import type { Movie } from '../types/movie'
import './MovieDetailPage.css'

function MovieDetailPage() {
  // Reads the ':id' part of the URL, e.g. 'm01' from /movies/m01
  const { id = '' } = useParams<{ id: string }>()
  const { state, retry } = useMovie(id)
  const navigate = useNavigate()
  const session = useAuthStore((store) => store.session)
  const showNotification = useNotificationStore((store) => store.showNotification)
  // Only this page needs to know if the dialog is open, so it stays in local state
  const [confirmingDelete, setConfirmingDelete] = useState(false)

  const heading = state.status === 'success' ? state.data.title : 'Movie details'
  usePageTitle(heading)

  // ConfirmDialog shows the error if deleteMovie fails
  async function handleDelete(movie: Movie) {
    await deleteMovie(movie.id)
    showNotification(`${movie.title} was deleted.`)
    // 'replace' stops the Back button returning to a movie that no longer exists
    navigate('/movies', { replace: true })
  }

  return (
    <section>
      <Link to="/movies" className="text-link">
        Back to movies
      </Link>
      <h1>{heading}</h1>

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
          {session ? (
            <div className="movie-actions">
              <ButtonLink to={`/movies/${id}/edit`} variant="secondary">
                Edit movie
              </ButtonLink>
              <Button variant="danger" onClick={() => setConfirmingDelete(true)}>
                Delete movie
              </Button>
            </div>
          ) : (
            <Link to="/login" state={{ from: `/movies/${id}` }} className="text-link">
              Log in to edit or delete this movie
            </Link>
          )}

          {session && confirmingDelete && (
            <ConfirmDialog
              title="Delete this movie?"
              confirmLabel="Delete"
              pendingLabel="Deleting..."
              onConfirm={() => handleDelete(state.data)}
              onCancel={() => setConfirmingDelete(false)}
            >
              <p>{state.data.title} will be removed from your watchlist.</p>
            </ConfirmDialog>
          )}
        </>
      )}
    </section>
  )
}

export default MovieDetailPage
