import { lazy, Suspense } from 'react'
import './App.css'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'

const TongQuan        = lazy(() => import('@/pages/TongQuan'))
const KhachHang       = lazy(() => import('@/pages/KhachHang'))
const ChamSocKhachHang = lazy(() => import('@/pages/DanhSachChamSoc'))
const HoSoKhachHang   = lazy(() => import('@/pages/HoSoKhachHang'))

function App() {
  return (
    <BrowserRouter>
      <Suspense
        fallback={
          <div className="flex flex-col items-center justify-center h-screen bg-ivory-100 gap-3">
            <div className="w-8 h-8 border-2 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
            <span className="text-sm text-primary-600">Đang tải...</span>
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Navigate to="/tong-quan" replace />} />
            <Route path="tong-quan"           element={<TongQuan />} />
            <Route path="khach-hang"          element={<KhachHang />} />
            <Route path="cham-soc-khach-hang" element={<ChamSocKhachHang />} />
            <Route path="khach-hang/:id"      element={<HoSoKhachHang />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App

