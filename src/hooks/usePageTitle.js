import { useEffect } from 'react'


export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | BUNNY.` : 'BUNNY.'
  }, [title])
}
