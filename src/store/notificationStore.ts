import { create } from 'zustand'

interface NotificationState {
  /** An object rather than a string, so showing the same text twice still counts as a change */
  notification: { text: string } | null
  showNotification: (text: string) => void
  clearNotification: () => void
}

// Shared state because one page sets the message and the Layout shows it, so it
// stays visible while the user is moved to another page.
export const useNotificationStore = create<NotificationState>()((set) => ({
  notification: null,
  showNotification: (text) => set({ notification: { text } }),
  clearNotification: () => set({ notification: null }),
}))
