import { useEffect } from 'react'
import { useLocation } from 'react-router'

/** Starts each new page at the top instead of keeping the last page's scroll position. */
export function useScrollToTop(): void {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
}
