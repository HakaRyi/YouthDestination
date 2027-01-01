import { useEffect, useState } from 'react'
import { apiGet } from '../../lib/api'

interface HealthPayload {
  status: string
}

export function Footer() {
  const [backendStatus, setBackendStatus] = useState<'checking' | 'up' | 'offline'>('checking')

  useEffect(() => {
    const controller = new AbortController()
    apiGet<HealthPayload>('/api/v1/health', controller.signal)
      .then((data) => setBackendStatus(data.status === 'UP' ? 'up' : 'offline'))
      .catch(() => {
        if (!controller.signal.aborted) {
          setBackendStatus('offline')
        }
      })

    return () => controller.abort()
  }, [])

  return (
    <footer className="mt-10 border-t border-border-soft bg-card/70">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-ink-muted sm:flex-row lg:px-6">
        <p>
          <span className="font-semibold text-ink">YouthDestination</span> • Nền tảng du lịch nhóm
          Đà Lạt (giao diện từ Stitch &amp; UI/UX Pro Max)
        </p>
        <div className="inline-flex items-center gap-2 rounded-full border border-border-soft bg-card px-3 py-1 font-label text-[11px] font-medium">
          <span
            className={`h-2 w-2 rounded-full ${
              backendStatus === 'up'
                ? 'bg-emerald-500'
                : backendStatus === 'checking'
                  ? 'bg-amber-400'
                  : 'bg-slate-400'
            }`}
            aria-hidden="true"
          />
          {backendStatus === 'up'
            ? 'Backend API: Đang hoạt động'
            : backendStatus === 'checking'
              ? 'Đang kiểm tra Backend API...'
              : 'Backend API: Chưa bật (chạy ./mvnw spring-boot:run)'}
        </div>
      </div>
    </footer>
  )
}
