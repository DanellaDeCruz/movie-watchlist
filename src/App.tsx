import { Route, Routes } from 'react-router'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import AddMoviePage from './pages/AddMoviePage'
import EditMoviePage from './pages/EditMoviePage'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import MovieDetailPage from './pages/MovieDetailPage'
import MoviesPage from './pages/MoviesPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <Routes>
      {/* Every page renders inside the shared Layout (header, nav, footer) */}
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="movies" element={<MoviesPage />} />
        <Route path="movies/:id" element={<MovieDetailPage />} />
        {/* Only logged-in users can reach these */}
        <Route element={<ProtectedRoute />}>
          <Route path="movies/new" element={<AddMoviePage />} />
          <Route path="movies/:id/edit" element={<EditMoviePage />} />
        </Route>
        <Route path="login" element={<LoginPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
