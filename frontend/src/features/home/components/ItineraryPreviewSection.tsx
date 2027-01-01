import { CloudSun, GripVertical } from 'lucide-react'
import { SAMPLE_ITINERARY, SAMPLE_MAP_PREVIEW } from '../data/dalatSample'

export function ItineraryPreviewSection() {
  return (
    <div
      id="lich-trinh"
      className="scroll-mt-24 space-y-6 rounded-2xl border border-border-soft bg-card p-6 shadow-warm lg:col-span-8"
    >
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary-strong">
            02 / Lịch trình nhóm
          </p>
          <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-ink">
            Kế hoạch 3N2Đ cùng nhau
          </h2>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-teal-soft px-3.5 py-1.5 text-teal-dark">
          <CloudSun className="h-4 w-4 text-teal" aria-hidden="true" />
          <span className="font-label text-xs font-semibold">14°C – 22°C</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {SAMPLE_ITINERARY.map((day) => (
          <div
            key={day.id}
            className="space-y-3 rounded-xl border border-border-soft bg-canvas p-4"
          >
            <div className="flex items-start justify-between gap-2 border-b border-border-soft pb-2.5">
              <h3 className="text-base font-semibold leading-snug text-ink">{day.title}</h3>
              <span className="shrink-0 font-label text-xs font-medium text-ink-muted">
                {day.weekday}
              </span>
            </div>
            <div className="space-y-2.5">
              {day.activities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-2.5 rounded-lg border border-border-soft bg-card p-3 transition-shadow hover:shadow-sm"
                >
                  <GripVertical
                    className="mt-0.5 h-4 w-4 shrink-0 cursor-grab text-ink-muted/70"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-label text-xs font-semibold text-primary-strong">
                        {activity.time}
                      </span>
                      <span className="rounded-full bg-teal-soft px-2 py-0.5 font-label text-[11px] font-medium text-teal-dark">
                        {activity.tag}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-ink">{activity.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="relative h-48 overflow-hidden rounded-xl border border-border-soft">
        <img
          src={SAMPLE_MAP_PREVIEW}
          alt="Bản đồ tuyến đường du lịch Đà Lạt Ngày 2"
          className="h-full w-full object-cover"
        />
        <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border-soft bg-card/95 px-4 py-2.5 shadow-sm backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-teal" aria-hidden="true" />
            <span className="font-label text-xs font-semibold text-ink">
              Tuyến đường Ngày 2 • 24 km • ~45 phút di chuyển
            </span>
          </div>
          <span className="font-label text-xs font-semibold text-teal-dark">3 điểm dừng</span>
        </div>
      </div>
    </div>
  )
}
