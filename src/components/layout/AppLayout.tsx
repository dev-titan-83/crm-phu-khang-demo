import { useState } from 'react'
import { X } from 'lucide-react'
import { Outlet } from 'react-router-dom'

import { Header } from './Header'
import { ThanhBen } from './ThanhBen'

export function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [hienBanner, setHienBanner] = useState(true)

  return (
    <div className="flex min-h-screen bg-ivory-100">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={[
          'fixed inset-y-0 left-0 z-30 w-64 transition-transform duration-300 ease-in-out',
          'md:sticky md:top-0 md:h-screen md:translate-x-0 md:z-auto md:shrink-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0',
        ].join(' ')}
      >
        <ThanhBen onClose={() => setSidebarOpen(false)} />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <Header onMenuToggle={() => setSidebarOpen((prev) => !prev)} />
        <main className="flex-1 overflow-auto p-4 pb-20 md:p-6 md:pb-20">
          <Outlet />
        </main>
      </div>

      {hienBanner ? (
        <div className="crm-prototype-banner flex items-center justify-between gap-3">
          <span className="crm-prototype-banner__text">
            🔬 Prototype Demo · Dữ liệu mô phỏng từ KiotViet · Không kết nối database
          </span>
          <button
            type="button"
            onClick={() => setHienBanner(false)}
            className="rounded p-1 text-amber-700 hover:bg-amber-100"
            aria-label="Đóng banner prototype"
          >
            <X size={14} />
          </button>
        </div>
      ) : null}
    </div>
  )
}
