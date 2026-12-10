import React, { createContext, useContext, useEffect, useState } from 'react'

interface RouterContextType {
  path: string
  navigate: (to: string) => void
}

const RouterContext = createContext<RouterContextType>({
  path: '/',
  navigate: () => {},
})

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const getInitialPath = () => {
    if (typeof window === 'undefined') return '/'
    const p = window.location.pathname
    return p === '' ? '/' : p
  }

  const [path, setPath] = useState<string>(getInitialPath)

  useEffect(() => {
    const onPopState = () => {
      setPath(window.location.pathname || '/')
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = (to: string) => {
    if (to === path) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    window.history.pushState({}, '', to)
    setPath(to)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
    </RouterContext.Provider>
  )
}

export function useRouter() {
  return useContext(RouterContext)
}

