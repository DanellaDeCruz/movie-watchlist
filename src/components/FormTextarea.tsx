import type { ComponentProps } from 'react'
import { fieldErrorProps } from '../utils/fieldErrorProps'
import FieldWrapper from './FieldWrapper'

interface FormTextareaProps extends ComponentProps<'textarea'> {
  id: string
  label: string
  error?: string
}

function FormTextarea({ id, label, error, ...textareaProps }: FormTextareaProps) {
  return (
    <FieldWrapper id={id} label={label} error={error}>
      <textarea {...textareaProps} id={id} {...fieldErrorProps(id, error)} />
    </FieldWrapper>
  )
}

export default FormTextarea
