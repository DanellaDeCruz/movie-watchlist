import { useId, useLayoutEffect, useRef, useState } from 'react'
import type { ReactNode, SyntheticEvent } from 'react'
import Button from './Button'
import ErrorMessage from './ErrorMessage'
import './ConfirmDialog.css'

interface ConfirmDialogProps {
  title: string
  children: ReactNode
  confirmLabel: string
  /** Shown on the confirm button while onConfirm is running */
  pendingLabel: string
  /** If this fails, the dialog stays open and shows the error */
  onConfirm: () => Promise<void>
  onCancel: () => void
}

// Render this only while it should be open
function ConfirmDialog({
  title,
  children,
  confirmLabel,
  pendingLabel,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // showModal() keeps keyboard focus inside the dialog and blocks the page behind it.
  // close() returns focus to the button that opened it. A layout effect is used
  // because its cleanup runs before the dialog is removed from the page.
  useLayoutEffect(() => {
    const dialog = dialogRef.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  // The browser fires 'cancel' when the user presses Escape
  function handleEscape(event: SyntheticEvent<HTMLDialogElement>) {
    event.preventDefault()
    if (!pending) onCancel()
  }

  async function handleConfirm() {
    setPending(true)
    setError(null)
    try {
      await onConfirm()
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Something went wrong')
    } finally {
      setPending(false)
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="confirm-dialog"
      aria-labelledby={titleId}
      onCancel={handleEscape}
    >
      <h2 id={titleId}>{title}</h2>
      {children}
      {error && <ErrorMessage message={error} />}
      <div className="confirm-dialog-actions">
        {/* Cancel comes first so it gets the focus, which makes it harder to confirm by accident */}
        <Button variant="secondary" onClick={onCancel} disabled={pending}>
          Cancel
        </Button>
        <Button variant="danger" onClick={handleConfirm} disabled={pending}>
          {pending ? pendingLabel : confirmLabel}
        </Button>
      </div>
    </dialog>
  )
}

export default ConfirmDialog
