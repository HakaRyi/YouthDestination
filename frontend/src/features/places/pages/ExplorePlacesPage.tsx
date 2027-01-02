import { type FormEvent, useState } from 'react'
import { MapPin, Navigation, Plus, Search, Sparkles, Star } from 'lucide-react'
import { CreatePlaceModal } from '../components/CreatePlaceModal'
import { DalatMap } from '../components/DalatMap'
import {
  useCreatePlaceReview,
  usePlaceReviews,
  usePlaceRoutes,
  usePlaces,
} from '../hooks/usePlaces'
import {
  type DalatRouteArea,
  formatPriceRange,
  type PlaceCategory,
  type PlaceSummaryResponse,
} from '../types'

const CATEGORY_TABS: { code: PlaceCategory | ''; label: string }[] = [
  { code: '', label: 'Tất cả' },
  { code: 'CAFE', label: 'Cà phê' },
  { code: 'FOOD', label: 'Ẩm thực' },
  { code: 'CLOUD_HUNTING', label: 'Săn mây' },
  { code: 'SIGHTSEEING', label: 'Tham quan' },
  { code: 'NIGHT_MARKET', label: 'Chợ đêm' },
]

const HO_XUAN_HUONG = { lat: 11.9422, lng: 108.4375, radiusMeters: 2500 }

