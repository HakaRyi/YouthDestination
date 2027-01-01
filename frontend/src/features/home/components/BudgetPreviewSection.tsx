import { ArrowRight, Plus } from 'lucide-react'
import { SAMPLE_SETTLEMENTS } from '../data/dalatSample'

export function BudgetPreviewSection() {
  return (
    <div
      id="chi-tieu"
      className="scroll-mt-24 space-y-6 rounded-2xl border border-border-soft bg-card p-6 shadow-warm lg:col-span-4"
    >
      <div>
        <p className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary-strong">
          03 / Chi tiêu &amp; Chia tiền
        </p>
        <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-ink">
          Quỹ nhóm 5 người
        </h2>
      </div>

      <div className="space-y-3 rounded-xl border border-border-soft bg-canvas p-4">
        <div className="flex items-baseline justify-between">
          <span className="font-label text-xs font-medium text-ink-muted">Tổng ngân sách</span>
          <span className="font-label text-xs font-semibold text-primary-strong">64.5%</span>
        </div>
        <p className="text-base font-semibold text-ink">Đã chi 6.450.000đ / 10.000.000đ</p>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-primary-soft">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: '64.5%' }}
          />
        </div>
        <p className="font-label text-xs text-ink-muted">Trung bình 1.290.000đ / người</p>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-ink">Gợi ý tất toán tối ưu</h3>
          <span className="rounded-full bg-teal-soft px-2.5 py-0.5 font-label text-[11px] font-semibold text-teal-dark">
            2 giao dịch
          </span>
        </div>
        <div className="divide-y divide-border-soft rounded-xl border border-border-soft bg-card">
          {SAMPLE_SETTLEMENTS.map((row) => (
            <div key={row.id} className="flex items-center justify-between p-3.5">
              <div className="flex items-center gap-1.5 text-sm font-medium text-ink">
                <span>{row.from}</span>
                <ArrowRight className="h-3.5 w-3.5 text-primary-strong" aria-hidden="true" />
                <span>{row.to}</span>
              </div>
              <span className="font-label text-sm font-semibold text-primary-strong">
                {row.amount}
              </span>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-border-soft bg-card py-2.5 font-label text-sm font-medium text-ink transition-colors duration-200 hover:border-primary hover:text-primary-strong focus-visible:outline-2 focus-visible:outline-primary"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        Ghi nhận khoản chi mới
      </button>
    </div>
  )
}
