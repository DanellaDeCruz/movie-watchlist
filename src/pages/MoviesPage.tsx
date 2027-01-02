import { useState } from 'react'
import { Link } from 'react-router'
import Button from '../components/Button'
import EmptyState from '../components/EmptyState'
import ErrorMessage from '../components/ErrorMessage'
import LoadingSpinner from '../components/LoadingSpinner'
import MovieCard from '../components/MovieCard'
import MovieFilterBar from '../components/MovieFilterBar'
import { usePageTitle } from '../hooks/usePageTitle'
import { useMovies } from '../hooks/useMovies'
import { applyFilters, DEFAULT_FILTERS } from '../utils/movieFilters'

function MoviesPage() {
  usePageTitle('Movies')
  const { state, retry } = useMovies()
  const [filters, setFilters] = useState(DEFAULT_FILTERS)

  // Worked out on every render, so it always matches the movies and filters
  const allMovies = state.status === 'success' ? state.data : []
  const visibleMovies = applyFilters(allMovies, filters)

  return (
    <section>
      <h1>Movies</h1>

      {state.status === 'loading' && <LoadingSpinner label="Loading movies..." />}

      {state.status === 'error' && <ErrorMessage message={state.message} onRetry={retry} />}

      {state.status === 'success' && allMovies.length === 0 && (
        <EmptyState title="No movies yet">
          <Link to="/movies/new" className="text-link">Add your first movie</Link>
        </EmptyState>
      )}

      {allMovies.length > 0 && (
        <>
          <MovieFilterBar filters={filters} onChange={setFilters} />

          {/* aria-live makes screen readers announce the new count after filtering */}
          <p aria-live="polite">
            Showing {visibleMovies.length} of {allMovies.length} movies
          </p>

          {visibleMovies.length === 0 ? (
            <EmptyState title="No movies match your filters">
              <Button variant="secondary" onClick={() => setFilters(DEFAULT_FILTERS)}>
                Clear filters
              </Button>
            </EmptyState>
          ) : (
            <ul className="movie-grid">
              {visibleMovies.map((movie) => (
                <li key={movie.id}>
                  <MovieCard movie={movie} />
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  )
}

export default MoviesPage
