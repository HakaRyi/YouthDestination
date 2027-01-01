import { MainLayout } from '../components/layout/MainLayout'
import { MEMBER_AVATARS } from '../features/home/data/dalatSample'
import { HomePage } from '../features/home/pages/HomePage'

export function AppRouter() {
  return (
    <MainLayout memberAvatars={MEMBER_AVATARS}>
      <HomePage />
    </MainLayout>
  )
}
