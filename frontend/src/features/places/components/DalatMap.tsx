import 'maplibre-gl/dist/maplibre-gl.css'
import * as maplibregl from 'maplibre-gl'
import { useEffect, useRef } from 'react'
import type { PlaceSummaryResponse } from '../types'

interface DalatMapProps {
  places: PlaceSummaryResponse[]
  selectedSlug: string | null
  onSelect: (slug: string) => void
  radiusActive: boolean
}

const DALAT_CENTER: [number, number] = [108.4583, 11.9404]
const HO_XUAN_HUONG_CENTER: [number, number] = [108.4375, 11.9422]
const OPENFREEMAP_STYLE = 'https://tiles.openfreemap.org/styles/positron'

export function DalatMap({ places, selectedSlug, onSelect, radiusActive }: DalatMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<maplibregl.Map | null>(null)
  const markersRef = useRef<maplibregl.Marker[]>([])

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: OPENFREEMAP_STYLE,
      center: DALAT_CENTER,
      zoom: 11.8,
      attributionControl: { compact: true },
    })

    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'bottom-right')
    mapRef.current = map

    return () => {
      markersRef.current.forEach((marker) => marker.remove())
      markersRef.current = []
      map.remove()
      mapRef.current = null
    }
  }, [])

  useEffect(() => {
    const map = mapRef.current
    if (!map) return

    markersRef.current.forEach((marker) => marker.remove())
    markersRef.current = []

    places.forEach((place, index) => {
      const isSelected = place.slug === selectedSlug
      const el = document.createElement('button')
      el.type = 'button'
      el.setAttribute('aria-label', place.name)
      el.className = [
        'flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-2 border-white font-label text-xs font-bold text-white shadow-md transition-transform',
        isSelected ? 'z-20 scale-125 bg-primary-strong' : 'z-10 bg-teal hover:scale-110',
      ].join(' ')
      el.textContent = String(index + 1)
      el.addEventListener('click', () => onSelect(place.slug))

      const marker = new maplibregl.Marker({ element: el })
        // MapLibre luôn nhận [longitude, latitude] giống PostGIS
        .setLngLat([place.longitude, place.latitude])
        .setPopup(
          new maplibregl.Popup({ offset: 18, closeButton: false }).setHTML(
            `<div style="font-family:'Be Vietnam Pro',sans-serif;font-size:12px;color:#0F172A"><strong>${place.name}</strong><br/><span style="color:#475569">${place.categoryLabel}</span></div>`,
          ),
        )
        .addTo(map)

      markersRef.current.push(marker)
    })
  }, [places, selectedSlug, onSelect])

  useEffect(() => {
    const map = mapRef.current
    if (!map) return

    if (radiusActive) {
      map.flyTo({ center: HO_XUAN_HUONG_CENTER, zoom: 13.4, duration: 700 })
      return
    }

    const selected = places.find((p) => p.slug === selectedSlug)
    if (selected) {
      map.flyTo({
        center: [selected.longitude, selected.latitude],
        zoom: Math.max(map.getZoom(), 12.6),
        duration: 600,
      })
    }
  }, [selectedSlug, radiusActive, places])

  return (
    <div className="relative h-72 w-full overflow-hidden rounded-xl border border-border-soft bg-teal-soft/30">
      <div ref={containerRef} className="h-full w-full" />
    </div>
  )
}
