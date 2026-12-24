import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import App from './App'
import { DEMO_EMAIL, DEMO_PASSWORD } from './services/authService'
import { useAuthStore } from './store/authStore'

function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

beforeEach(() => {
  useAuthStore.setState({ session: null })
})

it('asks for a login, returns to the protected page, then logs out', async () => {
  const user = userEvent.setup()
  renderAt('/movies/new')

  // Logged out, so the add page is replaced by the login page
  expect(screen.getByRole('heading', { level: 1, name: 'Log in' })).toBeInTheDocument()
  expect(screen.queryByRole('heading', { name: 'Add a movie' })).not.toBeInTheDocument()

  await user.type(screen.getByLabelText('Email'), DEMO_EMAIL)
  await user.type(screen.getByLabelText('Password'), DEMO_PASSWORD)
  await user.click(screen.getByRole('button', { name: 'Log in' }))
  expect(await screen.findByRole('heading', { level: 1, name: 'Add a movie' })).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'Log out' }))
  expect(await screen.findByRole('heading', { level: 1, name: 'Log in' })).toBeInTheDocument()
  expect(useAuthStore.getState().session).toBeNull()
})

it('protects the edit page as well', () => {
  renderAt('/movies/m01/edit')
  expect(screen.getByRole('heading', { level: 1, name: 'Log in' })).toBeInTheDocument()
})

it('logs the user out when the session expires', async () => {
  useAuthStore.setState({
    session: { token: 'test-token', email: DEMO_EMAIL, expiresAt: Date.now() + 200 },
  })
  renderAt('/movies/new')
  expect(screen.getByRole('heading', { level: 1, name: 'Add a movie' })).toBeInTheDocument()

  expect(await screen.findByRole('heading', { level: 1, name: 'Log in' })).toBeInTheDocument()
  expect(useAuthStore.getState().session).toBeNull()
})
