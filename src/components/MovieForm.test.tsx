import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import MovieForm from './MovieForm'

async function fillRequiredFields(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText('Title'), 'Arrival')
  await user.selectOptions(screen.getByLabelText('Genre'), 'Sci-Fi')
  await user.type(screen.getByLabelText('Year'), '2016')
  await user.type(screen.getByLabelText('Runtime (minutes)'), '116')
}

it('submits the converted values once the form is valid', async () => {
  const user = userEvent.setup()
  const onSubmit = vi.fn().mockResolvedValue(undefined)
  render(<MovieForm submitLabel="Add movie" onSubmit={onSubmit} />)
  const button = screen.getByRole('button', { name: 'Add movie' })
  expect(button).toBeDisabled()

  await fillRequiredFields(user)
  expect(button).toBeEnabled()

  // The rating only appears for a watched movie
  expect(screen.queryByLabelText(/rating/i)).not.toBeInTheDocument()
  await user.click(screen.getByLabelText('I have watched this movie'))
  await user.type(screen.getByLabelText(/rating/i), '9')
  await user.click(button)

  expect(onSubmit).toHaveBeenCalledExactlyOnceWith({
    title: 'Arrival',
    genre: 'Sci-Fi',
    year: 2016,
    runtime: 116,
    rating: 9,
    watched: true,
    description: '',
  })
})

it('shows a field error after leaving a field empty', async () => {
  const user = userEvent.setup()
  render(<MovieForm submitLabel="Add movie" onSubmit={vi.fn()} />)

  await user.click(screen.getByLabelText('Title'))
  expect(screen.queryByText('Enter a title')).not.toBeInTheDocument()
  await user.tab()
  expect(screen.getByLabelText('Title')).toHaveAccessibleDescription('Enter a title')
})

it('keeps what the user typed when saving fails', async () => {
  const user = userEvent.setup()
  const onSubmit = vi.fn().mockRejectedValue(new Error('Could not save'))
  render(<MovieForm submitLabel="Add movie" onSubmit={onSubmit} />)

  await fillRequiredFields(user)
  await user.click(screen.getByRole('button', { name: 'Add movie' }))

  expect(await screen.findByRole('alert')).toHaveTextContent('Could not save')
  expect(screen.getByLabelText('Title')).toHaveValue('Arrival')
  expect(screen.getByRole('button', { name: 'Add movie' })).toBeEnabled()
})
