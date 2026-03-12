# CRM Chăm Sóc Khách Hàng — Đặc Tả Kỹ Thuật

**Phiên bản:** 1.3 (Prototype Demo)
**Ngày:** 2026-03-12
**Thay đổi v1.3:** Xác định cấu hình màu Tailwind — Option A: Emerald + Gold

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

---

## 1. Công Nghệ Sử Dụng

| Tầng | Công nghệ | Phiên bản | Lý do |
|---|---|---|---|
| Build Tool | Vite | ^7.x (stable) | HMR nhanh, không dùng beta |
| Framework | React | ^18.x | Component model |
| Ngôn ngữ | TypeScript | ^5.x | An toàn kiểu |
| CSS | Tailwind CSS | ^3.x | Utility-first |
| UI Components | shadcn/ui | latest | Accessible, tuỳ chỉnh |
| Icons | lucide-react | latest | Nhất quán |
| State | Zustand | ^4.x | Nhẹ, đơn giản |
| Routing | React Router | ^6.x | Tiêu chuẩn |

---

## 2. Cấu Trúc Dự Án

*(Giữ nguyên từ v1.2)*

---

## 3. Tầng Dữ Liệu (JSON Tĩnh)

*(Giữ nguyên từ v1.2)*

---

## 4. Quản Lý State — View Mode

*(Giữ nguyên từ v1.2)*

---

## 5. Kiến Trúc Routing

*(Giữ nguyên từ v1.2)*

---

## 6. Kiến Trúc Component

*(Giữ nguyên từ v1.2)*

---

## 7. Bộ Máy Phân Loại Khách Hàng

*(Giữ nguyên từ v1.2)*

---

## 8. Bộ Máy Nhiệm Vụ Chăm Sóc

*(Giữ nguyên từ v1.2)*

---

## 9. Hệ Thống Thiết Kế UI — Màu Sắc & Typography

> **Bộ màu: Option A — Hoàng Kim Ngọc Bích**
> Emerald `#1A5C45` (màu chủ đạo) + Gold `#B8860B` (accent VIP)

### 9.1 Cấu Hình `tailwind.config.ts`

```typescript name=tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // ── Primary: Emerald (Ngọc Bích) ─────────────
        primary: {
          50:  '#F0FAF5',  // Nền hover nhẹ
          100: '#D6F0E5',  // Nền badge Thân Thiết
          200: '#AEDECB',
          300: '#7DC4A8',
          400: '#4DA383',
          500: '#2D8A6B',  // Jade — hover nút
          600: '#1A5C45',  // Emerald Deep — PRIMARY CHÍNH
          700: '#144A37',  // Active pressed
          800: '#0F3829',
          900: '#0A261C',
        },

        // ── Secondary: Gold (Hoàng Kim) ───────────────
        gold: {
          50:  '#FDFAEE',  // Nền badge VIP
          100: '#FAF0C8',  // Nền thẻ VIP
          200: '#F5DC88',
          300: '#EFC84A',
          400: '#D4A017',
          500: '#B8860B',  // Gold Warm — GOLD CHÍNH
          600: '#9A6F09',  // Hover gold
          700: '#7A5807',
          800: '#5A4105',
          900: '#3A2A03',
        },

        // ── Nền & Surface ─────────────────────────────
        ivory: {
          50:  '#FEFDFB',
          100: '#FAF7F2',  // Background trang chính
          200: '#F0EAE0',
          300: '#E8E0D5',  // Border, divider
          400: '#D5C9BC',
        },

        // ── Màu ngữ nghĩa Segment ─────────────────────
        segment: {
          vip:      { bg: '#FDFAEE', text: '#92650A', border: '#E9C46A' },
          loyal:    { bg: '#F0FAF5', text: '#1A5C45', border: '#6FCF97' },
          potential:{ bg: '#F0FDF9', text: '#0F5740', border: '#4CC9A4' },
          onetime:  { bg: '#F9FAFB', text: '#4B5563', border: '#D1D5DB' },
          dormant:  { bg: '#FFFBEB', text: '#92400E', border: '#FCD34D' },
          lost:     { bg: '#FFF1F2', text: '#9F1239', border: '#FDA4AF' },
        },
      },

      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },

      boxShadow: {
        // Shadow có màu emerald nhẹ — cảm giác branded
        'card':       '0 1px 3px rgba(26,92,69,0.08), 0 1px 2px rgba(26,92,69,0.06)',
        'card-hover': '0 4px 12px rgba(26,92,69,0.12), 0 2px 4px rgba(26,92,69,0.08)',
        'gold':       '0 2px 8px rgba(184,134,11,0.20)',
      },

      backgroundImage: {
        // Gradient nhẹ cho header hồ sơ khách hàng
        'emerald-gradient': 'linear-gradient(135deg, #1A5C45 0%, #2D8A6B 100%)',
        // Gradient vàng cho thẻ VIP
        'gold-gradient':    'linear-gradient(135deg, #B8860B 0%, #D4A017 100%)',
      },
    },
  },
  plugins: [],
}

export default config
```

