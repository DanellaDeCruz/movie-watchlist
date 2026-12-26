import { useNavigate } from 'react-router'
import MovieForm from '../components/MovieForm'
import { createMovie } from '../services/movieService'
import type { MovieInput } from '../types/movie'

function AddMoviePage() {
  const navigate = useNavigate()

  // MovieForm shows the error if createMovie fails
  async function handleSubmit(input: MovieInput) {
    const movie = await createMovie(input)
    navigate(`/movies/${movie.id}`)
  }

  return (
    <section>
      <h1>Add a movie</h1>
      <MovieForm submitLabel="Add movie" onSubmit={handleSubmit} />
    </section>
  )
}

export default AddMoviePage
