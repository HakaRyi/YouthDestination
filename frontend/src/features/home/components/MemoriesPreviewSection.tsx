import { MapPin } from 'lucide-react'
import { SAMPLE_MEMORIES } from '../data/dalatSample'

export function MemoriesPreviewSection() {
  return (
    <div
      id="ky-niem"
      className="scroll-mt-24 flex flex-col justify-between space-y-5 rounded-2xl border border-border-soft bg-card p-6 shadow-warm lg:col-span-7"
    >
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <p className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary-strong">
            05 / Kho kỷ niệm
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-ink">
            Album ảnh &amp; Dấu chân Đà Lạt
          </h2>
        </div>
        <div className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-teal-soft px-3.5 py-1.5 text-teal-dark">
          <MapPin className="h-4 w-4 text-teal" aria-hidden="true" />
          <span className="font-label text-xs font-semibold">12 địa điểm đã check-in</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {SAMPLE_MEMORIES.map((photo, index) => (
          <div
            key={photo.id}
            className="group relative aspect-square overflow-hidden rounded-xl border border-border-soft"
          >
            <img
              src={photo.src}
              alt={photo.alt}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            {index === SAMPLE_MEMORIES.length - 1 && (
              <div className="absolute inset-0 flex items-center justify-center bg-ink/45">
                <span className="text-sm font-semibold text-white">+36 ảnh</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