### 9.2 CSS Variables (Thêm vào `src/index.css`)

```css name=src/index.css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    /* ── Màu chính ── */
    --color-primary:         #1A5C45;
    --color-primary-hover:   #2D8A6B;
    --color-primary-light:   #F0FAF5;
    --color-gold:            #B8860B;
    --color-gold-light:      #FDFAEE;

    /* ── Nền & Surface ── */
    --color-background:      #FAF7F2;
    --color-surface:         #FFFFFF;
    --color-border:          #E8E0D5;

    /* ── Text ── */
    --color-text-primary:    #1C1C1E;
    --color-text-secondary:  #6B7280;
    --color-text-muted:      #9CA3AF;

    /* ── Semantic ── */
    --color-success:         #1A5C45;
    --color-warning:         #D97706;
    --color-danger:          #B91C1C;
    --color-info:            #0369A1;
  }

  body {
    background-color: var(--color-background);
    color: var(--color-text-primary);
    font-family: 'Inter', system-ui, sans-serif;
  }

  /* Scrollbar style — match brand */
  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: #F0FAF5; }
  ::-webkit-scrollbar-thumb { background: #A7D9C5; border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: #1A5C45; }
}

@layer components {
  /* ── Nút chính ── */
  .btn-primary {
    @apply bg-primary-600 text-white hover:bg-primary-500
           active:bg-primary-700 transition-colors
           rounded-lg px-4 py-2 text-sm font-medium;
  }

  /* ── Nút phụ ── */
  .btn-secondary {
    @apply border border-ivory-300 text-primary-600
           hover:bg-primary-50 hover:border-primary-600
           transition-colors rounded-lg px-4 py-2 text-sm font-medium;
  }

  /* ── Card chuẩn ── */
  .card {
    @apply bg-white rounded-xl border border-ivory-300
           shadow-card hover:shadow-card-hover transition-shadow;
  }

  /* ── Badge nhóm VIP ── */
  .badge-vip {
    @apply bg-gold-50 text-gold-500 border border-yellow-300
           rounded-full px-2.5 py-0.5 text-xs font-medium;
  }

  /* ── Badge nhóm Thân Thiết ── */
  .badge-loyal {
    @apply bg-primary-50 text-primary-600 border border-primary-200
           rounded-full px-2.5 py-0.5 text-xs font-medium;
  }

  /* ── Số tiền (tổng chi tiêu) ── */
  .text-money {
    @apply text-primary-600 font-medium;
  }

  /* ── Số ngày nguy hiểm (vượt ngưỡng) ── */
  .text-days-danger {
    @apply text-red-600 font-semibold;
  }
}
```

### 9.3 Constants Màu Sắc Nhóm Khách Hàng

```typescript name=src/constants/phanLoai.ts
// ── Labels tiếng Việt ─────────────────────────────────────────
export const NHAN_NHOM: Record<NhomKhach, string> = {
  'vip':             '👑 VIP',
  'than-thiet':      '💎 Thân Thiết',
  'tiem-nang':       '🌟 Tiềm Năng',
  'mot-lan':         '🛍️ Mua Một Lần',
  'khong-hoat-dong': '😴 Không Hoạt Động',
  'da-mat':          '❌ Đã Mất',
}

// ── Tailwind classes cho Badge nhóm ──────────────────────────
// Dùng trong component: <span className={MAU_NHOM[nhom]}>
export const MAU_NHOM: Record<NhomKhach, string> = {
  'vip':
    'bg-yellow-50 text-yellow-700 border border-yellow-300',
  'than-thiet':
    'bg-emerald-50 text-emerald-700 border border-emerald-300',
  'tiem-nang':
    'bg-teal-50 text-teal-700 border border-teal-300',
  'mot-lan':
    'bg-gray-100 text-gray-600 border border-gray-300',
  'khong-hoat-dong':
    'bg-amber-50 text-amber-700 border border-amber-300',
  'da-mat':
    'bg-rose-50 text-rose-700 border border-rose-300',
}

// ── Dot indicator (sidebar, timeline) ────────────────────────
export const MAU_DOT_NHOM: Record<NhomKhach, string> = {
  'vip':             'bg-yellow-500',
  'than-thiet':      'bg-emerald-600',
  'tiem-nang':       'bg-teal-500',
  'mot-lan':         'bg-gray-400',
  'khong-hoat-dong': 'bg-amber-500',
  'da-mat':          'bg-rose-700',
}

// ── Màu thanh progress (PhanBoNhomKhach) ─────────────────────
export const MAU_PROGRESS_NHOM: Record<NhomKhach, string> = {
  'vip':             'bg-yellow-500',
  'than-thiet':      'bg-emerald-600',
  'tiem-nang':       'bg-teal-500',
  'mot-lan':         'bg-gray-400',
  'khong-hoat-dong': 'bg-amber-500',
  'da-mat':          'bg-rose-600',
}

// ── Badge mức ưu tiên ─────────────────────────────────────────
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

// ── Badge trạng thái ghi chú ──────────────────────────────────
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

// ── Màu thẻ chỉ số Dashboard ──────────────────────────────────
export const MAU_THE_CHI_SO = {
  'tong':       { icon: 'text-primary-600', bg: 'bg-white',      border: 'border-ivory-300' },
  'vip':        { icon: 'text-yellow-600',  bg: 'bg-gold-50',    border: 'border-yellow-200' },
  'khong-hd':   { icon: 'text-amber-600',   bg: 'bg-amber-50',   border: 'border-amber-200' },
  'cham-soc':   { icon: 'text-primary-600', bg: 'bg-primary-50', border: 'border-primary-200' },
} as const
```

