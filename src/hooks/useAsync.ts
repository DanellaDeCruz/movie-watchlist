import { useCallback, useEffect, useState } from 'react'

export type AsyncState<T> =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; data: T }

/**
 * Runs an async function and tracks its loading, error and success states.
 * `load` must keep the same identity between renders (a function defined outside
 * the component, or one wrapped in useCallback), otherwise it would run repeatedly.
 */
export function useAsync<T>(load: () => Promise<T>) {
  const [state, setState] = useState<AsyncState<T>>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    // Set on cleanup, so a slow response is ignored if the user has already left the page
    let ignore = false

    async function run() {
      setState({ status: 'loading' })
      try {
        const data = await load()
        if (!ignore) setState({ status: 'success', data })
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Something went wrong'
        if (!ignore) setState({ status: 'error', message })
      }
    }

    void run()
    return () => {
      ignore = true
    }
  }, [load, attempt])

  // Changing `attempt` makes the effect run again
  const retry = useCallback(() => setAttempt((n) => n + 1), [])

  return { state, retry }
}
