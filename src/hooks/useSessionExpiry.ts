import { useEffect } from 'react'
import { useAuthStore } from '../store/authStore'

/** Logs the user out when their token expires. */
export function useSessionExpiry(): void {
  const session = useAuthStore((state) => state.session)
  const logout = useAuthStore((state) => state.logout)

  useEffect(() => {
    if (!session) return
    // Already expired (e.g. an old session restored after a refresh) means a wait of 0
    const timeLeft = Math.max(0, session.expiresAt - Date.now())
    const timer = setTimeout(logout, timeLeft)
    return () => clearTimeout(timer)
  }, [session, logout])
}