### 9.4 ViewModeSwitcher — Màu Cụ Thể

```typescript name=src/components/view-mode/ViewModeSwitcher.tsx
// Màu nút trigger theo chế độ xem
const classNutTrigger = laQuanLy
  // Chế độ Quản Lý: emerald đậm, chữ trắng
  ? 'bg-primary-600 text-white border-primary-600 hover:bg-primary-500'
  // Chế độ Nhân Viên: emerald rất nhạt, chữ emerald
  : 'bg-primary-50 text-primary-600 border-primary-200 hover:bg-primary-100'

// Item đang được chọn trong dropdown
const classItemDangChon = 'bg-primary-50 text-primary-700 font-medium'

// Icon check khi đang chọn
// <Check className="h-4 w-4 text-primary-600" />
```

### 9.5 Header — Màu Cụ Thể

```typescript name=src/components/layout/Header.tsx
// Header: nền trắng, viền dưới ivory, shadow nhẹ emerald
// className="sticky top-0 z-50 bg-white border-b border-ivory-300
//            shadow-[0_1px_3px_rgba(26,92,69,0.08)]"

// Logo text: emerald đậm
// className="text-lg font-bold text-primary-600"

// Prototype badge: vàng nhạt
// className="bg-gold-50 border border-yellow-300 text-yellow-700
//            text-xs px-3 py-1 rounded-full font-medium"
```

### 9.6 Sidebar — Màu Cụ Thể

```typescript name=src/components/layout/ThanhBen.tsx
// Sidebar wrapper
// className="w-64 bg-ivory-100 border-r border-ivory-300 min-h-screen"

// Menu item — bình thường
// className="flex items-center gap-3 px-3 py-2.5 rounded-lg
//            text-sm text-secondary hover:bg-primary-50
//            hover:text-primary-600 transition-colors"

// Menu item — active
// className="flex items-center gap-3 px-3 py-2.5 rounded-lg
//            text-sm bg-primary-600 text-white font-medium"

// Icon active
// className="h-4 w-4 text-white"
// Icon normal
// className="h-4 w-4 text-gray-400 group-hover:text-primary-600"
```

### 9.7 Bảng Chăm Sóc — Màu Cụ Thể

```typescript name=src/components/bang/BangChamSoc.tsx
// Table wrapper
// className="bg-white rounded-xl border border-ivory-300 shadow-card overflow-hidden"

// Table header row
// className="bg-ivory-100 border-b border-ivory-300"

// Header cell
// className="text-xs font-medium text-gray-500 uppercase tracking-wide px-4 py-3"

// Body row — bình thường
// className="border-b border-ivory-200 hover:bg-primary-50 transition-colors"

// Body row — odd (sọc nhẹ)
// className="bg-white"

// Ô số ngày bình thường
// className="text-sm text-gray-700"

// Ô số ngày NGUY HIỂM (vượt ngưỡng)
// className="text-sm font-semibold text-red-600"

// Ô tổng chi tiêu
// className="text-sm font-medium text-primary-600"

// Nút "Xem"
// className="text-xs text-primary-600 hover:text-primary-700
//            hover:underline font-medium"

// Nút "Đã Liên Hệ"
// className="text-xs text-gray-500 hover:text-gray-700
//            hover:underline"
```

### 9.8 Hồ Sơ Khách Hàng — Màu Cụ Thể

