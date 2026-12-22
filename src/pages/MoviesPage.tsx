import { Link } from 'react-router'
import EmptyState from '../components/EmptyState'
import ErrorMessage from '../components/ErrorMessage'
import LoadingSpinner from '../components/LoadingSpinner'
import MovieCard from '../components/MovieCard'
import { useMovies } from '../hooks/useMovies'
import './MoviesPage.css'

function MoviesPage() {
  const { state, retry } = useMovies()

  return (
    <section>
      <h1>Movies</h1>

      {state.status === 'loading' && <LoadingSpinner label="Loading movies..." />}

      {state.status === 'error' && <ErrorMessage message={state.message} onRetry={retry} />}

      {state.status === 'success' && state.data.length === 0 && (
        <EmptyState title="No movies yet">
          <Link to="/movies/new">Add your first movie</Link>
        </EmptyState>
      )}

      {state.status === 'success' && state.data.length > 0 && (
        <ul className="movie-grid">
          {state.data.map((movie) => (
            <li key={movie.id}>
              <MovieCard movie={movie} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default MoviesPage
