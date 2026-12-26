import type { ComponentProps } from 'react'
import { fieldErrorProps } from '../utils/fieldErrorProps'
import FieldWrapper from './FieldWrapper'

interface FormFieldProps extends ComponentProps<'input'> {
  id: string
  label: string
  error?: string
}

function FormField({ id, label, error, ...inputProps }: FormFieldProps) {
  return (
    <FieldWrapper id={id} label={label} error={error}>
      <input {...inputProps} id={id} {...fieldErrorProps(id, error)} />
    </FieldWrapper>
  )
}

export default FormField