export function ExplorePlacesPage() {
  const [searchInput, setSearchInput] = useState('')
  const [routeArea, setRouteArea] = useState<DalatRouteArea | ''>('')
  const [category, setCategory] = useState<PlaceCategory | ''>('')
  const [radiusActive, setRadiusActive] = useState(false)
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  const [authorName, setAuthorName] = useState('')
  const [rating, setRating] = useState(5)
  const [visitedMonth, setVisitedMonth] = useState('')
  const [reviewContent, setReviewContent] = useState('')

  const { data: routes = [] } = usePlaceRoutes()
  const {
    data: placePage,
    isLoading,
    isError,
    error,
  } = usePlaces({
    routeArea,
    category,
    q: searchInput,
    ...(radiusActive ? HO_XUAN_HUONG : {}),
    size: 30,
  })

  const places = placePage?.content ?? []
  const activePlace: PlaceSummaryResponse | null =
    places.find((p) => p.slug === selectedSlug) ?? places[0] ?? null

  const { data: reviews = [], isLoading: reviewsLoading } = usePlaceReviews(
    activePlace?.slug ?? null,
  )
  const reviewMutation = useCreatePlaceReview(activePlace?.slug ?? null)

  const handleSubmitReview = (event: FormEvent) => {
    event.preventDefault()
    if (!activePlace) return
    reviewMutation.mutate(
      {
        authorName,
        rating,
        content: reviewContent,
        visitedMonth: visitedMonth ? Number(visitedMonth) : undefined,
      },
      {
        onSuccess: () => {
          setAuthorName('')
          setVisitedMonth('')
          setReviewContent('')
          setRating(5)
        },
      },
    )
  }

  return (
    <div className="space-y-6">
      {/* Header & Filter Card (theo bố cục Stitch) */}
      <section className="space-y-5 rounded-2xl border border-border-soft bg-card p-6 shadow-warm md:p-7">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="space-y-2">
            <p className="inline-flex items-center gap-1.5 font-label text-xs font-semibold uppercase tracking-wider text-teal-dark">
              <MapPin className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
              Bản đồ &amp; Cẩm nang Đà Lạt
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              Khám phá địa điểm Đà Lạt
            </h1>
            <p className="max-w-2xl text-sm text-ink-muted sm:text-base">
              Tổng hợp quán cà phê săn mây, ẩm thực địa phương và tọa độ check-in được nhóm bạn trẻ
              yêu thích nhất theo từng cung đường.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg bg-primary-strong px-5 py-2.5 font-label text-sm font-medium text-white shadow-sm transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Đề xuất địa điểm mới
          </button>
        </div>

        {/* Search + Category Pills */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Tìm theo tên quán, món ăn, địa điểm..."
              className="w-full rounded-xl border border-border-soft bg-card py-2.5 pl-10 pr-4 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 font-label text-xs font-medium text-ink-muted">Danh mục:</span>
            {CATEGORY_TABS.map((tab) => {
              const selected = category === tab.code
              return (
                <button
                  key={tab.code || 'all'}
                  type="button"
                  onClick={() => setCategory(tab.code)}
                  className={`cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 font-label text-xs font-medium transition-colors ${
                    selected
                      ? 'bg-primary-strong text-white'
                      : 'border border-border-soft bg-card text-ink-muted hover:border-primary hover:text-primary-strong'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* 5 Dalat Route Pills */}
        <div className="flex flex-wrap items-center gap-2 border-t border-border-soft/70 pt-4">
          <span className="mr-1 font-label text-xs font-medium text-ink-muted">Cung đường:</span>
          <button
            type="button"
            onClick={() => setRouteArea('')}
            className={`cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 font-label text-xs font-medium transition-colors ${
              routeArea === ''
                ? 'bg-primary-soft font-semibold text-primary-dark'
                : 'border border-border-soft bg-card text-ink-muted hover:border-primary hover:text-primary-strong'
            }`}
          >
            Tất cả
          </button>
          {routes.map((route) => {
            const selected = routeArea === route.code
            return (
              <button
                key={route.code}
                type="button"
                onClick={() => setRouteArea(route.code)}
                className={`cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 font-label text-xs font-medium transition-colors ${
                  selected
                    ? 'bg-primary-soft font-semibold text-primary-dark'
                    : 'border border-border-soft bg-card text-ink-muted hover:border-primary hover:text-primary-strong'
                }`}
              >
                {route.label}
              </button>
            )
          })}
        </div>
      </section>

      {/* Main Split Workspace (bố cục Stitch: Danh sách trái | Bản đồ + Chi tiết & Review phải) */}
      <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left: Place Cards List */}
        <div className="space-y-3 lg:col-span-5">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-sm font-semibold text-ink">
              Địa điểm gợi ý <span className="text-ink-muted">({places.length})</span>
            </h2>
            <span className="font-label text-xs text-teal-dark">Nhấn vào thẻ để xem chi tiết</span>
          </div>

          {isLoading && (
            <div className="rounded-2xl border border-border-soft bg-card p-6 text-center text-sm text-ink-muted">
              Đang tải địa điểm Đà Lạt từ PostGIS...
            </div>
          )}

          {isError && (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-700">
              Không tải được danh sách địa điểm ({error.message}). Hãy chắc chắn backend đang chạy
              tại cổng 8080.
            </div>
          )}

          {!isLoading && !isError && places.length === 0 && (
            <div className="rounded-2xl border border-dashed border-border-strong bg-card p-8 text-center text-sm text-ink-muted">
              Không có địa điểm nào khớp bộ lọc hiện tại. Bé thử đổi cung đường hoặc từ khóa nhé!
            </div>
          )}

          <div className="max-h-[760px] space-y-3 overflow-y-auto pr-1">
            {places.map((place, index) => {
              const isSelected = activePlace?.slug === place.slug
              return (
                <button
                  key={place.id}
                  type="button"
                  onClick={() => setSelectedSlug(place.slug)}
                  className={`flex w-full cursor-pointer items-start gap-3.5 rounded-2xl border bg-card p-3.5 text-left transition-all ${
                    isSelected
                      ? 'border-primary shadow-warm-lg ring-1 ring-primary/30'
                      : 'border-border-soft shadow-warm hover:border-border-strong'
                  }`}
                >
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-teal-soft/50">
                    {place.imageUrl ? (
                      <img
                        src={place.imageUrl}
                        alt={place.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-teal-dark">
                        <MapPin className="h-7 w-7 opacity-70" aria-hidden="true" />
                      </div>
                    )}
                    <span
                      className={`absolute left-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full font-label text-xs font-bold text-white shadow ${
                        isSelected ? 'bg-primary-strong' : 'bg-ink/80'
                      }`}
                    >
                      {index + 1}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="truncate text-base font-semibold text-ink">{place.name}</h3>
                      <span className="inline-flex shrink-0 items-center gap-1 font-label text-xs font-semibold text-primary-strong">
                        <Star className="h-3.5 w-3.5 fill-primary text-primary" aria-hidden="true" />
                        {Number(place.avgRating).toFixed(1)}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full bg-teal-soft px-2 py-0.5 font-label text-[11px] font-semibold text-teal-dark">
                        {place.categoryLabel}
                      </span>
                      <span className="truncate font-label text-[11px] text-ink-muted">
                        {place.routeAreaLabel}
                      </span>
                    </div>

                    <p className="font-label text-xs text-ink-muted">
                      {place.openingHours || 'Cả ngày'} •{' '}
                      {formatPriceRange(place.priceMin, place.priceMax)}
                      {place.distanceMeters != null && (
                        <span className="ml-1 font-semibold text-teal-dark">
                          • {(place.distanceMeters / 1000).toFixed(2)} km
                        </span>
                      )}
                    </p>

                    {place.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-0.5">
                        {place.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-canvas px-2 py-0.5 font-label text-[10px] font-medium text-ink-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Right: Map + Detail & Community Reviews */}
        <div className="space-y-6 lg:col-span-7">
          {/* Top Card: Interactive MapLibre Map */}
          <div className="space-y-3 rounded-2xl border border-border-soft bg-card p-5 shadow-warm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-teal" aria-hidden="true" />
                <h2 className="text-sm font-semibold text-ink">Bản đồ địa hình Đà Lạt</h2>
                <span className="rounded-full bg-teal-soft px-2.5 py-0.5 font-label text-[11px] font-semibold text-teal-dark">
                  {radiusActive ? 'Bán kính 2.500m' : 'OpenFreeMap'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setRadiusActive((prev) => !prev)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 font-label text-xs font-semibold transition-colors ${
                  radiusActive
                    ? 'bg-teal text-white'
                    : 'border border-teal/40 bg-teal-soft/50 text-teal-dark hover:bg-teal-soft'
                }`}
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                Tìm gần Hồ Xuân Hương (2.5 km)
              </button>
            </div>

            <DalatMap
              places={places}
              selectedSlug={activePlace?.slug ?? null}
              onSelect={setSelectedSlug}
              radiusActive={radiusActive}
            />

            <div className="flex items-center gap-5 font-label text-xs text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-primary-strong" aria-hidden="true" />
                Đang chọn
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-teal" aria-hidden="true" />
                Địa điểm khác
              </span>
            </div>
          </div>

          {/* Bottom Card: Detail & Community Reviews */}
          {activePlace && (
            <div className="space-y-5 rounded-2xl border border-border-soft bg-card p-6 shadow-warm">
              <div className="flex flex-col justify-between gap-3 border-b border-border-soft pb-4 sm:flex-row sm:items-start">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-teal-soft px-2.5 py-0.5 font-label text-xs font-semibold text-teal-dark">
                      {activePlace.categoryLabel}
                    </span>
                    <span className="font-label text-xs font-medium text-ink-muted">
                      {activePlace.routeAreaLabel}
                    </span>
                  </div>
                  <h2 className="font-display text-3xl font-semibold text-ink">
                    {activePlace.name}
                  </h2>
                  <p className="inline-flex items-center gap-1.5 text-sm text-ink-muted">
                    <MapPin className="h-4 w-4 text-primary-strong" aria-hidden="true" />
                    {activePlace.address}
                  </p>
                </div>

                <div className="space-y-1 sm:text-right">
                  <span className="inline-flex items-center gap-1 rounded-full bg-teal-soft px-3 py-1 font-label text-[11px] font-semibold text-teal-dark">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    {activePlace.latitude.toFixed(4)}° N, {activePlace.longitude.toFixed(4)}° E
                  </span>
                  <p className="font-label text-xs text-ink-muted">
                    {activePlace.openingHours || 'Cả ngày'} •{' '}
                    {formatPriceRange(activePlace.priceMin, activePlace.priceMax)}
                  </p>
                </div>
              </div>

              {activePlace.description && (
                <p className="text-sm leading-relaxed text-ink-muted">{activePlace.description}</p>
              )}

              {/* Community Reviews */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-ink">
                    Đánh giá từ cộng đồng ({reviews.length})
                  </h3>
                  <span className="font-label text-sm font-semibold text-primary-strong">
                    {Number(activePlace.avgRating).toFixed(1)} / 5.0
                  </span>
                </div>

                {reviewsLoading ? (
                  <p className="text-xs text-ink-muted">Đang tải đánh giá...</p>
                ) : reviews.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-border-soft bg-canvas p-4 text-xs text-ink-muted">
                    Chưa có đánh giá nào cho địa điểm này. Bé mở hàng cảm nhận đầu tiên nhé!
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {reviews.map((review) => (
                      <div
                        key={review.id}
                        className="space-y-1.5 rounded-xl border border-border-soft bg-canvas p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-label text-sm font-semibold text-ink">
                              {review.authorName}
                            </span>
                            {review.visitedMonth && (
                              <span className="rounded-full bg-teal-soft px-2 py-0.5 font-label text-[11px] font-medium text-teal-dark">
                                Đi tháng {review.visitedMonth}
                              </span>
                            )}
                          </div>
                          <span className="inline-flex items-center gap-0.5 font-label text-xs font-semibold text-primary-strong">
                            {review.rating}
                            <Star
                              className="h-3.5 w-3.5 fill-primary text-primary"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                        <p className="text-sm text-ink-muted">{review.content}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Write Review Form */}
              <form
                onSubmit={handleSubmitReview}
                className="space-y-3 border-t border-border-soft pt-4"
              >
                <h4 className="font-label text-xs font-semibold uppercase tracking-wide text-ink">
                  Viết đánh giá của bạn
                </h4>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <input
                    required
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="Tên người đánh giá"
                    className="rounded-lg border border-border-soft bg-card px-3 py-2 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                  <select
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="rounded-lg border border-border-soft bg-card px-3 py-2 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    <option value={5}>5 sao – Tuyệt vời</option>
                    <option value={4}>4 sao – Rất thích</option>
                    <option value={3}>3 sao – Ổn áp</option>
                    <option value={2}>2 sao – Chưa ưng lắm</option>
                    <option value={1}>1 sao – Cần cải thiện</option>
                  </select>
                  <input
                    type="number"
                    min={1}
                    max={12}
                    value={visitedMonth}
                    onChange={(e) => setVisitedMonth(e.target.value)}
                    placeholder="Tháng đi (VD: 12)"
                    className="rounded-lg border border-border-soft bg-card px-3 py-2 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div className="flex gap-2.5">
                  <input
                    required
                    value={reviewContent}
                    onChange={(e) => setReviewContent(e.target.value)}
                    placeholder="Chia sẻ cảm nhận thực tế của bạn..."
                    className="flex-1 rounded-lg border border-border-soft bg-card px-3 py-2 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                  <button
                    type="submit"
                    disabled={reviewMutation.isPending}
                    className="cursor-pointer whitespace-nowrap rounded-lg bg-primary-strong px-5 py-2 font-label text-sm font-medium text-white transition-colors hover:bg-primary-dark disabled:opacity-60"
                  >
                    {reviewMutation.isPending ? 'Đang gửi...' : 'Gửi'}
                  </button>
                </div>
                {reviewMutation.isError && (
                  <p className="text-xs text-red-700">{reviewMutation.error.message}</p>
                )}
              </form>
            </div>
          )}
        </div>
      </section>

      <CreatePlaceModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreated={(created) => {
          setRouteArea('')
          setCategory('')
          setSearchInput('')
          setSelectedSlug(created.slug)
        }}
      />
    </div>
  )
}
