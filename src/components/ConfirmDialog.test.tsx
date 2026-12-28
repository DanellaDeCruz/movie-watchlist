import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ConfirmDialog from './ConfirmDialog'

it('stays open and shows the error when the action fails', async () => {
  const user = userEvent.setup()
  const onCancel = vi.fn()
  render(
    <ConfirmDialog
      title="Delete this movie?"
      confirmLabel="Delete"
      pendingLabel="Deleting..."
      onConfirm={vi.fn().mockRejectedValue(new Error('Could not delete'))}
      onCancel={onCancel}
    >
      <p>This removes the movie.</p>
    </ConfirmDialog>,
  )

  await user.click(screen.getByRole('button', { name: 'Delete' }))

  expect(await screen.findByRole('alert')).toHaveTextContent('Could not delete')
  expect(screen.getByRole('dialog', { name: 'Delete this movie?' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Delete' })).toBeEnabled()
  expect(onCancel).not.toHaveBeenCalled()
})
