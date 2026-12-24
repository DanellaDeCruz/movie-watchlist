import type { ComponentProps } from 'react'
import './FormField.css'

interface FormFieldProps extends ComponentProps<'input'> {
  id: string
  label: string
  error?: string
}

function FormField({ id, label, error, ...inputProps }: FormFieldProps) {
  const errorId = `${id}-error`

  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      {/* aria-describedby makes screen readers read the error along with the field */}
      <input
        {...inputProps}
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
      />
      {error && (
        <p id={errorId} className="form-field-error">
          {error}
        </p>
      )}
    </div>
  )
}

export default FormField
