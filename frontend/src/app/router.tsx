import { useCallback, useEffect, useState } from 'react'
import { MainLayout } from '../components/layout/MainLayout'
import { MEMBER_AVATARS } from '../features/home/data/dalatSample'
import { HomePage } from '../features/home/pages/HomePage'
import { ExplorePlacesPage } from '../features/places/pages/ExplorePlacesPage'

export function AppRouter() {
  const [pathname, setPathname] = useState(() => window.location.pathname)

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = useCallback((target: string) => {
    const [rawPath, hash] = target.split('#')
    const nextPath = rawPath || '/'
    if (window.location.pathname !== nextPath) {
      window.history.pushState(null, '', target)
      setPathname(nextPath)
    }
    if (hash) {
      requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' })
      })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  return (
    <MainLayout memberAvatars={MEMBER_AVATARS} currentPath={pathname} onNavigate={navigate}>
      {pathname === '/places' ? <ExplorePlacesPage /> : <HomePage onNavigate={navigate} />}
    </MainLayout>
  )
}
