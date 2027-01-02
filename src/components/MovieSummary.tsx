import type { Movie } from '../types/movie'
import './MovieSummary.css'

interface MovieSummaryProps {
  movies: Movie[]
}

/** Shows how many movies are on the list, still to watch, and watched. */
function MovieSummary({ movies }: MovieSummaryProps) {
  const watchedCount = movies.filter((movie) => movie.watched).length

  const stats = [
    { label: 'Movies', value: movies.length },
    { label: 'To watch', value: movies.length - watchedCount },
    { label: 'Watched', value: watchedCount },
  ]

  return (
    <dl className="movie-summary">
      {stats.map((stat) => (
        <div key={stat.label} className="movie-summary-item">
          <dt>{stat.label}</dt>
          <dd>{stat.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export default MovieSummary
