import { useParams } from 'react-router'

function EditMoviePage() {
  const { id } = useParams<{ id: string }>()

  return (
    <section>
      <h1>Edit movie</h1>
      {/* TODO (Day 7): MovieForm pre-filled with the movie's current values */}
      <p>The edit form for movie {id} will appear here.</p>
    </section>
  )
}

export default EditMoviePage
