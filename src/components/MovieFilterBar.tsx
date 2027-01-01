import type { ChangeEvent } from 'react'
import { GENRES } from '../types/movie'
import { SORT_OPTIONS, WATCHED_OPTIONS } from '../utils/movieFilters'
import type { MovieFilters } from '../utils/movieFilters'
import FormField from './FormField'
import FormSelect from './FormSelect'
import './MovieFilterBar.css'

interface MovieFilterBarProps {
  filters: MovieFilters
  onChange: (filters: MovieFilters) => void
}

// The page owns the filter values. This only shows them and reports changes.
function MovieFilterBar({ filters, onChange }: MovieFilterBarProps) {
  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = event.target
    onChange({ ...filters, [name]: value })
  }

  return (
    <search className="movie-filter-bar">
      <FormField
        id="search"
        name="search"
        type="search"
        label="Search by title"
        value={filters.search}
        onChange={handleChange}
      />
      <FormSelect
        id="genre"
        name="genre"
        label="Genre"
        options={GENRES}
        placeholder="All genres"
        value={filters.genre}
        onChange={handleChange}
      />
      <FormSelect
        id="watched"
        name="watched"
        label="Status"
        options={WATCHED_OPTIONS}
        placeholder="All movies"
        value={filters.watched}
        onChange={handleChange}
      />
      <FormSelect
        id="sort"
        name="sort"
        label="Sort by"
        options={SORT_OPTIONS}
        placeholder="Title A to Z"
        value={filters.sort}
        onChange={handleChange}
      />
    </search>
  )
}

export default MovieFilterBar
