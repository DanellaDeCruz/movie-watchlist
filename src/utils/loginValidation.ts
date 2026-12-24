import type { Credentials } from '../types/auth'

/** One optional message per field. An empty object means the form is valid. */
export type LoginErrors = Partial<Record<keyof Credentials, string>>

// Something before the @, something after it, and a dot in the domain
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MIN_PASSWORD_LENGTH = 8

export function validateLogin({ email, password }: Credentials): LoginErrors {
  const errors: LoginErrors = {}

  if (!email.trim()) {
    errors.email = 'Enter your email'
  } else if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'Enter a valid email, like name@example.com'
  }

  if (!password) {
    errors.password = 'Enter your password'
  } else if (password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters`
  }

  return errors
}
