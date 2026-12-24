import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuthStore } from '../store/authStore'

// Wraps routes that need a login. Logged-out users are sent to the login page,
// along with the page they wanted so they can be returned to it afterwards.
// This only hides pages in the browser. A real server would also check the token
// on every request.
function ProtectedRoute() {
  const session = useAuthStore((state) => state.session)
  const location = useLocation()

  if (!session) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }
  return <Outlet />
}

export default ProtectedRoute
