import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router'
import './index.css'
import App from './App.tsx'

// HashRouter keeps the route after a '#' (e.g. /movie-watchlist/#/movies/m01).
// GitHub Pages only serves real files, so a refresh on a normal path like
// /movie-watchlist/movies would return a 404. With a hash, the server always
// serves index.html and React Router handles the rest.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)
