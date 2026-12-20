import { Link } from 'react-router'

function HomePage() {
  return (
    <section>
      <h1>Movie Watchlist</h1>
      <p>Keep track of the movies you want to watch and rate the ones you have seen.</p>
      <Link to="/movies">Browse movies</Link>
    </section>
  )
}

export default HomePage
