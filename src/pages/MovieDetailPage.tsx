import { Link, useParams } from 'react-router'

function MovieDetailPage() {
  // Reads the ':id' part of the URL, e.g. 'm01' from /movies/m01
  const { id } = useParams<{ id: string }>()

  return (
    <section>
      <h1>Movie details</h1>
      {/* TODO (Day 4): load the movie with getMovieById(id) */}
      <p>Details for movie {id} will appear here.</p>
      <Link to={`/movies/${id}/edit`}>Edit</Link>
    </section>
  )
}

export default MovieDetailPage
