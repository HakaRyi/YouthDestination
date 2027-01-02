export type PlaceCategory =
  | 'CAFE'
  | 'FOOD'
  | 'SIGHTSEEING'
  | 'CLOUD_HUNTING'
  | 'NIGHT_MARKET'
  | 'STAY'

export type DalatRouteArea =
  | 'TRUNG_TAM_HO_XUAN_HUONG'
  | 'DOI_CHE_CAU_DAT_TRAI_MAT'
  | 'HO_TUYEN_LAM_DEO_PRENN'
  | 'TA_NUNG_THAC_VOI'
  | 'LANG_CU_LAN_LANGBIANG'

export interface PlaceSummaryResponse {
  id: string
  slug: string
  name: string
  category: PlaceCategory
  categoryLabel: string
  routeArea: DalatRouteArea
  routeAreaLabel: string
  address: string
  description: string | null
  latitude: number
  longitude: number
  priceMin: number | null
  priceMax: number | null
  openingHours: string | null
  tags: string[]
  imageUrl: string | null
  avgRating: number
  distanceMeters: number | null
}

export interface PageMeta {
  size: number
  number: number
  totalElements: number
  totalPages: number
}

export interface PageResponse<T> {
  content: T[]
  page: PageMeta
}

export interface RouteAreaResponse {
  code: DalatRouteArea
  label: string
}

export interface PlaceReviewResponse {
  id: string
  authorName: string
  rating: number
  content: string
  visitedMonth: number | null
  createdAt: string
}

export interface PlaceQueryParams {
  routeArea?: DalatRouteArea | ''
  category?: PlaceCategory | ''
  q?: string
  lat?: number
  lng?: number
  radiusMeters?: number
  size?: number
}

export interface CreatePlaceRequest {
  name: string
  category: PlaceCategory
  routeArea: DalatRouteArea
  address: string
  description?: string
  latitude: number
  longitude: number
  priceMin?: number
  priceMax?: number
  openingHours?: string
  tags?: string[]
  imageUrl?: string
}

export interface CreatePlaceReviewRequest {
  authorName: string
  rating: number
  content: string
  visitedMonth?: number
}

export function formatPriceRange(min: number | null, max: number | null): string {
  if (min == null && max == null) return 'Đang cập nhật'
  if ((min ?? 0) === 0 && (max ?? 0) === 0) return 'Miễn phí'
  const fmt = (val: number) => `${val.toLocaleString('vi-VN')}đ`
  if (min === 0 && max != null) return `Miễn phí – ${fmt(max)}`
  if (min != null && max != null && min !== max) return `${fmt(min)} – ${fmt(max)}`
  return fmt(min ?? max ?? 0)
}
