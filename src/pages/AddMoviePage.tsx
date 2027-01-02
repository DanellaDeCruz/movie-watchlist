import { useNavigate } from 'react-router'
import MovieForm from '../components/MovieForm'
import { usePageTitle } from '../hooks/usePageTitle'
import { createMovie } from '../services/movieService'
import { useNotificationStore } from '../store/notificationStore'
import type { MovieInput } from '../types/movie'

function AddMoviePage() {
  usePageTitle('Add a movie')
  const navigate = useNavigate()
  const showNotification = useNotificationStore((state) => state.showNotification)

  // MovieForm shows the error if createMovie fails
  async function handleSubmit(input: MovieInput) {
    const movie = await createMovie(input)
    showNotification(`${movie.title} was added to your watchlist.`)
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
