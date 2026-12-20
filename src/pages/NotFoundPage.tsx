import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <section>
      <h1>Page not found</h1>
      <p>Sorry, the page you are looking for does not exist.</p>
      <Link to="/">Go back to the home page</Link>
    </section>
  )
}

export default NotFoundPage
