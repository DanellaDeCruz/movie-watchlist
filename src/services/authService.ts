import type { Credentials, Session } from '../types/auth'

// Demo account only. Everything in this file is sent to the browser, so anyone
// can read it. A real app would check the password on a server.
export const DEMO_EMAIL = 'demo@example.com'
export const DEMO_PASSWORD = 'watchlist-demo'

const DELAY_MS = 400
const SESSION_LENGTH_MS = 60 * 60 * 1000 // 1 hour

export async function login({ email, password }: Credentials): Promise<Session> {
  await new Promise((resolve) => setTimeout(resolve, DELAY_MS))

  if (email.trim().toLowerCase() !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
    // Doesn't say which one was wrong, so it can't be used to find valid emails
    throw new Error('Incorrect email or password')
  }

  return {
    // A random string standing in for the signed token a real server would send
    token: crypto.randomUUID(),
    email: DEMO_EMAIL,
    expiresAt: Date.now() + SESSION_LENGTH_MS,
  }
}
