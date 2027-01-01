import { Cloud, Map as MapIcon, Plus } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="rounded-2xl border border-border-soft bg-card p-6 shadow-warm md:p-8">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-teal-soft px-3.5 py-1.5 text-teal-dark">
            <Cloud className="h-4 w-4 text-teal" aria-hidden="true" />
            <span className="font-label text-xs font-semibold">
              Thời tiết lý tưởng • 5 cung đường
            </span>
          </div>
          <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
            Hành trình Đà Lạt của tụi mình
          </h1>
          <p className="text-base text-ink-muted sm:text-lg">
            Tháng 11 • 14°C – 22°C • Săn mây, cà phê đồi thông &amp; ăn sập phố núi
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border-soft bg-card px-4 py-2.5 font-label text-sm font-medium text-ink transition-colors duration-200 hover:border-border-strong hover:bg-canvas focus-visible:outline-2 focus-visible:outline-primary"
          >
            <MapIcon className="h-4 w-4 text-teal" aria-hidden="true" />
            Xem bản đồ tổng thể
          </button>
          <button
            type="button"
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-primary-strong px-5 py-2.5 font-label text-sm font-medium text-white shadow-sm transition-colors duration-200 hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Thêm hoạt động mới
          </button>
        </div>
      </div>
    </section>
  )
}
