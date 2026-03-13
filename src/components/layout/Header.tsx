import { Menu } from 'lucide-react'
import { useLocation } from 'react-router-dom'

import { layTatCaKhachHang } from '@/data'
import { ViewModeSwitcher } from '@/components/view-mode/ViewModeSwitcher'

interface HeaderProps {
  onMenuToggle?: () => void
}

export function Header({ onMenuToggle }: HeaderProps) {
  const location = useLocation()
  const tatCaKhach = layTatCaKhachHang()

  const breadcrumb = (() => {
    const path = location.pathname
    if (path.startsWith('/tong-quan')) return 'Tổng Quan'
    if (path.startsWith('/cham-soc-khach-hang')) return 'Chăm Sóc Khách Hàng'
    if (path.startsWith('/khach-hang/')) {
      const id = path.split('/')[2]
      const tenKhach = tatCaKhach.find((item) => item.id === id)?.hoTen ?? id
      return `Khách Hàng > ${tenKhach}`
    }
    if (path.startsWith('/khach-hang')) return 'Khách Hàng'
    return 'Tổng Quan'
  })()

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-ivory-300 bg-white px-3 shadow-[0_1px_3px_rgba(26,92,69,0.08)] md:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          onClick={onMenuToggle}
          className="cursor-pointer rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-primary-50 hover:text-primary-600 md:hidden"
          aria-label="Mở menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <img
          src="/logo-phu-khang.png"
          alt="Phú Khang"
          className="h-8 w-auto object-contain md:hidden"
          draggable={false}
        />

        <div className="hidden min-w-0 items-center md:flex">
          <span className="truncate text-sm font-medium text-gray-600">{breadcrumb}</span>
        </div>
      </div>

      <div className="shrink-0">
        <ViewModeSwitcher />
      </div>
    </header>
  )
}
