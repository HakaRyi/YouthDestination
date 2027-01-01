import { ChevronRight } from 'lucide-react'
import { SAMPLE_JOURNAL } from '../data/dalatSample'

export function JournalPreviewSection() {
  return (
    <div
      id="nhat-ky"
      className="scroll-mt-24 flex flex-col justify-between space-y-5 rounded-2xl border border-border-soft bg-card p-6 shadow-warm lg:col-span-5"
    >
      <div className="space-y-4">
        <div>
          <p className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary-strong">
            04 / Nhật ký hành trình
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-ink">
            {SAMPLE_JOURNAL.title}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <img
            src={SAMPLE_JOURNAL.avatar}
            alt={SAMPLE_JOURNAL.author}
            className="h-9 w-9 rounded-full border border-border-soft object-cover"
          />
          <div>
            <p className="font-label text-xs font-semibold text-ink">{SAMPLE_JOURNAL.author}</p>
            <p className="font-label text-[11px] text-ink-muted">{SAMPLE_JOURNAL.meta}</p>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-ink-muted">{SAMPLE_JOURNAL.excerpt}</p>
      </div>

      <div className="flex cursor-pointer items-center gap-3.5 rounded-xl border border-border-soft bg-canvas p-3.5 transition-colors hover:border-border-strong">
        <img
          src={SAMPLE_JOURNAL.placeThumb}
          alt={SAMPLE_JOURNAL.placeName}
          className="h-14 w-14 shrink-0 rounded-lg object-cover"
        />
        <div className="min-w-0 flex-1">
          <p className="font-label text-[11px] font-semibold text-teal-dark">Địa điểm đã gắn</p>
          <p className="truncate text-sm font-semibold text-ink">{SAMPLE_JOURNAL.placeName}</p>
        </div>
        <ChevronRight className="h-5 w-5 shrink-0 text-ink-muted" aria-hidden="true" />
      </div>
    </div>
  )
}
