import { NavLink, useNavigate } from 'react-router-dom'
import { BarChart3, Users, ClipboardCheck } from 'lucide-react'
import { useCheDoXemStore } from '@/store/cheDoxemStore'

interface ThanhBenProps {
  onClose?: () => void
}

const NAV_QUAN_LY = [
  { to: '/tong-quan', icon: BarChart3, label: 'Tổng Quan' },
  { to: '/khach-hang', icon: Users, label: 'Khách Hàng' },
  { to: '/cham-soc-khach-hang', icon: ClipboardCheck, label: 'Chăm Sóc Khách Hàng' },
]

const NAV_NHAN_VIEN = [
  { to: '/tong-quan', icon: BarChart3, label: 'Tổng Quan' },
  { to: '/khach-hang', icon: Users, label: 'Khách Của Tôi' },
  { to: '/cham-soc-khach-hang', icon: ClipboardCheck, label: 'Nhiệm Vụ Hôm Nay' },
]

export function ThanhBen({ onClose }: ThanhBenProps) {
  const { laQuanLy } = useCheDoXemStore()
  const navigate = useNavigate()
  const isQuanLy = laQuanLy()
  const navItems = isQuanLy ? NAV_QUAN_LY : NAV_NHAN_VIEN

  return (
    <div className="flex h-full w-64 flex-col border-r border-ivory-300 bg-white">
      <div
        className="flex h-16 items-center justify-center border-b border-ivory-300 px-5"
        onClick={() => {
          navigate('/tong-quan')
          onClose?.()
        }}
      >
        <img
          src="/logo-phu-khang.png"
          alt="Phú Khang"
          className="h-10 w-auto object-contain"
          draggable={false}
        />
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-4">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onClose}
            className={({ isActive }) =>
              [
                'flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors duration-150',
                isActive
                  ? 'bg-[#1A5C45] font-medium text-white shadow-sm'
                  : 'text-gray-600 hover:bg-emerald-50 hover:text-emerald-700',
              ].join(' ')
            }
          >
            {({ isActive }) => (
              <>
                <Icon className={['h-4 w-4 shrink-0', isActive ? 'text-white' : 'text-gray-400'].join(' ')} />
                <span className="truncate">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-ivory-300 px-4 py-3">
        <p className="text-center text-[10px] text-gray-400">Prototype Demo · v1.3</p>
      </div>
    </div>
  )
}
