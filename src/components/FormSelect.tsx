import type { ComponentProps } from 'react'
import { fieldErrorProps } from '../utils/fieldErrorProps'
import FieldWrapper from './FieldWrapper'

interface FormSelectProps extends ComponentProps<'select'> {
  id: string
  label: string
  options: readonly string[]
  /** Shown first, with an empty value, until the user picks something */
  placeholder: string
  error?: string
}

function FormSelect({ id, label, options, placeholder, error, ...selectProps }: FormSelectProps) {
  return (
    <FieldWrapper id={id} label={label} error={error}>
      <select {...selectProps} id={id} {...fieldErrorProps(id, error)}>
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </FieldWrapper>
  )
}

export default FormSelect
