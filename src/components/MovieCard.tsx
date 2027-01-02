import { Link } from 'react-router'
import type { Movie } from '../types/movie'
import WatchedBadge from './WatchedBadge'
import './MovieCard.css'

interface MovieCardProps {
  movie: Movie
  /** h2 under a page title, h3 inside a section that already has an h2 */
  headingLevel?: 'h2' | 'h3'
}

function MovieCard({ movie, headingLevel: Heading = 'h2' }: MovieCardProps) {
  return (
    <article className="movie-card">
      <Heading className="movie-card-title">
        <Link to={`/movies/${movie.id}`}>{movie.title}</Link>
      </Heading>
      <p className="movie-card-meta">
        {movie.year} · {movie.genre}
      </p>
      <div className="movie-card-footer">
        <WatchedBadge watched={movie.watched} />
        <span>{movie.rating === null ? 'Not rated' : `${movie.rating}/10`}</span>
      </div>
    </article>
  )
}

export default MovieCard
