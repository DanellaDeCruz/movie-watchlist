import { DEMO_EMAIL, DEMO_PASSWORD } from '../services/authService'
import { useAuthStore } from './authStore'

const STORAGE_KEY = 'movie-watchlist-auth'

beforeEach(() => {
  useAuthStore.setState({ session: null })
})

it('saves a session on login and clears it on logout', async () => {
  await useAuthStore.getState().login({ email: DEMO_EMAIL, password: DEMO_PASSWORD })

  const token = useAuthStore.getState().session?.token
  expect(token).toBeTruthy()
  expect(sessionStorage.getItem(STORAGE_KEY)).toContain(token)
  // The password must never be stored
  expect(sessionStorage.getItem(STORAGE_KEY)).not.toContain(DEMO_PASSWORD)

  useAuthStore.getState().logout()
  expect(useAuthStore.getState().session).toBeNull()
  expect(sessionStorage.getItem(STORAGE_KEY)).not.toContain(token)
})

it('rejects a wrong password and stays logged out', async () => {
  const attempt = useAuthStore.getState().login({ email: DEMO_EMAIL, password: 'wrong-password' })

  await expect(attempt).rejects.toThrow('Incorrect email or password')
  expect(useAuthStore.getState().session).toBeNull()
})
