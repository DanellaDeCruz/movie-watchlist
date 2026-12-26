/** Links an input to its error message, so screen readers read the two together. */
export function fieldErrorProps(id: string, error?: string) {
  if (!error) return {}
  return { 'aria-invalid': true, 'aria-describedby': `${id}-error` }
}
