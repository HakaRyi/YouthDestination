import { Bell, Plus, Trees, UserPlus } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'kham-pha', label: 'Khám phá địa điểm', path: '/places' },
  { id: 'lich-trinh', label: 'Lịch trình nhóm', path: '/#lich-trinh' },
  { id: 'chi-tieu', label: 'Chi tiêu & Chia tiền', path: '/#chi-tieu' },
  { id: 'nhat-ky', label: 'Nhật ký hành trình', path: '/#nhat-ky' },
  { id: 'ky-niem', label: 'Kho kỷ niệm', path: '/#ky-niem' },
] as const

interface NavbarProps {
  memberAvatars: { name: string; src: string }[]
  currentPath: string
  onNavigate: (path: string) => void
}

export function Navbar({ memberAvatars, currentPath, onNavigate }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-soft bg-card/95 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.05)] backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 lg:px-6">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault()
            onNavigate('/')
          }}
          className="flex shrink-0 items-center gap-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <Trees className="h-6 w-6 text-primary-strong" aria-hidden="true" />
          <span className="font-display text-xl font-bold tracking-tight text-primary-strong">
            YouthDestination
          </span>
        </a>

        <nav aria-label="Điều hướng chính" className="hidden items-center gap-5 xl:flex">
          {NAV_ITEMS.map((item) => {
            const isActive =
              (item.path === '/places' && currentPath === '/places') ||
              (item.id === 'lich-trinh' && currentPath === '/')
            return (
              <a
                key={item.id}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate(item.path)
                }}
                className={`whitespace-nowrap border-b-2 pb-1 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
                  isActive
                    ? 'border-primary-strong font-semibold text-primary-strong'
                    : 'border-transparent text-ink-muted hover:text-primary-strong'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <div className="hidden items-center gap-2.5 rounded-full border border-border-soft bg-canvas py-1.5 pl-3.5 pr-1.5 sm:flex">
            <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
            <span className="whitespace-nowrap font-label text-xs font-semibold text-ink">
              Đà Lạt 3N2Đ
            </span>
            <span className="whitespace-nowrap font-label text-xs text-ink-muted">• 5 người</span>
            <div className="flex -space-x-2 pl-0.5">
              {memberAvatars.map((member) => (
                <img
                  key={member.name}
                  src={member.src}
                  alt={member.name}
                  className="h-6 w-6 rounded-full object-cover ring-2 ring-card"
                />
              ))}
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-soft font-label text-[11px] font-semibold text-primary-dark ring-2 ring-card">
                +2
              </span>
            </div>
            <button
              type="button"
              className="ml-0.5 inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full bg-primary-strong px-3 py-1 font-label text-xs font-medium text-white transition-colors duration-200 hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Mời bạn
            </button>
          </div>

          <button
            type="button"
            aria-label="Thêm thành viên"
            className="cursor-pointer rounded-full p-2 text-ink-muted transition-colors hover:bg-canvas hover:text-primary-strong focus-visible:outline-2 focus-visible:outline-primary sm:hidden"
          >
            <UserPlus className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label="Thông báo"
            className="relative cursor-pointer rounded-full p-2 text-ink-muted transition-colors hover:bg-canvas hover:text-primary-strong focus-visible:outline-2 focus-visible:outline-primary"
          >
            <Bell className="h-5 w-5" aria-hidden="true" />
            <span
              className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </header>
  )
}
