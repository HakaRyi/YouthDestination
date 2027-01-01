import type { ReactNode } from 'react'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

interface MainLayoutProps {
  memberAvatars: { name: string; src: string }[]
  children: ReactNode
}

export function MainLayout({ memberAvatars, children }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar memberAvatars={memberAvatars} />
      <main className="mx-auto max-w-7xl space-y-10 px-5 py-8 lg:px-6">{children}</main>
      <Footer />
    </div>
  )
}
