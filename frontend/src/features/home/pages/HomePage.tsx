import { BudgetPreviewSection } from '../components/BudgetPreviewSection'
import { ExplorePlacesSection } from '../components/ExplorePlacesSection'
import { HeroSection } from '../components/HeroSection'
import { ItineraryPreviewSection } from '../components/ItineraryPreviewSection'
import { JournalPreviewSection } from '../components/JournalPreviewSection'
import { MemoriesPreviewSection } from '../components/MemoriesPreviewSection'

interface HomePageProps {
  onNavigate?: (path: string) => void
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <>
      <HeroSection />
      <ExplorePlacesSection onExploreAll={() => onNavigate?.('/places')} />

      <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <ItineraryPreviewSection />
        <BudgetPreviewSection />
      </section>

      <section className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        <JournalPreviewSection />
        <MemoriesPreviewSection />
      </section>
    </>
  )
}
