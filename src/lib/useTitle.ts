import { useEffect } from 'react'
export function useTitle(t: string) {
  useEffect(() => { document.title = `VerifyStartup · ${t}` }, [t])
}
