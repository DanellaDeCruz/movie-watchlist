import { useState } from 'react'
import type { ChangeEvent, FocusEvent, SubmitEvent } from 'react'
import { Navigate, useLocation } from 'react-router'
import Button from '../components/Button'
import ErrorMessage from '../components/ErrorMessage'
import FormField from '../components/FormField'
import { usePageTitle } from '../hooks/usePageTitle'
import { DEMO_EMAIL, DEMO_PASSWORD } from '../services/authService'
import { useAuthStore } from '../store/authStore'
import { validateLogin } from '../utils/loginValidation'
import './LoginPage.css'

function LoginPage() {
  usePageTitle('Log in')
  const session = useAuthStore((state) => state.session)
  const login = useAuthStore((state) => state.login)

  // ProtectedRoute passes on the page the user was trying to open
  const location = useLocation()
  const returnTo = (location.state as { from?: string } | null)?.from ?? '/movies'

  // Only this page needs the form values, so they stay in local state
  const [values, setValues] = useState({ email: '', password: '' })
  const [touched, setTouched] = useState({ email: false, password: false })
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  // Worked out from the values on every render, so it can't get out of date
  const errors = validateLogin(values)
  const isValid = Object.keys(errors).length === 0

  // Runs after a successful login, and if a logged-in user opens this page
  if (session) return <Navigate to={returnTo} replace />

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
  }

  // An error only shows once the user has left the field
  function handleBlur(event: FocusEvent<HTMLInputElement>) {
    const { name } = event.target
    setTouched((current) => ({ ...current, [name]: true }))
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!isValid || submitting) return

    setSubmitting(true)
    setSubmitError(null)
    try {
      await login(values)
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Could not log in')
      setSubmitting(false)
    }
  }

  return (
    <section className="login-page">
      <h1>Log in</h1>
      <p>Log in to add, edit or delete movies.</p>
      <p className="login-demo">
        Demo account: <strong>{DEMO_EMAIL}</strong> with password <strong>{DEMO_PASSWORD}</strong>.
        Don't enter a real password.
      </p>

      {submitError && <ErrorMessage message={submitError} />}

      {/* noValidate turns off the browser's own pop-ups so only our messages show */}
      <form className="login-form" onSubmit={handleSubmit} noValidate>
        <FormField
          id="email"
          name="email"
          label="Email"
          type="email"
          autoComplete="username"
          required
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          error={touched.email ? errors.email : undefined}
        />
        <FormField
          id="password"
          name="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          required
          value={values.password}
          onChange={handleChange}
          onBlur={handleBlur}
          error={touched.password ? errors.password : undefined}
        />
        <Button type="submit" disabled={!isValid || submitting}>
          {submitting ? 'Logging in...' : 'Log in'}
        </Button>
      </form>
    </section>
  )
}

export default LoginPage
