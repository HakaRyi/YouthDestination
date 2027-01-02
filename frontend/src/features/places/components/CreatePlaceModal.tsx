import { type FormEvent, useState } from 'react'
import { X } from 'lucide-react'
import { useCreatePlace, usePlaceRoutes } from '../hooks/usePlaces'
import type { DalatRouteArea, PlaceCategory, PlaceSummaryResponse } from '../types'

interface CreatePlaceModalProps {
  open: boolean
  onClose: () => void
  onCreated: (place: PlaceSummaryResponse) => void
}

const CATEGORY_OPTIONS: { code: PlaceCategory; label: string }[] = [
  { code: 'CAFE', label: 'Cà phê' },
  { code: 'FOOD', label: 'Ẩm thực' },
  { code: 'CLOUD_HUNTING', label: 'Săn mây' },
  { code: 'SIGHTSEEING', label: 'Tham quan' },
  { code: 'NIGHT_MARKET', label: 'Chợ đêm' },
  { code: 'STAY', label: 'Lưu trú' },
]

export function CreatePlaceModal({ open, onClose, onCreated }: CreatePlaceModalProps) {
  const { data: routes = [] } = usePlaceRoutes()
  const createMutation = useCreatePlace()

  const [name, setName] = useState('')
  const [category, setCategory] = useState<PlaceCategory>('CAFE')
  const [routeArea, setRouteArea] = useState<DalatRouteArea>('TRUNG_TAM_HO_XUAN_HUONG')
  const [address, setAddress] = useState('')
  const [description, setDescription] = useState('')
  const [openingHours, setOpeningHours] = useState('07:00 – 21:00')
  const [priceMin, setPriceMin] = useState('40000')
  const [priceMax, setPriceMax] = useState('80000')
  const [latitude, setLatitude] = useState('11.9404')
  const [longitude, setLongitude] = useState('108.4583')
  const [tagsText, setTagsText] = useState('')

  if (!open) return null

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    createMutation.mutate(
      {
        name,
        category,
        routeArea,
        address,
        description: description || undefined,
        openingHours: openingHours || undefined,
        priceMin: priceMin ? Number(priceMin) : undefined,
        priceMax: priceMax ? Number(priceMax) : undefined,
        latitude: Number(latitude),
        longitude: Number(longitude),
        tags: tagsText
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      },
      {
        onSuccess: (created) => {
          setName('')
          setAddress('')
          setDescription('')
          setTagsText('')
          onCreated(created)
          onClose()
        },
      },
    )
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-place-title"
    >
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-border-soft bg-card p-6 shadow-warm-lg">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 id="create-place-title" className="font-display text-2xl font-semibold text-ink">
              Đề xuất địa điểm mới
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Thêm quán ăn, tiệm cà phê hoặc điểm check-in mới ở Đà Lạt cho cả nhóm cùng chọn.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng biểu mẫu"
            className="cursor-pointer rounded-full p-1.5 text-ink-muted transition-colors hover:bg-canvas hover:text-ink"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block font-label text-xs font-semibold text-ink">
              Tên địa điểm *
            </label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="VD: Cà Phê Đợi Một Người"
              className="w-full rounded-lg border border-border-soft bg-card px-3.5 py-2 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block font-label text-xs font-semibold text-ink">
                Danh mục *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as PlaceCategory)}
                className="w-full rounded-lg border border-border-soft bg-card px-3.5 py-2 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                {CATEGORY_OPTIONS.map((item) => (
                  <option key={item.code} value={item.code}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block font-label text-xs font-semibold text-ink">
                Cung đường *
              </label>
              <select
                value={routeArea}
                onChange={(e) => setRouteArea(e.target.value as DalatRouteArea)}
                className="w-full rounded-lg border border-border-soft bg-card px-3.5 py-2 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                {routes.length > 0 ? (
                  routes.map((route) => (
                    <option key={route.code} value={route.code}>
                      {route.label}
                    </option>
                  ))
                ) : (
                  <option value="TRUNG_TAM_HO_XUAN_HUONG">Trung tâm – Hồ Xuân Hương</option>
                )}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block font-label text-xs font-semibold text-ink">
              Địa chỉ *
            </label>
            <input
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="VD: Tổ dân phố 65, Phường 3, Đà Lạt"
              className="w-full rounded-lg border border-border-soft bg-card px-3.5 py-2 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block font-label text-xs font-semibold text-ink">
                Giờ mở cửa
              </label>
              <input
                value={openingHours}
                onChange={(e) => setOpeningHours(e.target.value)}
                className="w-full rounded-lg border border-border-soft bg-card px-3.5 py-2 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div>
              <label className="mb-1 block font-label text-xs font-semibold text-ink">
                Giá từ (VNĐ)
              </label>
              <input
                type="number"
                min={0}
                value={priceMin}
                onChange={(e) => setPriceMin(e.target.value)}
                className="w-full rounded-lg border border-border-soft bg-card px-3.5 py-2 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div>
              <label className="mb-1 block font-label text-xs font-semibold text-ink">
                Giá đến (VNĐ)
              </label>
              <input
                type="number"
                min={0}
                value={priceMax}
                onChange={(e) => setPriceMax(e.target.value)}
                className="w-full rounded-lg border border-border-soft bg-card px-3.5 py-2 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block font-label text-xs font-semibold text-ink">
                Vĩ độ (Latitude) *
              </label>
              <input
                required
                type="number"
                step="any"
                value={latitude}
                onChange={(e) => setLatitude(e.target.value)}
                className="w-full rounded-lg border border-border-soft bg-card px-3.5 py-2 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div>
              <label className="mb-1 block font-label text-xs font-semibold text-ink">
                Kinh độ (Longitude) *
              </label>
              <input
                required
                type="number"
                step="any"
                value={longitude}
                onChange={(e) => setLongitude(e.target.value)}
                className="w-full rounded-lg border border-border-soft bg-card px-3.5 py-2 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block font-label text-xs font-semibold text-ink">Mô tả ngắn</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Không gian, món nên thử hoặc lưu ý đường đi..."
              className="w-full rounded-lg border border-border-soft bg-card px-3.5 py-2 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div>
            <label className="mb-1 block font-label text-xs font-semibold text-ink">
              Thẻ gợi ý (phân cách bằng dấu phẩy)
            </label>
            <input
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
              placeholder="VD: yên tĩnh, view rừng thông, mở khuya"
              className="w-full rounded-lg border border-border-soft bg-card px-3.5 py-2 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {createMutation.isError && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
              {createMutation.error.message}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-lg border border-border-soft bg-card px-4 py-2 font-label text-sm font-medium text-ink-muted hover:bg-canvas"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={createMutation.isPending}
              className="cursor-pointer rounded-lg bg-primary-strong px-5 py-2 font-label text-sm font-medium text-white transition-colors hover:bg-primary-dark disabled:opacity-60"
            >
              {createMutation.isPending ? 'Đang lưu...' : 'Lưu địa điểm'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
