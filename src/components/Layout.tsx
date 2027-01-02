import { Link, NavLink, Outlet, useNavigate } from 'react-router'
import { useScrollToTop } from '../hooks/useScrollToTop'
import { useSessionExpiry } from '../hooks/useSessionExpiry'
import { useAuthStore } from '../store/authStore'
import Button from './Button'
import Notification from './Notification'
import './Layout.css'

import type { MouseEvent } from 'react'

// With HashRouter, changing the URL hash to '#main-content' would be treated
// as a route (and show the 404 page), so the skip link moves focus itself.
function skipToMain(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault()
  document.getElementById('main-content')?.focus()
}

function Layout() {
  const session = useAuthStore((state) => state.session)
  const logout = useAuthStore((state) => state.logout)
  const navigate = useNavigate()
  useSessionExpiry()
  useScrollToTop()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <div className="layout">
      {/* Lets keyboard users jump past the navigation straight to the page content */}
      <a href="#main-content" className="skip-link" onClick={skipToMain}>
        Skip to main content
      </a>

      <header className="site-header">
        <Link to="/" className="site-title">
          Movie Watchlist
        </Link>
        <nav aria-label="Main">
          <ul className="nav-list">
            <li>
              <NavLink to="/" end>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/movies" end>
                Movies
              </NavLink>
            </li>
            <li>
              <NavLink to="/movies/new">Add movie</NavLink>
            </li>
            <li>
              {session ? (
                <Button variant="secondary" onClick={handleLogout}>
                  Log out
                </Button>
              ) : (
                <NavLink to="/login">Log in</NavLink>
              )}
            </li>
          </ul>
        </nav>
      </header>

      <Notification />

      <main id="main-content" className="site-main" tabIndex={-1}>
        <Outlet />
      </main>

      <footer className="site-footer">
        <p>Demo app: changes are kept in memory and reset when you refresh the page.</p>
      </footer>
    </div>
  )
}

export default Layout
