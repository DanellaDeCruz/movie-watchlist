import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { useAuthStore } from '../store/authStore'
import LoginPage from './LoginPage'

beforeEach(() => {
  useAuthStore.setState({ session: null })
  render(
    <MemoryRouter>
      <LoginPage />
    </MemoryRouter>,
  )
})

it('shows field errors and only enables the button when the form is valid', async () => {
  const user = userEvent.setup()
  const email = screen.getByLabelText('Email')
  const password = screen.getByLabelText('Password')
  const button = screen.getByRole('button', { name: 'Log in' })
  expect(button).toBeDisabled()

  await user.type(email, 'not-an-email')
  await user.type(password, 'short')
  await user.tab()
  expect(email).toHaveAccessibleDescription(/enter a valid email/i)
  expect(password).toHaveAccessibleDescription(/at least 8 characters/i)
  expect(button).toBeDisabled()

  await user.clear(email)
  await user.type(email, 'someone@example.com')
  await user.type(password, '-but-longer')
  expect(email).not.toHaveAccessibleDescription()
  expect(button).toBeEnabled()
})

it('shows an error when the details are wrong and lets the user try again', async () => {
  const user = userEvent.setup()
  await user.type(screen.getByLabelText('Email'), 'someone@example.com')
  await user.type(screen.getByLabelText('Password'), 'wrong-password')
  await user.click(screen.getByRole('button', { name: 'Log in' }))

  expect(await screen.findByRole('alert')).toHaveTextContent('Incorrect email or password')
  expect(screen.getByRole('button', { name: 'Log in' })).toBeEnabled()
})
