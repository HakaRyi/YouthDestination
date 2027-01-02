import type { ReactNode } from 'react'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

interface MainLayoutProps {
  memberAvatars: { name: string; src: string }[]
  currentPath: string
  onNavigate: (path: string) => void
  children: ReactNode
}

export function MainLayout({ memberAvatars, currentPath, onNavigate, children }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar memberAvatars={memberAvatars} currentPath={currentPath} onNavigate={onNavigate} />
      <main className="mx-auto max-w-7xl space-y-10 px-5 py-8 lg:px-6">{children}</main>
      <Footer />
    </div>
  )
}
