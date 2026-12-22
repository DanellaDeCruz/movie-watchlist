import { Link } from 'react-router'
import type { Movie } from '../types/movie'
import WatchedBadge from './WatchedBadge'
import './MovieCard.css'

interface MovieCardProps {
  movie: Movie
}

function MovieCard({ movie }: MovieCardProps) {
  return (
    <article className="movie-card">
      <h2 className="movie-card-title">
        <Link to={`/movies/${movie.id}`}>{movie.title}</Link>
      </h2>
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
