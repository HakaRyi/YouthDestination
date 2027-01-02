import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  createPlace,
  createPlaceReview,
  fetchPlaceReviews,
  fetchPlaceRoutes,
  fetchPlaces,
} from '../api'
import type { CreatePlaceRequest, CreatePlaceReviewRequest, PlaceQueryParams } from '../types'

export function usePlaces(params: PlaceQueryParams) {
  return useQuery({
    queryKey: ['places', params],
    queryFn: ({ signal }) => fetchPlaces(params, signal),
  })
}

export function usePlaceRoutes() {
  return useQuery({
    queryKey: ['place-routes'],
    queryFn: ({ signal }) => fetchPlaceRoutes(signal),
    staleTime: 10 * 60_000,
  })
}

export function usePlaceReviews(slug: string | null) {
  return useQuery({
    queryKey: ['place-reviews', slug],
    queryFn: ({ signal }) => fetchPlaceReviews(slug!, signal),
    enabled: Boolean(slug),
  })
}

export function useCreatePlace() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: CreatePlaceRequest) => createPlace(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['places'] })
    },
  })
}

export function useCreatePlaceReview(slug: string | null) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: CreatePlaceReviewRequest) => {
      if (!slug) throw new Error('Chưa chọn địa điểm')
      return createPlaceReview(slug, payload)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['place-reviews', slug] })
      queryClient.invalidateQueries({ queryKey: ['places'] })
    },
  })
}
