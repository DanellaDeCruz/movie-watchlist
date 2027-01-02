import ButtonLink from '../components/ButtonLink'
import { usePageTitle } from '../hooks/usePageTitle'

function NotFoundPage() {
  usePageTitle('Page not found')

  return (
    <section>
      <h1>Page not found</h1>
      <p>Sorry, the page you are looking for does not exist.</p>
      <ButtonLink to="/">Go back to the home page</ButtonLink>
    </section>
  )
}

export default NotFoundPage
