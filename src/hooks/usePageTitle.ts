import { useEffect } from 'react'

const APP_NAME = 'Movie Watchlist'

/** Sets the browser tab title, so each page can be told apart. */
export function usePageTitle(pageName?: string): void {
  useEffect(() => {
    document.title = pageName ? `${pageName} | ${APP_NAME}` : APP_NAME
  }, [pageName])
}
