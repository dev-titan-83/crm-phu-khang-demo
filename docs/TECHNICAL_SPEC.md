# CRM Chăm Sóc Khách Hàng — Đặc Tả Kỹ Thuật

**Sản phẩm:** CRM Chăm Sóc Khách Hàng
**Phiên bản:** 1.3 (Prototype Demo)
**Ngày:** 2026-03-12
**Trạng thái:** Prototype — Không kết nối Database, Không đăng nhập
**Màu chủ đạo:** Emerald `#1A5C45` + Gold `#B8860B`

> ⚠️ **Nguyên tắc Prototype:**
> - Toàn bộ UI bằng **tiếng Việt**
> - **Không có màn hình đăng nhập, không có auth**
> - Chuyển chế độ xem bằng **View Mode Switcher** trên Header
> - Dữ liệu từ **JSON file tĩnh** (~200 khách hàng)
> - Màu chủ đạo: **Emerald `#1A5C45` + Gold `#B8860B`**

---

## Mục Lục

1. [Công Nghệ Sử Dụng](#1-công-nghệ-sử-dụng)
2. [Cấu Trúc Dự Án](#2-cấu-trúc-dự-án)
3. [Tầng Dữ Liệu (JSON Tĩnh)](#3-tầng-dữ-liệu-json-tĩnh)
4. [Quản Lý State — View Mode](#4-quản-lý-state--view-mode)
5. [Kiến Trúc Routing](#5-kiến-trúc-routing)
6. [Kiến Trúc Component](#6-kiến-trúc-component)
7. [Bộ Máy Phân Loại Khách Hàng](#7-bộ-máy-phân-loại-khách-hàng)
8. [Bộ Máy Nhiệm Vụ Chăm Sóc](#8-bộ-máy-nhiệm-vụ-chăm-sóc)
9. [Hệ Thống Thiết Kế UI — Màu Sắc & Typography](#9-hệ-thống-thiết-kế-ui--màu-sắc--typography)
10. [Đặc Tả Dữ Liệu Giả (Mock Data)](#10-đặc-tả-dữ-liệu-giả-mock-data)
11. [Prompt Tạo Dữ Liệu Giả Bằng AI](#11-prompt-tạo-dữ-liệu-giả-bằng-ai)
12. [Định Nghĩa TypeScript](#12-định-nghĩa-typescript)
13. [Đặc Tả Từng Trang](#13-đặc-tả-từng-trang)
14. [Hiệu Năng](#14-hiệu-năng)
15. [Build & Triển Khai](#15-build--triển-khai)
16. [Phụ Lục](#16-phụ-lục)

---

## 1. Công Nghệ Sử Dụng

### Core

| Tầng | Công nghệ | Phiên bản | Lý do chọn |
|---|---|---|---|
| Build Tool | Vite | ^7.x (stable) | HMR nhanh, không dùng beta |
| Framework | React | ^18.x | Component model mạnh |
| Ngôn ngữ | TypeScript | ^5.x | An toàn kiểu, DX tốt |
| CSS | Tailwind CSS | ^3.x | Utility-first, nhanh |
| UI Components | shadcn/ui | latest | Accessible, tuỳ chỉnh được |
| Icons | lucide-react | latest | Nhất quán |
| State | Zustand | ^4.x | Nhẹ, đơn giản |
| Routing | React Router | ^6.x | Tiêu chuẩn ngành |

### Công Cụ Dev

| Công cụ | Mục đích |
|---|---|
| ESLint | Kiểm tra code |
| Prettier | Định dạng code |
| TypeScript strict mode | An toàn kiểu tối đa |
| Vitest | Unit test (tuỳ chọn) |

### Triển Khai

| Dịch vụ | Mục đích |
|---|---|
| Vercel | Hosting & CI/CD tự động |
| GitHub | Quản lý source code |

---

## 2. Cấu Trúc Dự Án

```
crm-cham-soc-khach-hang/
├── public/
│   └── favicon.ico
│
├── src/
│   ├── pages/
│   │   ├── TongQuan/
│   │   │   ├── index.tsx                  ← Điều hướng theo chế độ xem
│   │   │   ├── TongQuanQuanLy.tsx         ← Dashboard toàn công ty
│   │   │   └── TongQuanNhanVien.tsx       ← Dashboard của nhân viên
│   │   │
│   │   ├── DanhSachChamSoc/
│   │   │   ├── index.tsx                  ← Trang chính
│   │   │   └── BoDaoLoc.tsx               ← Thanh bộ lọc
│   │   │
│   │   ├── HoSoKhachHang/
│   │   │   ├── index.tsx                  ← Trang chính 360°
│   │   │   ├── LichSuMuaHang.tsx          ← Tab lịch sử mua hàng
│   │   │   └── LichSuChamSoc.tsx          ← Tab lịch sử chăm sóc
│   │   │
│   │   └── KhachHang/
│   │       └── index.tsx                  ← Danh sách tất cả KH (Admin)
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppLayout.tsx              ← Layout wrapper chính
│   │   │   ├── ThanhBen.tsx               ← Sidebar (role-aware)
│   │   │   └── Header.tsx                 ← Logo + ViewModeSwitcher + Badge
│   │   │
│   │   ├── view-mode/
│   │   │   └── ViewModeSwitcher.tsx       ← Dropdown chọn chế độ xem
│   │   │
│   │   ├── tong-quan/
│   │   │   ├── TheChiSo.tsx               ← Metric Card
│   │   │   ├── PhanBoNhomKhach.tsx        ← Segment breakdown
│   │   │   └── BangChamSocHomNay.tsx      ← Bảng mini cần chăm sóc
│   │   │
│   │   ├── bang/
│   │   │   ├── BangKhachHang.tsx          ← Bảng danh sách KH
│   │   │   └── BangChamSoc.tsx            ← Bảng danh sách chăm sóc
│   │   │
│   │   ├── modal/
│   │   │   ├── ModalThemGhiChu.tsx        ← Modal thêm ghi chú
│   │   │   └── ModalDatLich.tsx           ← Modal đặt lịch theo dõi
│   │   │
│   │   └── ui/                            ← shadcn/ui (tự động tạo)
│   │       ├── button.tsx
│   │       ├── badge.tsx
│   │       ├── card.tsx
│   │       ├── dialog.tsx
│   │       ├── dropdown-menu.tsx
│   │       ├── select.tsx
│   │       ├── table.tsx
│   │       ├── separator.tsx
│   │       └── ...
│   │
│   ├── data/                              ← ⭐ JSON tĩnh — không database
│   │   ├── khachHang.json                 ← 200 khách hàng
│   │   ├── donHang.json                   ← 650 đơn hàng
│   │   ├── ghiChuChamSoc.json             ← 160 ghi chú chăm sóc
│   │   ├── nhanVien.json                  ← 8 nhân viên sales
│   │   └── index.ts                       ← Helpers lấy dữ liệu
│   │
│   ├── store/
│   │   ├── cheDoxemStore.ts               ← View Mode state (KHÔNG có auth)
│   │   ├── ghiChuStore.ts                 ← Ghi chú CRUD
│   │   └── locStore.ts                    ← Filter state
│   │
│   ├── hooks/
│   │   └── useDuLieuTheoCheDo.ts          ← Hook filter data theo chế độ xem
│   │
│   ├── utils/
│   │   ├── phanLoai.ts                    ← Segmentation engine
│   │   ├── nhiemVuChamSoc.ts              ← Care task engine
│   │   ├── dinhDang.ts                    ← Tiền VNĐ, ngày VN, số ngày
│   │   └── uuTien.ts                      ← Priority calculation
│   │
│   ├── types/
│   │   └── index.ts                       ← Tất cả TypeScript interfaces
│   │
│   ├── constants/
│   │   └── phanLoai.ts                    ← Thresholds + màu sắc + labels
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css                          ← Tailwind + CSS variables + components
│
├── .eslintrc.json
├── .prettierrc
├── tailwind.config.ts
├── tsconfig.json
├── vite.config.ts
├── vercel.json
└── package.json
```

---

## 3. Tầng Dữ Liệu (JSON Tĩnh)

### 3.1 Nguyên Tắc

```
❌ KHÔNG dùng:   Database (MySQL, PostgreSQL, MongoDB)
❌ KHÔNG dùng:   Backend API (Node.js, Express)
❌ KHÔNG dùng:   Firebase, Supabase
❌ KHÔNG dùng:   localStorage làm nguồn dữ liệu chính

✅ CHỈ dùng:     JSON files trong src/data/
✅ CHỈ dùng:     Zustand (cho mutations trong session — thêm ghi chú)
✅ CHỈ dùng:     Computed values tính từ JSON
```

### 3.2 Luồng Dữ Liệu

```
src/data/khachHang.json + donHang.json
         │
         ▼
src/data/index.ts
   ├─ layTatCaKhachHang()
   ├─ layDonHangCuaKhach(id)
   ├─ soKhachCuaNhanVien(maNhanVien)
   └─ tinhToanChiSo(danhSach)
         │
         ▼
cheDoxemStore  ←── ViewModeSwitcher
         │
         ▼
useDuLieuTheoCheDo()     ← filter theo chế độ xem
         │
         ▼
React Components          ← hiển thị dữ liệu
         │
         ▼
Zustand ghiChuStore       ← chỉ cho mutations (thêm ghi chú)
```

### 3.3 `src/data/index.ts`

```typescript
import khachHangRaw from './khachHang.json'
import donHangRaw from './donHang.json'
import ghiChuRaw from './ghiChuChamSoc.json'
import nhanVienRaw from './nhanVien.json'
import type { KhachHang, DonHang, GhiChuChamSoc, NhanVien } from '@/types'

export const danhSachNhanVien: NhanVien[] = nhanVienRaw

export function layTatCaKhachHang(): KhachHang[] {
  return khachHangRaw as KhachHang[]
}

export function layDonHangCuaKhach(maKhachHang: string): DonHang[] {
  return (donHangRaw as DonHang[]).filter(dh => dh.khachHangId === maKhachHang)
}

export function layGhiChuMacDinh(): GhiChuChamSoc[] {
  return ghiChuRaw as GhiChuChamSoc[]
}

export function soKhachCuaNhanVien(maNhanVien: string): number {
  return (khachHangRaw as KhachHang[]).filter(k => k.maNhanVien === maNhanVien).length
}
```

### 3.4 Helpers Định Dạng Tiếng Việt

```typescript
// src/utils/dinhDang.ts

export function dinhDangTien(so: number): string {
  if (so >= 1_000_000_000) return `${(so / 1_000_000_000).toFixed(1).replace('.0', '')} tỷ`
  if (so >= 1_000_000)     return `${(so / 1_000_000).toFixed(1).replace('.0', '')} triệu`
  if (so >= 1_000)         return `${(so / 1_000).toFixed(0)}k`
  return so.toLocaleString('vi-VN') + 'đ'
}

export function dinhDangNgay(ngay: string): string {
  return new Date(ngay).toLocaleDateString('vi-VN', {
    day: '2-digit', month: '2-digit', year: 'numeric'
  })
}

export function dinhDangSoNgay(soNgay: number): string {
  if (soNgay === 0)   return 'Hôm nay'
  if (soNgay === 1)   return 'Hôm qua'
  if (soNgay < 7)     return `${soNgay} ngày trước`
  if (soNgay < 30)    return `${Math.floor(soNgay / 7)} tuần trước`
  if (soNgay < 365)   return `${Math.floor(soNgay / 30)} tháng trước`
  return `${Math.floor(soNgay / 365)} năm trước`
}

export function dinhDangSoNgayDayDu(soNgay: number): string {
  return `${soNgay} ngày`
}
```

---

## 4. Quản Lý State — View Mode

### 4.1 `cheDoxemStore.ts` — Store Trung Tâm

> Đây là store quan trọng nhất. **Không có auth, không có login.**
> Toàn bộ logic phân quyền dữ liệu dựa vào store này.

```typescript
// src/store/cheDoxemStore.ts
import { create } from 'zustand'
import type { NhanVien } from '@/types'

type CheDo = 'quan-ly' | 'nhan-vien'

interface CheDoxemStore {
  cheDo: CheDo
  nhanVienDuocChon: NhanVien | null  // null khi cheDo = 'quan-ly'

  chuyenSangQuanLy: () => void
  chuyenSangNhanVien: (nhanVien: NhanVien) => void

  laQuanLy: () => boolean
  laNhanVien: () => boolean
  tenHienThi: () => string
}

export const useCheDoxemStore = create<CheDoxemStore>((set, get) => ({
  cheDo: 'quan-ly',           // Mặc định: Quản Lý khi mở app
  nhanVienDuocChon: null,

  chuyenSangQuanLy: () => set({
    cheDo: 'quan-ly',
    nhanVienDuocChon: null,
  }),

  chuyenSangNhanVien: (nhanVien) => set({
    cheDo: 'nhan-vien',
    nhanVienDuocChon: nhanVien,
  }),

  laQuanLy: () => get().cheDo === 'quan-ly',
  laNhanVien: () => get().cheDo === 'nhan-vien',

  tenHienThi: () => {
    const { cheDo, nhanVienDuocChon } = get()
    if (cheDo === 'quan-ly') return 'Quản Lý'
    return nhanVienDuocChon?.ten ?? 'Nhân Viên'
  },
}))
```

### 4.2 `ghiChuStore.ts`

```typescript
// src/store/ghiChuStore.ts
import { create } from 'zustand'
import { layGhiChuMacDinh } from '@/data'
import type { GhiChuChamSoc, TrangThaiGhiChu } from '@/types'

interface GhiChuStore {
  danhSachGhiChu: GhiChuChamSoc[]
  themGhiChu: (ghiChu: Omit<GhiChuChamSoc, 'id'>) => void
  capNhatTrangThai: (id: string, trangThai: TrangThaiGhiChu) => void
  layGhiChuCuaKhach: (maKhachHang: string) => GhiChuChamSoc[]
}

export const useGhiChuStore = create<GhiChuStore>((set, get) => ({
  danhSachGhiChu: layGhiChuMacDinh(),  // Khởi tạo từ JSON

  themGhiChu: (ghiChu) => set(state => ({
    danhSachGhiChu: [
      { ...ghiChu, id: `GC${Date.now()}` },
      ...state.danhSachGhiChu,
    ],
  })),

  capNhatTrangThai: (id, trangThai) => set(state => ({
    danhSachGhiChu: state.danhSachGhiChu.map(gc =>
      gc.id === id ? { ...gc, trangThai } : gc
    ),
  })),

  layGhiChuCuaKhach: (maKhachHang) =>
    get().danhSachGhiChu
      .filter(gc => gc.khachHangId === maKhachHang)
      .sort((a, b) => new Date(b.thoiGian).getTime() - new Date(a.thoiGian).getTime()),
}))
```

### 4.3 `locStore.ts`

```typescript
// src/store/locStore.ts
import { create } from 'zustand'
import type { NhomKhach, MucUuTien } from '@/types'

type LoaiLocNgay = 'tat-ca' | 'duoi-30' | '30-60' | '60-90' | 'tren-90'

interface LocStore {
  nhomKhach: NhomKhach | 'tat-ca'
  nhanVien: string | 'tat-ca'
  soNgayChuaMua: LoaiLocNgay
  mucUuTien: MucUuTien | 'tat-ca'
  tuKhoa: string

  datLoc: <K extends keyof Omit<LocStore, 'datLoc' | 'xoaLoc'>>(
    truong: K, giaTri: LocStore[K]
  ) => void
  xoaLoc: () => void
  coLocDangAp: () => boolean
}

export const useLocStore = create<LocStore>((set, get) => ({
  nhomKhach: 'tat-ca',
  nhanVien: 'tat-ca',
  soNgayChuaMua: 'tat-ca',
  mucUuTien: 'tat-ca',
  tuKhoa: '',

  datLoc: (truong, giaTri) => set({ [truong]: giaTri }),

  xoaLoc: () => set({
    nhomKhach: 'tat-ca',
    nhanVien: 'tat-ca',
    soNgayChuaMua: 'tat-ca',
    mucUuTien: 'tat-ca',
    tuKhoa: '',
  }),

  coLocDangAp: () => {
    const { nhomKhach, nhanVien, soNgayChuaMua, mucUuTien, tuKhoa } = get()
    return nhomKhach !== 'tat-ca' || nhanVien !== 'tat-ca' ||
           soNgayChuaMua !== 'tat-ca' || mucUuTien !== 'tat-ca' || tuKhoa !== ''
  },
}))
```

### 4.4 `useDuLieuTheoCheDo.ts`

```typescript
// src/hooks/useDuLieuTheoCheDo.ts
import { useMemo } from 'react'
import { useCheDoxemStore } from '@/store/cheDoxemStore'
import { layTatCaKhachHang } from '@/data'

export function useDuLieuTheoCheDo() {
  const { cheDo, nhanVienDuocChon } = useCheDoxemStore()
  const tatCaKhach = useMemo(() => layTatCaKhachHang(), [])

  const khachHienThi = useMemo(() => {
    if (cheDo === 'quan-ly') return tatCaKhach
    return tatCaKhach.filter(k => k.maNhanVien === nhanVienDuocChon?.id)
  }, [cheDo, nhanVienDuocChon, tatCaKhach])

  return {
    khachHienThi,
    laQuanLy: cheDo === 'quan-ly',
    tongSo: khachHienThi.length,
  }
}
```

---

## 5. Kiến Trúc Routing

```typescript
// src/App.tsx — KHÔNG có route đăng nhập
import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'

const TongQuan         = lazy(() => import('@/pages/TongQuan'))
const KhachHang        = lazy(() => import('@/pages/KhachHang'))
const DanhSachChamSoc  = lazy(() => import('@/pages/DanhSachChamSoc'))
const HoSoKhachHang    = lazy(() => import('@/pages/HoSoKhachHang'))

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={
        <div className="flex items-center justify-center h-screen bg-ivory-100">
          <div className="text-primary-600 text-sm">Đang tải...</div>
        </div>
      }>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Navigate to="/tong-quan" replace />} />
            <Route path="tong-quan"             element={<TongQuan />} />
            <Route path="khach-hang"            element={<KhachHang />} />
            <Route path="cham-soc-khach-hang"   element={<DanhSachChamSoc />} />
            <Route path="khach-hang/:id"         element={<HoSoKhachHang />} />
          </Route>
          {/* ❌ KHÔNG CÓ: /dang-nhap, /auth, /login */}
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
```

---

## 6. Kiến Trúc Component

### 6.1 `AppLayout.tsx`

```typescript
// src/components/layout/AppLayout.tsx
import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { ThanhBen } from './ThanhBen'

export function AppLayout() {
  return (
    <div className="flex min-h-screen bg-ivory-100">
      <ThanhBen />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
        <PrototypeBanner />
      </div>
    </div>
  )
}
```

### 6.2 `Header.tsx`

```typescript
// src/components/layout/Header.tsx
// className="sticky top-0 z-50 bg-white border-b border-ivory-300
//            shadow-[0_1px_3px_rgba(26,92,69,0.08)]"
//
// Layout 3 vùng:
//   Trái:   Logo "🏪 CRM Chăm Sóc Khách Hàng" — text-primary-600 font-bold
//   Giữa:   <ViewModeSwitcher />
//   Phải:   Badge "🔬 Prototype Demo" — bg-gold-50 border-yellow-300 text-yellow-700
```

### 6.3 `ViewModeSwitcher.tsx`

```typescript
// src/components/view-mode/ViewModeSwitcher.tsx
// Dropdown chọn chế độ xem — KHÔNG có form đăng nhập
//
// Trigger button:
//   Quản Lý:    bg-primary-600 text-white border-primary-600 hover:bg-primary-500
//   Nhân Viên:  bg-primary-50 text-primary-600 border-primary-200 hover:bg-primary-100
//
// Dropdown items:
//   [👔 Quản Lý — Xem toàn bộ công ty]
//   ─── NHÂN VIÊN ───
//   [👤 Nguyễn Thị Minh — 25 khách]
//   [👤 Trần Văn Hùng — 23 khách]
//   ... (8 nhân viên)
//
// Khi chọn → gọi chuyenSangQuanLy() hoặc chuyenSangNhanVien(nv)
// Toàn app cập nhật ngay, không reload
```

### 6.4 `ThanhBen.tsx`

```typescript
// src/components/layout/ThanhBen.tsx
// Menu thay đổi theo cheDo từ useCheDoxemStore()
//
// Chế độ Quản Lý:
//   📊 Tổng Quan
//   👥 Khách Hàng
//   ✅ Chăm Sóc Khách Hàng
//   📈 Báo Cáo Nhân Viên
//
// Chế độ Nhân Viên:
//   📊 Tổng Quan
//   👤 Khách Của Tôi
//   ✅ Nhiệm Vụ Hôm Nay
//
// Sidebar: bg-ivory-100 border-r border-ivory-300
// Item active: bg-primary-600 text-white
// Item hover:  bg-primary-50 text-primary-600
```

### 6.5 `TheChiSo.tsx`

```typescript
// src/components/tong-quan/TheChiSo.tsx
interface TheChiSoProps {
  tieuDe: string
  giaTri: number | string
  moTa?: string
  icon: LucideIcon
  loai: 'tong' | 'vip' | 'khong-hd' | 'cham-soc'
  onClick?: () => void
}
// Dùng MAU_THE_CHI_SO[loai] từ constants để lấy màu bg, border, icon
// Khi có onClick: cursor-pointer, hover shadow-card-hover
```

### 6.6 `BangChamSoc.tsx`

```typescript
// src/components/bang/BangChamSoc.tsx
// Props: danhSach: NhiemVuChamSoc[], laQuanLy: boolean
//
// Cột: Tên KH + SĐT | Nhóm (badge) | Lần Mua Cuối | Tổng Chi Tiêu | Số Ngày | Ưu Tiên | NV (*) | Thao Tác
// (*) Cột NV chỉ hiện khi laQuanLy = true
//
// Sortable: click header → sort tăng/giảm
// Row hover: bg-primary-50
// Số ngày vượt ngưỡng: text-red-600 font-semibold
// Tổng chi tiêu: text-primary-600 font-medium
```

### 6.7 `ModalThemGhiChu.tsx`

```typescript
// src/components/modal/ModalThemGhiChu.tsx
interface ModalThemGhiChuProps {
  maKhachHang: string
  tenKhachHang: string
  maNhanVien: string
  tenNhanVien: string
  onDong: () => void
}
// Form: Textarea nội dung + Select trạng thái + DatePicker ngày hẹn (tuỳ chọn)
// Khi lưu: gọi useGhiChuStore().themGhiChu() → đóng modal → hiển thị ngay
```

---

## 7. Bộ Máy Phân Loại Khách Hàng

### 7.1 Hằng Số Ngưỡng

```typescript
// src/constants/phanLoai.ts
export const NGUONG_PHAN_LOAI = {
  VIP: {
    chiTieuToiThieu: 20_000_000,   // 20 triệu VNĐ
    soDonToiThieu:   5,
  },
  THAN_THIET: {
    soDonToiThieu:   3,
    chiTieuToiThieu: 5_000_000,    // 5 triệu VNĐ
  },
  TIEM_NANG: {
    soDonToiDa:      1,
    chiTieuToiThieu: 5_000_000,
  },
  MOT_LAN: {
    soDonToiDa:      1,
    chiTieuToiDa:    5_000_000,
  },
  KHONG_HOAT_DONG: {
    soNgayChuaMua: 90,
  },
  DA_MAT: {
    soNgayChuaMua: 365,
  },
} as const
```

### 7.2 Hàm Phân Loại

```typescript
// src/utils/phanLoai.ts
import { NGUONG_PHAN_LOAI } from '@/constants/phanLoai'
import type { NhomKhach } from '@/types'

interface ChiSoPhanLoai {
  tongChiTieu: number
  soLanMua: number
  soNgayKhongMua: number
}

export function phanLoaiKhach(chiSo: ChiSoPhanLoai): NhomKhach {
  const { tongChiTieu: tct, soLanMua: slm, soNgayKhongMua: snkm } = chiSo

  // Thứ tự ưu tiên từ cao → thấp
  if (snkm > NGUONG_PHAN_LOAI.DA_MAT.soNgayChuaMua)
    return 'da-mat'

  if (snkm > NGUONG_PHAN_LOAI.KHONG_HOAT_DONG.soNgayChuaMua)
    return 'khong-hoat-dong'

  if (tct >= NGUONG_PHAN_LOAI.VIP.chiTieuToiThieu ||
      slm >= NGUONG_PHAN_LOAI.VIP.soDonToiThieu)
    return 'vip'

  if (slm >= NGUONG_PHAN_LOAI.THAN_THIET.soDonToiThieu &&
      tct >= NGUONG_PHAN_LOAI.THAN_THIET.chiTieuToiThieu)
    return 'than-thiet'

  if (slm <= NGUONG_PHAN_LOAI.TIEM_NANG.soDonToiDa &&
      tct >= NGUONG_PHAN_LOAI.TIEM_NANG.chiTieuToiThieu)
    return 'tiem-nang'

  return 'mot-lan'
}
```

### 7.3 Bộ Máy Ưu Tiên

```typescript
// src/utils/uuTien.ts
import type { NhomKhach, MucUuTien } from '@/types'

export function tinhUuTien(nhom: NhomKhach, soNgay: number): MucUuTien {
  if (nhom === 'vip'       && soNgay > 60)  return 'CAO'
  if (nhom === 'than-thiet' && soNgay > 60)  return 'CAO'
  if (nhom === 'tiem-nang'  && soNgay > 14)  return 'CAO'
  if (nhom === 'khong-hoat-dong')            return 'TRUNG_BINH'
  if (nhom === 'mot-lan'    && soNgay > 30)  return 'TRUNG_BINH'
  if (nhom === 'da-mat')                     return 'THAP'
  return 'THAP'
}
```

---

## 8. Bộ Máy Nhiệm Vụ Chăm Sóc

```typescript
// src/utils/nhiemVuChamSoc.ts
import type { KhachHang, NhiemVuChamSoc, NhomKhach, MucUuTien } from '@/types'

interface QuyTacTheoDoi {
  kichHoatSauNgay: number
  mucUuTien: MucUuTien
}

const QUY_TAC_THEO_DOI: Record<NhomKhach, QuyTacTheoDoi> = {
  'vip':              { kichHoatSauNgay: 30,  mucUuTien: 'CAO' },
  'than-thiet':       { kichHoatSauNgay: 45,  mucUuTien: 'CAO' },
  'tiem-nang':        { kichHoatSauNgay: 14,  mucUuTien: 'CAO' },
  'mot-lan':          { kichHoatSauNgay: 30,  mucUuTien: 'TRUNG_BINH' },
  'khong-hoat-dong':  { kichHoatSauNgay: 0,   mucUuTien: 'TRUNG_BINH' },  // Ngay lập tức
  'da-mat':           { kichHoatSauNgay: 180, mucUuTien: 'THAP' },
}

const THU_TU_UU_TIEN: Record<MucUuTien, number> = { CAO: 0, TRUNG_BINH: 1, THAP: 2 }

export function canTheoDoi(khach: KhachHang): boolean {
  const quyTac = QUY_TAC_THEO_DOI[khach.nhom]
  return khach.soNgayKhongMua >= quyTac.kichHoatSauNgay
}

export function taoNhiemVuChamSoc(danhSachKhach: KhachHang[]): NhiemVuChamSoc[] {
  return danhSachKhach
    .filter(canTheoDoi)
    .map(khach => ({
      id:                    `NV-${khach.id}-${Date.now()}`,
      maKhachHang:           khach.id,
      tenKhachHang:          khach.ten,
      soDienThoai:           khach.soDienThoai,
      nhomKhach:             khach.nhom,
      mucUuTien:             tinhUuTien(khach.nhom, khach.soNgayKhongMua),
      nhanVienPhuTrach:      khach.tenNhanVien,
      maNhanVien:            khach.maNhanVien,
      soNgayKhongMua:        khach.soNgayKhongMua,
      tongChiTieu:           khach.tongChiTieu,
      ngayMuaCuoi:           khach.ngayMuaCuoi,
    }))
    .sort((a, b) => {
      const uuTienDiff = THU_TU_UU_TIEN[a.mucUuTien] - THU_TU_UU_TIEN[b.mucUuTien]
      if (uuTienDiff !== 0) return uuTienDiff
      return b.soNgayKhongMua - a.soNgayKhongMua  // Lâu hơn lên trên
    })
}
```

---

## 9. Hệ Thống Thiết Kế UI — Màu Sắc & Typography

> **Bộ màu: Option A — Hoàng Kim Ngọc Bích**
> Emerald `#1A5C45` (màu chủ đạo) + Gold `#B8860B` (accent VIP)
> Lấy cảm hứng từ **vàng 18K + ngọc bích** — 2 chất liệu phổ biến nhất ngành trang sức VN

### 9.1 `tailwind.config.ts`

```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // ── Primary: Emerald (Ngọc Bích) ─────────────────────
        primary: {
          50:  '#F0FAF5',  // Nền hover nhẹ, nền badge Thân Thiết
          100: '#D6F0E5',
          200: '#AEDECB',
          300: '#7DC4A8',
          400: '#4DA383',
          500: '#2D8A6B',  // Jade — hover nút chính
          600: '#1A5C45',  // Emerald Deep — PRIMARY CHÍNH
          700: '#144A37',  // Active / pressed state
          800: '#0F3829',
          900: '#0A261C',
        },

        // ── Secondary: Gold (Hoàng Kim) ───────────────────────
        gold: {
          50:  '#FDFAEE',  // Nền badge VIP, nền thẻ VIP
          100: '#FAF0C8',  // Nền thẻ Dashboard VIP
          200: '#F5DC88',
          300: '#EFC84A',
          400: '#D4A017',
          500: '#B8860B',  // Gold Warm — GOLD CHÍNH
          600: '#9A6F09',  // Hover gold
          700: '#7A5807',
          800: '#5A4105',
          900: '#3A2A03',
        },

        // ── Nền & Surface ─────────────────────────────────────
        ivory: {
          50:  '#FEFDFB',
          100: '#FAF7F2',  // Background trang chính ← DÙNG CHO BODY
          200: '#F0EAE0',
          300: '#E8E0D5',  // Border card, divider ← DÙNG CHO BORDER
          400: '#D5C9BC',
        },
      },

      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },

      boxShadow: {
        // Shadow tông emerald — cảm giác branded
        'card':       '0 1px 3px rgba(26,92,69,0.08), 0 1px 2px rgba(26,92,69,0.06)',
        'card-hover': '0 4px 12px rgba(26,92,69,0.12), 0 2px 4px rgba(26,92,69,0.08)',
        'gold':       '0 2px 8px rgba(184,134,11,0.20)',
      },

      backgroundImage: {
        'emerald-gradient': 'linear-gradient(135deg, #1A5C45 0%, #2D8A6B 100%)',
        'gold-gradient':    'linear-gradient(135deg, #B8860B 0%, #D4A017 100%)',
      },
    },
  },
  plugins: [],
}

export default config
```

### 9.2 `src/index.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --color-primary:        #1A5C45;
    --color-primary-hover:  #2D8A6B;
    --color-primary-light:  #F0FAF5;
    --color-gold:           #B8860B;
    --color-gold-light:     #FDFAEE;
    --color-background:     #FAF7F2;
    --color-surface:        #FFFFFF;
    --color-border:         #E8E0D5;
    --color-text-primary:   #1C1C1E;
    --color-text-secondary: #6B7280;
    --color-text-muted:     #9CA3AF;
    --color-success:        #1A5C45;
    --color-warning:        #D97706;
    --color-danger:         #B91C1C;
  }

  body {
    background-color: var(--color-background);
    color: var(--color-text-primary);
    font-family: 'Inter', system-ui, sans-serif;
  }

  ::-webkit-scrollbar        { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track  { background: #F0FAF5; }
  ::-webkit-scrollbar-thumb  { background: #A7D9C5; border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: #1A5C45; }
}

@layer components {
  .btn-primary {
    @apply bg-primary-600 text-white hover:bg-primary-500
           active:bg-primary-700 transition-colors
           rounded-lg px-4 py-2 text-sm font-medium;
  }

  .btn-secondary {
    @apply border border-ivory-300 text-primary-600
           hover:bg-primary-50 hover:border-primary-600
           transition-colors rounded-lg px-4 py-2 text-sm font-medium;
  }

  .card {
    @apply bg-white rounded-xl border border-ivory-300
           shadow-card hover:shadow-card-hover transition-shadow;
  }

  .badge-vip {
    @apply bg-gold-50 text-yellow-700 border border-yellow-300
           rounded-full px-2.5 py-0.5 text-xs font-medium;
  }

  .badge-loyal {
    @apply bg-primary-50 text-primary-600 border border-primary-200
           rounded-full px-2.5 py-0.5 text-xs font-medium;
  }

  .text-money {
    @apply text-primary-600 font-medium;
  }

  .text-days-danger {
    @apply text-red-600 font-semibold;
  }
}
```

### 9.3 `src/constants/phanLoai.ts` — Labels & Màu Sắc Đầy Đủ

```typescript
import type { NhomKhach, MucUuTien, TrangThaiGhiChu } from '@/types'

// ── Ngưỡng phân loại ──────────────────────────────────────────
export const NGUONG_PHAN_LOAI = {
  VIP:             { chiTieuToiThieu: 20_000_000, soDonToiThieu: 5 },
  THAN_THIET:      { soDonToiThieu: 3, chiTieuToiThieu: 5_000_000 },
  TIEM_NANG:       { soDonToiDa: 1, chiTieuToiThieu: 5_000_000 },
  MOT_LAN:         { soDonToiDa: 1, chiTieuToiDa: 5_000_000 },
  KHONG_HOAT_DONG: { soNgayChuaMua: 90 },
  DA_MAT:          { soNgayChuaMua: 365 },
} as const

// ── Labels tiếng Việt ─────────────────────────────────────────
export const NHAN_NHOM: Record<NhomKhach, string> = {
  'vip':             '👑 VIP',
  'than-thiet':      '💎 Thân Thiết',
  'tiem-nang':       '🌟 Tiềm Năng',
  'mot-lan':         '🛍️ Mua Một Lần',
  'khong-hoat-dong': '😴 Không Hoạt Động',
  'da-mat':          '❌ Đã Mất',
}

// ── Tailwind classes Badge nhóm ───────────────────────────────
export const MAU_NHOM: Record<NhomKhach, string> = {
  'vip':             'bg-yellow-50 text-yellow-700 border border-yellow-300',
  'than-thiet':      'bg-emerald-50 text-emerald-700 border border-emerald-300',
  'tiem-nang':       'bg-teal-50 text-teal-700 border border-teal-300',
  'mot-lan':         'bg-gray-100 text-gray-600 border border-gray-300',
  'khong-hoat-dong': 'bg-amber-50 text-amber-700 border border-amber-300',
  'da-mat':          'bg-rose-50 text-rose-700 border border-rose-300',
}

// ── Dot indicator (timeline, sidebar) ────────────────────────
export const MAU_DOT_NHOM: Record<NhomKhach, string> = {
  'vip':             'bg-yellow-500',
  'than-thiet':      'bg-emerald-600',
  'tiem-nang':       'bg-teal-500',
  'mot-lan':         'bg-gray-400',
  'khong-hoat-dong': 'bg-amber-500',
  'da-mat':          'bg-rose-700',
}

// ── Progress bar (PhanBoNhomKhach) ───────────────────────────
export const MAU_PROGRESS_NHOM: Record<NhomKhach, string> = {
  'vip':             'bg-yellow-500',
  'than-thiet':      'bg-emerald-600',
  'tiem-nang':       'bg-teal-500',
  'mot-lan':         'bg-gray-400',
  'khong-hoat-dong': 'bg-amber-500',
  'da-mat':          'bg-rose-600',
}

// ── Labels & màu mức ưu tiên ─────────────────────────────────
export const NHAN_UU_TIEN: Record<MucUuTien, string> = {
  'CAO':        '🔴 Cao',
  'TRUNG_BINH': '🟡 Trung Bình',
  'THAP':       '🔵 Thấp',
}

export const MAU_UU_TIEN: Record<MucUuTien, string> = {
  'CAO':        'bg-red-50 text-red-700 border border-red-200',
  'TRUNG_BINH': 'bg-amber-50 text-amber-700 border border-amber-200',
  'THAP':       'bg-slate-100 text-slate-500 border border-slate-200',
}

// ── Labels & màu trạng thái ghi chú ─────────────────────────
export const NHAN_TRANG_THAI: Record<TrangThaiGhiChu, string> = {
  'DA_LIEN_HE': '✅ Đã Liên Hệ',
  'DA_HEN':     '📅 Đã Hẹn',
  'CHO_XU_LY':  '⏳ Chờ Xử Lý',
}

export const MAU_TRANG_THAI: Record<TrangThaiGhiChu, string> = {
  'DA_LIEN_HE': 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  'DA_HEN':     'bg-violet-50 text-violet-700 border border-violet-200',
  'CHO_XU_LY':  'bg-amber-50 text-amber-700 border border-amber-200',
}

// ── Màu thẻ chỉ số Dashboard ─────────────────────────────────
export const MAU_THE_CHI_SO = {
  tong:      { icon: 'text-primary-600', bg: 'bg-white',      border: 'border-ivory-300' },
  vip:       { icon: 'text-yellow-600',  bg: 'bg-gold-50',    border: 'border-yellow-200' },
  'khong-hd':{ icon: 'text-amber-600',   bg: 'bg-amber-50',   border: 'border-amber-200' },
  'cham-soc':{ icon: 'text-primary-600', bg: 'bg-primary-50', border: 'border-primary-200' },
} as const

// ── Màu nút ViewModeSwitcher ──────────────────────────────────
export const MAU_VIEW_MODE = {
  'quan-ly':   'bg-primary-600 text-white border-primary-600 hover:bg-primary-500',
  'nhan-vien': 'bg-primary-50 text-primary-600 border-primary-200 hover:bg-primary-100',
} as const
```

### 9.4 Typography

| Phần tử | Class Tailwind | Màu |
|---|---|---|
| Tiêu đề trang | `text-2xl font-bold` | `text-gray-900` |
| Tiêu đề phần | `text-lg font-semibold` | `text-gray-800` |
| Giá trị thẻ chỉ số | `text-3xl font-bold` | `text-gray-900` |
| Đầu cột bảng | `text-xs font-medium uppercase tracking-wide` | `text-gray-500` |
| Nội dung bảng | `text-sm` | `text-gray-700` |
| Tên khách hàng | `text-sm font-semibold` | `text-gray-900` |
| Số tiền | `text-sm font-medium` | `text-primary-600` |
| Số ngày (nguy hiểm) | `text-sm font-semibold` | `text-red-600` |
| Mô tả phụ | `text-xs` | `text-gray-400` |
| Tổng chi tiêu VIP | `text-2xl font-bold` | `text-gold-500` |

### 9.5 Màu Cụ Thể Từng Component

**Header:**
```
wrapper:          sticky top-0 z-50 bg-white border-b border-ivory-300 h-16
                  shadow-[0_1px_3px_rgba(26,92,69,0.08)]
logo text:        text-lg font-bold text-primary-600
prototype badge:  bg-gold-50 border border-yellow-300 text-yellow-700 text-xs px-3 py-1 rounded-full
```

**Sidebar:**
```
wrapper:    w-64 bg-ivory-100 border-r border-ivory-300 min-h-screen p-4
item bình:  text-sm text-gray-600 hover:bg-primary-50 hover:text-primary-600 rounded-lg px-3 py-2.5
item active:text-sm bg-primary-600 text-white font-medium rounded-lg px-3 py-2.5
icon bình:  h-4 w-4 text-gray-400 group-hover:text-primary-600
icon active:h-4 w-4 text-white
```

**Bảng chăm sóc:**
```
wrapper:      bg-white rounded-xl border border-ivory-300 shadow-card overflow-hidden
header row:   bg-ivory-100 border-b border-ivory-300
header cell:  text-xs font-medium text-gray-500 uppercase tracking-wide px-4 py-3
body row:     border-b border-ivory-200 hover:bg-primary-50 transition-colors
số ngày OK:   text-sm text-gray-700
số ngày ❗:   text-sm font-semibold text-red-600
tổng chi tiêu:text-sm font-medium text-primary-600
nút Xem:      text-xs text-primary-600 hover:underline font-medium
```

**Header hồ sơ khách hàng:**
```
wrapper:          bg-emerald-gradient text-white p-6 rounded-xl mb-6
tên khách:        text-2xl font-bold text-white
tổng chi tiêu:    text-2xl font-bold text-gold-500 (trong thẻ trắng bên dưới)
```

**Timeline ghi chú:**
```
dot Đã Liên Hệ:  w-3 h-3 rounded-full bg-emerald-600 ring-2 ring-emerald-100
dot Đã Hẹn:      w-3 h-3 rounded-full bg-violet-600 ring-2 ring-violet-100
dot Chờ Xử Lý:   w-3 h-3 rounded-full bg-amber-500 ring-2 ring-amber-100
```

**Action bar (sticky bottom hồ sơ):**
```
sticky bottom-0 bg-white border-t border-ivory-300
shadow-[0_-2px_8px_rgba(26,92,69,0.08)] p-4 flex gap-3
```

**Modal:**
```
overlay:    fixed inset-0 bg-black/40 backdrop-blur-sm z-50
container:  bg-white rounded-2xl shadow-xl border border-ivory-300 max-w-md w-full p-6
title:      text-lg font-semibold text-gray-900
textarea:   border border-ivory-300 rounded-lg focus:ring-2 focus:ring-primary-500
```

**Prototype Banner (sticky bottom):**
```
fixed bottom-0 left-0 right-0 z-40
bg-gold-50 border-t border-yellow-200 px-4 py-2
text: text-xs text-yellow-700 font-medium
"🔬 Prototype Demo · Dữ liệu mô phỏng từ KiotViet · Không kết nối database"
```

---

## 10. Đặc Tả Dữ Liệu Giả (Mock Data)

### 10.1 Khối Lượng Dữ Liệu

| Thực thể | Số lượng | Mục đích |
|---|---|---|
| Khách hàng | **200 + 10 đặc biệt** | Demo đủ mọi bộ lọc |
| Đơn hàng | **650+** | Trung bình 3 đơn/khách |
| Ghi chú chăm sóc | **160+** | Timeline trông thực tế |
| Nhân viên sales | **8** | Phân bổ khách đều |

### 10.2 Phân Bổ Nhóm Thực Tế

| Nhóm | Số lượng | % |
|---|---|---|
| VIP | 10 | 5% |
| Thân Thiết | 30 | 15% |
| Tiềm Năng | 40 | 20% |
| Mua Một Lần | 50 | 25% |
| Không Hoạt Động | 40 | 20% |
| Đã Mất | 30 | 15% |
| **Tổng** | **200** | **100%** |

### 10.3 Danh Sách Nhân Viên

```json
[
  { "id": "NV01", "ten": "Nguyễn Thị Minh" },
  { "id": "NV02", "ten": "Trần Văn Hùng"   },
  { "id": "NV03", "ten": "Lê Thị Lan"       },
  { "id": "NV04", "ten": "Phạm Quốc Bảo"   },
  { "id": "NV05", "ten": "Võ Thị Hương"    },
  { "id": "NV06", "ten": "Đặng Minh Tuấn"  },
  { "id": "NV07", "ten": "Bùi Thị Thu"     },
  { "id": "NV08", "ten": "Hoàng Văn Nam"   }
]
```

### 10.4 Schema `khachHang.json`

```json
{
  "id": "KH001",
  "ten": "Nguyễn Thị Lan",
  "soDienThoai": "0909123456",
  "email": "lan.nguyen@gmail.com",
  "diaChi": "Q.1, TP.HCM",
  "ngaySinh": "1985-04-12",
  "gioiTinh": "Nu",
  "ngayDangKy": "2022-03-15",
  "nhom": "vip",
  "tongChiTieu": 45800000,
  "soLanMua": 12,
  "ngayMuaCuoi": "2025-11-20",
  "soNgayKhongMua": 112,
  "maNhanVien": "NV01",
  "tenNhanVien": "Nguyễn Thị Minh",
  "nguonKhach": "gioi-thieu",
  "ghiChuNhanh": "Thích vàng 18K, dị ứng bạc"
}
```

### 10.5 Schema `donHang.json`

```json
{
  "id": "DH0001",
  "khachHangId": "KH001",
  "ngayMua": "2025-11-20",
  "sanPham": [
    {
      "ten": "Nhẫn Vàng 18K Kim Cương",
      "loai": "nhan",
      "chatLieu": "vang-18k",
      "soLuong": 1,
      "donGia": 18500000
    }
  ],
  "tongTien": 18500000,
  "trangThai": "hoan-thanh",
  "phuongThucThanhToan": "chuyen-khoan",
  "ghiChu": null
}
```

### 10.6 Schema `ghiChuChamSoc.json`

```json
{
  "id": "GC001",
  "khachHangId": "KH001",
  "nhanVienId": "NV01",
  "thoiGian": "2025-12-10T14:30:00",
  "loai": "goi-dien",
  "noiDung": "Đã gọi điện hỏi thăm sau mua nhẫn cưới, KH hài lòng, hẹn xem bộ sưu tập mới T1/2026",
  "trangThai": "DA_HEN",
  "ngayHen": "2026-01-15",
  "mucUuTien": "CAO",
  "tags": ["vip-care", "upsell"]
}
```

---

## 11. Prompt Tạo Dữ Liệu Giả Bằng AI

### Prompt 1 — Sinh `khachHang.json` (200 khách)

```
Hãy tạo một mảng JSON gồm 200 đối tượng khách hàng cho một cửa hàng trang sức & đá quý Việt Nam.

Mỗi đối tượng có cấu trúc:
{
  "id": "KH001",
  "ten": "Nguyễn Thị Lan",
  "soDienThoai": "0901234567",
  "email": "lan.nguyen@gmail.com",       // null với 30% khách
  "diaChi": "Q.1, TP.HCM",
  "ngaySinh": "1985-04-12",             // null với 40% khách
  "gioiTinh": "Nu",                     // "Nu" hoặc "Nam"
  "ngayDangKy": "2022-03-15",
  "nhom": "vip",
  "tongChiTieu": 45800000,
  "soLanMua": 12,
  "ngayMuaCuoi": "2025-11-20",
  "soNgayKhongMua": 112,               // tính từ ngayMuaCuoi đến 2026-03-12
  "maNhanVien": "NV01",
  "tenNhanVien": "Nguyễn Thị Minh",
  "nguonKhach": "gioi-thieu",          // gioi-thieu | facebook | zalo | cua-hang | online
  "ghiChuNhanh": "Thích vàng 18K"      // null với 50% khách
}

Phân bổ nhóm (tổng 200):
- vip: 10 — tongChiTieu 50tr–500tr, soLanMua 15–80
- than-thiet: 30 — tongChiTieu 15tr–50tr, soLanMua 6–15
- tiem-nang: 40 — tongChiTieu 5tr–15tr, soLanMua 2–5
- mot-lan: 50 — tongChiTieu 500k–5tr, soLanMua 1
- khong-hoat-dong: 40 — soNgayKhongMua 91–729
- da-mat: 30 — soNgayKhongMua 365–1095

Nhân viên (phân bổ đều ~25 khách/NV):
NV01 Nguyễn Thị Minh | NV02 Trần Văn Hùng | NV03 Lê Thị Lan | NV04 Phạm Quốc Bảo
NV05 Võ Thị Hương | NV06 Đặng Minh Tuấn | NV07 Bùi Thị Thu | NV08 Hoàng Văn Nam

Họ tên: đa dạng Nguyễn/Võ/Trương/Lý/Trần/Lê/Phạm/Hoàng/Vũ/Đặng/Bùi/Đỗ/Hồ
Địa chỉ: 60% TP.HCM, 20% Hà Nội, 20% tỉnh khác
soNgayKhongMua phải khớp chính xác với ngayMuaCuoi tính đến 2026-03-12

Output: JSON array thuần, không markdown, không comment.
```

---

### Prompt 2 — Sinh `donHang.json` (650 đơn)

```
Tạo mảng JSON gồm 650 đơn hàng trang sức cho cửa hàng Việt Nam.

Cấu trúc mỗi đơn:
{
  "id": "DH0001",
  "khachHangId": "KH023",
  "ngayMua": "2024-08-15",
  "sanPham": [
    {
      "ten": "Nhẫn Vàng 18K Kim Cương",
      "loai": "nhan",                    // nhan|vong|day-chuyen|bong-tai|lac-tay|trang-suc-khac
      "chatLieu": "vang-18k",            // vang-18k|vang-24k|bac-925|da-quy|kim-cuong|ngoc-trai
      "soLuong": 1,
      "donGia": 8500000
    }
  ],
  "tongTien": 8500000,
  "trangThai": "hoan-thanh",             // hoan-thanh(90%)|doi-tra(7%)|cho-xu-ly(3%)
  "phuongThucThanhToan": "chuyen-khoan", // tien-mat|chuyen-khoan|the|tra-gop
  "ghiChu": null                         // null 60%, hoặc lý do mua thực tế
}

Phân bổ đơn hàng:
- VIP (KH001–KH010): 15–30 đơn/khách
- Thân Thiết (KH011–KH040): 6–15 đơn/khách
- Tiềm Năng (KH041–KH080): 2–5 đơn/khách
- Mua Một Lần (KH081–KH130): đúng 1 đơn/khách
- Không HĐ & Đã Mất: 1–3 đơn/khách (đơn cuối phải khớp soNgayKhongMua)

Khoảng giá hợp lý:
- vang-18k: 3tr–50tr | kim-cuong: 15tr–300tr
- ngoc-trai: 2tr–40tr | bac-925: 500k–8tr | da-quy: 1tr–25tr

Tên sản phẩm gợi ý:
Nhẫn Vàng 18K Đính Kim Cương, Vòng Ngọc Bích Thiên Nhiên, Chuỗi Ngọc Trai Akoya,
Bông Tai Vàng 18K, Lắc Tay Bạc 925 Đính Đá, Mặt Dây Phỉ Thúy, Nhẫn Cưới Vàng,
Dây Chuyền Vàng 24K, Vòng Tay Đá Thạch Anh Tím, Chuỗi Trầm Hương 108 Hạt

Output: JSON array thuần, không markdown.
```

---

### Prompt 3 — Sinh `ghiChuChamSoc.json` (160 ghi chú)

```
Tạo mảng JSON gồm 160 ghi chú chăm sóc khách hàng cho cửa hàng trang sức Việt Nam.

Cấu trúc:
{
  "id": "GC001",
  "khachHangId": "KH015",
  "nhanVienId": "NV01",
  "thoiGian": "2025-12-10T14:30:00",
  "loai": "goi-dien",                   // goi-dien|nhan-tin|gap-mat|email
  "noiDung": "Đã gọi điện hỏi thăm...",
  "trangThai": "DA_LIEN_HE",            // DA_LIEN_HE|DA_HEN|CHO_XU_LY
  "ngayHen": "2026-01-15",             // null nếu trangThai != DA_HEN
  "mucUuTien": "CAO",                   // CAO|TRUNG_BINH|THAP
  "tags": ["vip-care"]                  // sinh-nhat|ky-niem|upsell|hoi-tham|khieu-nai|doi-tra|vip-care
}

Phân bổ:
- Tập trung KH001–KH040 (VIP + Thân Thiết): mỗi khách 3–5 ghi chú
- KH041–KH080 (Tiềm Năng): mỗi khách 1–2 ghi chú
- 60% DA_LIEN_HE | 25% DA_HEN | 15% CHO_XU_LY
- Thời gian trải dài 2024-01 → 2026-03

Mẫu nội dung ghi chú đa dạng (dùng làm tham khảo):
- "Gọi điện chúc mừng sinh nhật, KH vui, hỏi về bộ nhẫn vàng mới"
- "Nhắn tin báo có hàng mới về: vòng ngọc bích grade A, KH hẹn cuối tuần ghé xem"
- "KH phản ánh dây chuyền bị đứt sau 1 tháng, đã hẹn đem vào bảo hành"
- "Gọi nhắc bảo dưỡng vòng ngọc 6 tháng, KH xác nhận thứ 3 tới sẽ đem vào"
- "Tư vấn đá phong thủy hợp tuổi Giáp Tý, KH quan tâm thạch anh xanh lá"
- "KH hỏi giá cặp nhẫn cưới, đang so sánh giá, hẹn gọi lại sau 3 ngày"
- "Gửi ảnh bộ sưu tập Tết Ất Tỵ qua Zalo, KH thích mẫu nhẫn vàng hoa mai"
- "KH nhờ tư vấn quà tặng mẹ dịp 8/3, ngân sách 5tr, đề xuất bông tai ngọc trai"

Output: JSON array thuần, không markdown.
```

---

### Prompt 4 — Sinh 10 Khách Đặc Biệt (Demo)

```
Tạo thêm 10 khách hàng đặc biệt cho demo CRM trang sức (id: KH201–KH210).
Dùng cùng cấu trúc JSON với khachHang.json.

Mỗi khách có câu chuyện rõ ràng để highlight tính năng khi demo:

1. KH201 — Bà Phạm Thị Hoa, 65t, VIP siêu hạng
   tongChiTieu: 480.000.000, soLanMua: 45, soNgayKhongMua: 72
   Đặc điểm: mua kim cương và vàng 24K, Q.1 HCM, NV01

2. KH202 — Anh Trần Minh Khoa, 35t, Tiềm Năng mới mua
   tongChiTieu: 45.000.000 (nhẫn đính hôn), soLanMua: 1, soNgayKhongMua: 16
   Đặc điểm: cần follow-up sớm để upsell nhẫn cưới, NV02

3. KH203 — Chị Lê Thị Bích, 42t, Thân Thiết
   tongChiTieu: 28.000.000, soLanMua: 7, soNgayKhongMua: 58
   Đặc điểm: mua theo mùa lễ tết, NV03

4. KH204 — Anh Nguyễn Văn Hùng, 50t, Đã Mất
   tongChiTieu: 95.000.000, soLanMua: 12, soNgayKhongMua: 800
   Đặc điểm: từng VIP nhưng biến mất sau tranh chấp, NV01

5. KH205 — Chị Võ Thị Mai, 38t, Không Hoạt Động
   tongChiTieu: 18.000.000, soLanMua: 3, soNgayKhongMua: 250
   Đặc điểm: mua 3 lần rồi im lặng, NV05

6. KH206 — Bà Đặng Thị Thu, 58t, VIP
   tongChiTieu: 120.000.000, soLanMua: 18, soNgayKhongMua: 35
   Đặc điểm: mua quà tặng con gái mỗi dịp quan trọng, NV06

7. KH207 — Anh Hoàng Văn Đức, 30t, Mua Một Lần
   tongChiTieu: 12.000.000 (nhẫn cưới), soLanMua: 1, soNgayKhongMua: 180
   Đặc điểm: mua 1 lần cho đám cưới, chưa quay lại, NV07

8. KH208 — Chị Bùi Thị Ngọc, 33t, Tiềm Năng
   tongChiTieu: 8.500.000, soLanMua: 2, soNgayKhongMua: 45
   Đặc điểm: hay hỏi nhưng ít mua, cần nurturing, NV04

9. KH209 — Anh Lý Minh Tuấn, 45t, Thân Thiết
   tongChiTieu: 35.000.000, soLanMua: 9, soNgayKhongMua: 40
   Đặc điểm: trung thành, thích bạc 925, NV08

10. KH210 — Chị Trần Thị Lan Anh, 28t, VIP trẻ
    tongChiTieu: 75.000.000, soLanMua: 10, soNgayKhongMua: 20
    Đặc điểm: influencer, hay đăng sản phẩm lên mạng xã hội, NV02

Tất cả soNgayKhongMua phải khớp với ngayMuaCuoi tính đến 2026-03-12.
Output: JSON array 10 phần tử, không markdown.
```

---

## 12. Định Nghĩa TypeScript

```typescript
// src/types/index.ts

// ── View Mode ─────────────────────────────────────────────────
export type CheDo = 'quan-ly' | 'nhan-vien'

export interface NhanVien {
  id: string
  ten: string
  email?: string
}

// ── Phân loại ─────────────────────────────────────────────────
export type NhomKhach =
  | 'vip'
  | 'than-thiet'
  | 'tiem-nang'
  | 'mot-lan'
  | 'khong-hoat-dong'
  | 'da-mat'

export type MucUuTien = 'CAO' | 'TRUNG_BINH' | 'THAP'
export type TrangThaiGhiChu = 'DA_LIEN_HE' | 'DA_HEN' | 'CHO_XU_LY'

// ── Khách Hàng ────────────────────────────────────────────────
export interface KhachHang {
  id: string
  ten: string
  soDienThoai: string
  email: string | null
  diaChi: string
  ngaySinh: string | null
  gioiTinh: 'Nu' | 'Nam'
  ngayDangKy: string
  nhom: NhomKhach
  tongChiTieu: number
  soLanMua: number
  ngayMuaCuoi: string
  soNgayKhongMua: number
  maNhanVien: string
  tenNhanVien: string
  nguonKhach: 'gioi-thieu' | 'facebook' | 'zalo' | 'cua-hang' | 'online'
  ghiChuNhanh: string | null
}

// ── Đơn Hàng ─────────────────────────────────────────────────
export interface SanPhamDonHang {
  ten: string
  loai: 'nhan' | 'vong' | 'day-chuyen' | 'bong-tai' | 'lac-tay' | 'trang-suc-khac'
  chatLieu: 'vang-18k' | 'vang-24k' | 'bac-925' | 'da-quy' | 'kim-cuong' | 'ngoc-trai'
  soLuong: number
  donGia: number
}

export interface DonHang {
  id: string
  khachHangId: string
  ngayMua: string
  sanPham: SanPhamDonHang[]
  tongTien: number
  trangThai: 'hoan-thanh' | 'doi-tra' | 'cho-xu-ly'
  phuongThucThanhToan: 'tien-mat' | 'chuyen-khoan' | 'the' | 'tra-gop'
  ghiChu: string | null
}

// ── Ghi Chú Chăm Sóc ─────────────────────────────────────────
export interface GhiChuChamSoc {
  id: string
  khachHangId: string
  nhanVienId: string
  thoiGian: string
  loai: 'goi-dien' | 'nhan-tin' | 'gap-mat' | 'email'
  noiDung: string
  trangThai: TrangThaiGhiChu
  ngayHen: string | null
  mucUuTien: MucUuTien
  tags: string[]
}

// ── Nhiệm Vụ Chăm Sóc ────────────────────────────────────────
export interface NhiemVuChamSoc {
  id: string
  maKhachHang: string
  tenKhachHang: string
  soDienThoai: string
  nhomKhach: NhomKhach
  mucUuTien: MucUuTien
  nhanVienPhuTrach: string
  maNhanVien: string
  soNgayKhongMua: number
  tongChiTieu: number
  ngayMuaCuoi: string
}

// ── Chỉ Số Tổng Quan ─────────────────────────────────────────
export interface ChiSoTongQuan {
  tongKhachHang: number
  theoNhom: Record<NhomKhach, number>
  canChamSocHomNay: number
  khongHoatDong: number
  vip: number
}

// ── Bộ Lọc ───────────────────────────────────────────────────
export interface BoDaoLoc {
  nhomKhach: NhomKhach | 'tat-ca'
  nhanVien: string | 'tat-ca'
  soNgayChuaMua: 'tat-ca' | 'duoi-30' | '30-60' | '60-90' | 'tren-90'
  mucUuTien: MucUuTien | 'tat-ca'
  tuKhoa: string
}
```

---

## 13. Đặc Tả Từng Trang

### 13.1 Trang Tổng Quan (`/tong-quan`)

```typescript
// src/pages/TongQuan/index.tsx
const { khachHienThi, laQuanLy } = useDuLieuTheoCheDo()

const chiSo = useMemo(() => ({
  tongKhachHang:      khachHienThi.length,
  theoNhom:           nhomTheo(khachHienThi, 'nhom'),
  canChamSocHomNay:   taoNhiemVuChamSoc(khachHienThi).length,
  khongHoatDong:      khachHienThi.filter(k => k.nhom === 'khong-hoat-dong').length,
  vip:                khachHienThi.filter(k => k.nhom === 'vip').length,
}), [khachHienThi])

return laQuanLy
  ? <TongQuanQuanLy chiSo={chiSo} khach={khachHienThi} />
  : <TongQuanNhanVien chiSo={chiSo} khach={khachHienThi} />

// TongQuanQuanLy:
//   4 thẻ chỉ số (click → navigate với filter)
//   PhanBoNhomKhach (click dòng → navigate /cham-soc-khach-hang?nhom=xxx)
//   BangChamSocHomNay (top 5 nhiệm vụ)

// TongQuanNhanVien:
//   3 thẻ: Khách Của Tôi | Cần Chăm Sóc | VIP Của Tôi
//   PhanBoNhomKhach (chỉ khách của NV đó)
//   BangChamSocHomNay (chỉ nhiệm vụ của NV đó)
```

### 13.2 Trang Danh Sách Chăm Sóc (`/cham-soc-khach-hang`)

```typescript
// src/pages/DanhSachChamSoc/index.tsx
const { khachHienThi, laQuanLy } = useDuLieuTheoCheDo()
const boLoc = useLocStore()

// Đọc query param khi load: ?nhom=khong-hoat-dong
useEffect(() => {
  const nhom = searchParams.get('nhom')
  if (nhom) boLoc.datLoc('nhomKhach', nhom as NhomKhach)
}, [])

const nhiemVu = useMemo(() =>
  taoNhiemVuChamSoc(khachHienThi)
    .filter(nv => apDungBoDaoLoc(nv, boLoc))
  , [khachHienThi, boLoc])

// Ẩn bộ lọc "Nhân viên" khi chế độ Nhân Viên
// Tiêu đề: "Danh Sách Chăm Sóc Khách Hàng (X nhiệm vụ)"
```

### 13.3 Trang Hồ Sơ Khách Hàng (`/khach-hang/:id`)

```typescript
// src/pages/HoSoKhachHang/index.tsx
const { id } = useParams()
const { khachHienThi } = useDuLieuTheoCheDo()
const khach = khachHienThi.find(k => k.id === id)

if (!khach) return <KhongTimThay />  // KHÔNG redirect về login

// Layout:
//   Header gradient emerald: Tên + Badge nhóm + 4 thẻ thống kê
//   3 tabs: Lịch Sử Mua Hàng | Lịch Sử Chăm Sóc | Thông Tin Liên Hệ
//   Sticky bottom: [Thêm Ghi Chú] [Đặt Lịch Theo Dõi]
```

### 13.4 Trang Danh Sách Khách Hàng (`/khach-hang`)

```typescript
// src/pages/KhachHang/index.tsx
const { khachHienThi, laQuanLy } = useDuLieuTheoCheDo()

// Chế độ Quản Lý: toàn bộ 200 khách, có bộ lọc + search + phân trang 20/trang
// Chế độ Nhân Viên: chỉ khách của nhân viên đó, tiêu đề "Khách Của Tôi"
// Không redirect login — chỉ hiển thị dữ liệu tương ứng
```

---

## 14. Hiệu Năng

### Quy Mô Prototype

| Chỉ số | Giá trị mục tiêu |
|---|---|
| Khách hàng JSON | ~210 |
| Đơn hàng JSON | ~650 |
| Bundle size | < 500KB gzipped |
| Thời gian tải | < 2 giây |
| First Contentful Paint | < 1.5 giây |

### Tối Ưu Hoá

```typescript
// useMemo cho phân loại — chỉ tính 1 lần khi app load
const tatCaKhach = useMemo(() => layTatCaKhachHang(), [])

// useMemo cho nhiệm vụ — tính lại khi filter thay đổi
const nhiemVu = useMemo(
  () => taoNhiemVuChamSoc(khachHienThi).filter(...),
  [khachHienThi, boLoc]
)

// Lazy load tất cả pages
const TongQuan        = lazy(() => import('@/pages/TongQuan'))
const DanhSachChamSoc = lazy(() => import('@/pages/DanhSachChamSoc'))
const HoSoKhachHang   = lazy(() => import('@/pages/HoSoKhachHang'))
const KhachHang       = lazy(() => import('@/pages/KhachHang'))
```

---

## 15. Build & Triển Khai

### 15.1 Scripts

```json
{
  "scripts": {
    "dev":        "vite",
    "build":      "tsc && vite build",
    "preview":    "vite preview",
    "lint":       "eslint src --ext ts,tsx",
    "type-check": "tsc --noEmit"
  }
}
```

### 15.2 `vite.config.ts`

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
})
```

### 15.3 `vercel.json`

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/" }]
}
```

### 15.4 `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "baseUrl": ".",
    "paths": { "@/*": ["./src/*"] }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

### 15.5 Biến Môi Trường

```env
VITE_TEN_APP=CRM Chăm Sóc Khách Hàng
VITE_PHIEN_BAN=0.1.0-prototype
VITE_LA_PROTOTYPE=true
```

---

## 16. Phụ Lục

### Phụ Lục A — Tham Chiếu Nhanh Phân Loại

```
soNgayKhongMua > 365  → ĐÃ MẤT           (ghi đè tất cả)
soNgayKhongMua > 90   → KHÔNG HOẠT ĐỘNG  (ghi đè tất cả)
tongChiTieu >= 20tr HOẶC soLanMua >= 5   → VIP
soLanMua >= 3 VÀ tongChiTieu >= 5tr      → THÂN THIẾT
soLanMua = 1 VÀ tongChiTieu >= 5tr       → TIỀM NĂNG
soLanMua = 1 VÀ tongChiTieu < 5tr        → MUA MỘT LẦN
```

### Phụ Lục B — View Mode: Không Có Auth

```
❌ KHÔNG CÓ trong codebase:
   - Route /dang-nhap
   - useAuth() hook
   - JWT / session token
   - localStorage user data
   - ProtectedRoute redirect về login
   - Màn hình đăng nhập

✅ CHỈ CÓ:
   - useCheDoxemStore() — Quản Lý hoặc Nhân Viên
   - useDuLieuTheoCheDo() — filter data theo chế độ
   - ViewModeSwitcher — dropdown trên Header
   - Chuyển chế độ = tức thì, không reload trang
```

### Phụ Lục C — Bảng Màu Quick Reference

```
PRIMARY — Emerald (Ngọc Bích)
  primary-50   #F0FAF5  ← Nền hover row, nền badge Thân Thiết
  primary-500  #2D8A6B  ← Jade, hover nút
  primary-600  #1A5C45  ← PRIMARY CHÍNH — nút, active, sidebar, header profile
  primary-700  #144A37  ← Pressed state

GOLD — Hoàng Kim
  gold-50      #FDFAEE  ← Nền badge VIP, nền thẻ VIP, prototype banner
  gold-500     #B8860B  ← GOLD CHÍNH — badge VIP, tổng chi tiêu, accent
  gold-600     #9A6F09  ← Hover gold

IVORY — Nền & Border
  ivory-100    #FAF7F2  ← Background trang (body)
  ivory-300    #E8E0D5  ← Border card, divider

SEGMENT BADGES (Tailwind classes)
  VIP              yellow-50  / yellow-700  / yellow-300
  Thân Thiết       emerald-50 / emerald-700 / emerald-300
  Tiềm Năng        teal-50    / teal-700    / teal-300
  Mua Một Lần      gray-100   / gray-600    / gray-300
  Không Hoạt Động  amber-50   / amber-700   / amber-300
  Đã Mất           rose-50    / rose-700    / rose-300

PRIORITY BADGES
  Cao          red-50    / red-700    / red-200
  Trung Bình   amber-50  / amber-700  / amber-200
  Thấp         slate-100 / slate-500  / slate-200

CARE NOTE STATUS
  Đã Liên Hệ  emerald-50 / emerald-700 / emerald-200
  Đã Hẹn      violet-50  / violet-700  / violet-200
  Chờ Xử Lý   amber-50   / amber-700   / amber-200
```

---

*Đặc Tả Kỹ Thuật v1.3 — Bản đầy đủ*
*Bộ màu: Emerald #1A5C45 + Gold #B8860B — Ngành Trang Sức & Đá Quý Việt Nam*
*Prototype: Vite 7 stable · React 18 · TypeScript · Tailwind CSS · shadcn/ui · Zustand*