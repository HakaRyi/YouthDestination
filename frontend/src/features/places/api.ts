import { apiGet, apiPost } from '../../lib/api'
import type {
  CreatePlaceRequest,
  CreatePlaceReviewRequest,
  PageResponse,
  PlaceQueryParams,
  PlaceReviewResponse,
  PlaceSummaryResponse,
  RouteAreaResponse,
} from './types'

export function fetchPlaces(params: PlaceQueryParams, signal?: AbortSignal) {
  const qs = new URLSearchParams()
  if (params.routeArea) qs.set('routeArea', params.routeArea)
  if (params.category) qs.set('category', params.category)
  if (params.q?.trim()) qs.set('q', params.q.trim())
  if (params.lat != null && params.lng != null) {
    qs.set('lat', String(params.lat))
    qs.set('lng', String(params.lng))
    qs.set('radiusMeters', String(params.radiusMeters ?? 2500))
  }
  qs.set('size', String(params.size ?? 30))

  return apiGet<PageResponse<PlaceSummaryResponse>>(`/api/v1/places?${qs.toString()}`, signal)
}

export function fetchPlaceRoutes(signal?: AbortSignal) {
  return apiGet<RouteAreaResponse[]>('/api/v1/places/routes', signal)
}

export function fetchPlaceReviews(slug: string, signal?: AbortSignal) {
  return apiGet<PlaceReviewResponse[]>(`/api/v1/places/${slug}/reviews`, signal)
}

export function createPlace(payload: CreatePlaceRequest) {
  return apiPost<CreatePlaceRequest, PlaceSummaryResponse>('/api/v1/places', payload)
}

export function createPlaceReview(slug: string, payload: CreatePlaceReviewRequest) {
  return apiPost<CreatePlaceReviewRequest, PlaceReviewResponse>(
    `/api/v1/places/${slug}/reviews`,
    payload,
  )
}
