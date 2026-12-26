import { useEffect } from 'react'
import { useNotificationStore } from '../store/notificationStore'
import Button from './Button'
import './Notification.css'

const VISIBLE_MS = 6000

function Notification() {
  const notification = useNotificationStore((state) => state.notification)
  const clearNotification = useNotificationStore((state) => state.clearNotification)

  // Hides the message after a while. A new message starts the time again.
  useEffect(() => {
    if (!notification) return
    const timer = setTimeout(clearNotification, VISIBLE_MS)
    return () => clearTimeout(timer)
  }, [notification, clearNotification])

  return (
    // Always on the page, because screen readers only announce text that is
    // added to a role="status" element that already exists
    <div role="status">
      {notification && (
        <div className="notification">
          <p>{notification.text}</p>
          <Button variant="secondary" onClick={clearNotification}>
            Dismiss
          </Button>
        </div>
      )}
    </div>
  )
}

export default Notification
