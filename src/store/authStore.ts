import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import * as authService from '../services/authService'
import type { Credentials, Session } from '../types/auth'

interface AuthState {
  /** null means logged out */
  session: Session | null
  login: (credentials: Credentials) => Promise<void>
  logout: () => void
}

// 'persist' copies the session into sessionStorage, so a refresh keeps the user
// logged in and closing the tab logs them out.
// Risk: any script running on the page can read sessionStorage, so an XSS attack
// could steal the token. A real app would use an HttpOnly cookie set by a server.
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      session: null,
      // If the service throws, the session is unchanged and the login form shows the error
      login: async (credentials) => {
        const session = await authService.login(credentials)
        set({ session })
      },
      logout: () => set({ session: null }),
    }),
    {
      name: 'movie-watchlist-auth',
      storage: createJSONStorage(() => sessionStorage),
      // Only the session is saved, not the action functions
      partialize: (state) => ({ session: state.session }),
    },
  ),
)
