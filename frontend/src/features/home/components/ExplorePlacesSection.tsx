import { useState } from 'react'
import { ArrowRight, Check, Plus } from 'lucide-react'
import { ROUTE_FILTERS, SAMPLE_PLACES } from '../data/dalatSample'

interface ExplorePlacesSectionProps {
  onExploreAll?: () => void
}

export function ExplorePlacesSection({ onExploreAll }: ExplorePlacesSectionProps) {
  const [activeRoute, setActiveRoute] = useState<string>('Tất cả')
  const [addedPlaceIds, setAddedPlaceIds] = useState<string[]>([])

  const visiblePlaces =
    activeRoute === 'Tất cả'
      ? SAMPLE_PLACES
      : SAMPLE_PLACES.filter((place) => place.route === activeRoute)

  const togglePlace = (id: string) => {
    setAddedPlaceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  return (
    <section id="kham-pha" className="scroll-mt-24 space-y-5">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary-strong">
            01 / Khám phá địa điểm
          </p>
          <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Gợi ý điểm đến theo cung đường
          </h2>
        </div>
        <a
          href="/places"
          onClick={(e) => {
            if (onExploreAll) {
              e.preventDefault()
              onExploreAll()
            }
          }}
          className="inline-flex items-center gap-1 font-label text-sm font-medium text-primary-strong hover:underline"
        >
          Xem bản đồ &amp; tất cả địa điểm
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Lọc theo cung đường Đà Lạt">
        {ROUTE_FILTERS.map((route) => {
          const selected = activeRoute === route
          return (
            <button
              key={route}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveRoute(route)}
              className={`cursor-pointer whitespace-nowrap rounded-full px-4 py-2 font-label text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-primary ${
                selected
                  ? 'bg-primary-strong text-white'
                  : 'border border-border-soft bg-card text-ink-muted hover:border-primary hover:text-primary-strong'
              }`}
            >
              {route}
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {visiblePlaces.length > 0 ? (
          visiblePlaces.map((place) => {
            const isAdded = addedPlaceIds.includes(place.id)
            return (
              <article
                key={place.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-border-soft bg-card shadow-warm transition-shadow duration-200 hover:shadow-warm-lg"
              >
                <div>
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={place.image}
                      alt={place.alt}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    />
                    <span className="absolute left-3 top-3 rounded-full border border-border-soft bg-card/95 px-3 py-1 font-label text-[11px] font-semibold text-ink">
                      {place.category}
                    </span>
                  </div>
                  <div className="space-y-2 p-5">
                    <p className="font-label text-xs font-semibold text-teal-dark">
                      {place.routeLabel}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-ink">{place.name}</h3>
                    <p className="text-sm leading-relaxed text-ink-muted">{place.description}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-border-soft/70 px-5 pb-4 pt-3">
                  <span className="font-label text-xs font-medium text-ink-muted">
                    {place.hours}
                  </span>
                  <button
                    type="button"
                    onClick={() => togglePlace(place.id)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 font-label text-xs font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-primary ${
                      isAdded
                        ? 'bg-teal-soft text-teal-dark'
                        : 'text-primary-strong hover:bg-primary-soft/60'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Đã thêm
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        Thêm vào lịch trình
                      </>
                    )}
                  </button>
                </div>
              </article>
            )
          })
        ) : (
          <div className="col-span-full rounded-2xl border border-dashed border-border-strong bg-card p-8 text-center">
            <p className="text-sm text-ink-muted">
              Đang hiển thị dữ liệu mẫu cho 3 tuyến đầu. Cung đường{' '}
              <span className="font-semibold text-ink">{activeRoute}</span> sẽ được nối trực tiếp
              với API PostgreSQL + PostGIS ở Bước 1B.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