```typescript name=src/pages/HoSoKhachHang/index.tsx
// Header hồ sơ (gradient emerald)
// className="bg-emerald-gradient text-white p-6 rounded-xl mb-6"

// Tên khách hàng trong header
// className="text-2xl font-bold text-white mb-1"

// Thẻ thống kê
// className="bg-white rounded-xl border border-ivory-300 shadow-card p-4"

// Số tổng chi tiêu (nổi bật nhất)
// className="text-2xl font-bold text-gold-500"
// label: className="text-xs text-gray-500 mt-1"

// Timeline dot — Đã Liên Hệ
// className="w-3 h-3 rounded-full bg-emerald-600 ring-2 ring-emerald-100"

// Timeline dot — Đã Hẹn
// className="w-3 h-3 rounded-full bg-violet-600 ring-2 ring-violet-100"

// Timeline dot — Chờ Xử Lý
// className="w-3 h-3 rounded-full bg-amber-500 ring-2 ring-amber-100"

// Action bar dưới cùng
// className="sticky bottom-0 bg-white border-t border-ivory-300
//            shadow-[0_-2px_8px_rgba(26,92,69,0.08)] p-4"
```

### 9.9 Modal — Màu Cụ Thể

```typescript name=src/components/modal/ModalThemGhiChu.tsx
// Modal overlay: bg-black/40 backdrop-blur-sm

// Modal container
// className="bg-white rounded-2xl shadow-xl border border-ivory-300
//            max-w-md w-full p-6"

// Tiêu đề modal
// className="text-lg font-semibold text-gray-900 mb-1"
// Tên khách hàng trong tiêu đề
// className="text-primary-600"

// Textarea
// className="w-full border border-ivory-300 rounded-lg p-3 text-sm
//            focus:ring-2 focus:ring-primary-500 focus:border-primary-500
//            outline-none resize-none"

// Nút Lưu (primary)
// className="btn-primary flex-1"

// Nút Huỷ (secondary)
// className="btn-secondary flex-1"
```

### 9.10 Prototype Banner — Màu Cụ Thể

```typescript
// className="fixed bottom-0 left-0 right-0 z-40
//            bg-gold-50 border-t border-yellow-200
//            px-4 py-2 flex items-center justify-between"

// Text banner
// className="text-xs text-yellow-700 font-medium"
// "🔬 Prototype Demo · Dữ liệu mô phỏng từ KiotViet · Không kết nối database"

// Nút đóng
// className="text-yellow-500 hover:text-yellow-700 transition-colors"
```

---

## 10. Đặc Tả Dữ Liệu Giả (Mock Data)

*(Giữ nguyên từ v1.2)*

---

## 11. Prompt Tạo Dữ Liệu Giả Bằng AI

*(Giữ nguyên từ v1.2 — 4 prompts)*

---

## 12. Định Nghĩa TypeScript

*(Giữ nguyên từ v1.2)*

---

## 13. Đặc Tả Từng Trang

*(Giữ nguyên từ v1.2)*

---

## 14. Hiệu Năng

*(Giữ nguyên từ v1.2)*

---

## 15. Build & Triển Khai

*(Giữ nguyên từ v1.2)*

---

## Phụ Lục A — Tham Chiếu Nhanh Phân Loại

*(Giữ nguyên từ v1.2)*

## Phụ Lục B — View Mode: Không Có Auth

*(Giữ nguyên từ v1.2)*

## Phụ Lục C — Bảng Màu Quick Reference

```
PRIMARY (Emerald)
  50  #F0FAF5  ← Nền hover, nền badge Thân Thiết
  100 #D6F0E5  ← Nền badge mở rộng
  500 #2D8A6B  ← Jade, hover nút
  600 #1A5C45  ← PRIMARY CHÍNH — nút, active, header profile
  700 #144A37  ← Pressed state

GOLD (Hoàng Kim)
  50  #FDFAEE  ← Nền badge VIP, nền thẻ VIP
  500 #B8860B  ← GOLD CHÍNH — VIP accent, số tiền
  600 #9A6F09  ← Hover gold

IVORY (Nền & Border)
  100 #FAF7F2  ← Background trang
  300 #E8E0D5  ← Border, divider

SEGMENT BADGES
  VIP           yellow-50 / yellow-700 / yellow-300
  Thân Thiết    emerald-50 / emerald-700 / emerald-300
  Tiềm Năng     teal-50 / teal-700 / teal-300
  Mua Một Lần   gray-100 / gray-600 / gray-300
  Không Hoạt Động amber-50 / amber-700 / amber-300
  Đã Mất        rose-50 / rose-700 / rose-300
```

---

*Đặc Tả Kỹ Thuật v1.3 — Bộ màu: Emerald #1A5C45 + Gold #B8860B*
*Phù hợp ngành trang sức & đá quý Việt Nam*