import ButtonLink from '../components/ButtonLink'
import ErrorMessage from '../components/ErrorMessage'
import LoadingSpinner from '../components/LoadingSpinner'
import MovieCard from '../components/MovieCard'
import MovieSummary from '../components/MovieSummary'
import { usePageTitle } from '../hooks/usePageTitle'
import { useMovies } from '../hooks/useMovies'
import './HomePage.css'

const UP_NEXT_LIMIT = 3

function HomePage() {
  usePageTitle()
  const { state, retry } = useMovies()

  const movies = state.status === 'success' ? state.data : []
  const upNext = movies.filter((movie) => !movie.watched).slice(0, UP_NEXT_LIMIT)

  return (
    <>
      <section>
        <h1>Movie Watchlist</h1>
        <p>Keep track of the movies you want to watch and rate the ones you have seen.</p>
        <div className="home-actions">
          <ButtonLink to="/movies">Browse movies</ButtonLink>
          <ButtonLink to="/movies/new" variant="secondary">
            Add a movie
          </ButtonLink>
        </div>
      </section>

      {state.status === 'loading' && <LoadingSpinner label="Loading your watchlist..." />}

      {state.status === 'error' && <ErrorMessage message={state.message} onRetry={retry} />}

      {state.status === 'success' && (
        <>
          <MovieSummary movies={movies} />

          <section>
            <h2>Up next</h2>
            {upNext.length === 0 ? (
              <p>Nothing left to watch. Add a movie to get started.</p>
            ) : (
              <ul className="movie-grid">
                {upNext.map((movie) => (
                  <li key={movie.id}>
                    <MovieCard movie={movie} headingLevel="h3" />
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </>
  )
}

export default HomePage
