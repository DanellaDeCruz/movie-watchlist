import type { ReactNode } from 'react'
import './FieldWrapper.css'

interface FieldWrapperProps {
  id: string
  label: string
  error?: string
  children: ReactNode
}

// The label and error message shared by FormField, FormSelect and FormTextarea
function FieldWrapper({ id, label, error, children }: FieldWrapperProps) {
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error && (
        <p id={`${id}-error`} className="form-field-error">
          {error}
        </p>
      )}
    </div>
  )
}

export default FieldWrapper
