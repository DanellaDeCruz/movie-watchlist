import './LoadingSpinner.css'

interface LoadingSpinnerProps {
  label: string
}

function LoadingSpinner({ label }: LoadingSpinnerProps) {
  return (
    // role="status" makes screen readers announce the label
    <div className="loading" role="status">
      <span className="loading-circle" aria-hidden="true" />
      <span>{label}</span>
    </div>
  )
}

export default LoadingSpinner
