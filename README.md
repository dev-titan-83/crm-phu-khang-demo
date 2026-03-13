# CRM Chăm Sóc Khách Hàng

![Prototype](https://img.shields.io/badge/status-prototype-orange)
![Vercel](https://img.shields.io/badge/deployed%20on-Vercel-black?logo=vercel)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

A customer relationship management (CRM) prototype for a Vietnamese jewelry & gemstone retail store. Built to demonstrate customer segmentation, care task prioritization, and multi-staff view switching — all powered by static mock data.

---

## 🌐 Live Demo

> **[https://crm-phu-khang.vercel.app/](https://crm-phu-khang.vercel.app/)**

---

## ⚡ Quick Demo (6 Steps)

1. **Open the app** — you land on the **Tổng Quan** (Overview) dashboard as Manager
2. **Explore segments** — click any stat card or segment bar to jump to the filtered care list
3. **Switch view mode** — click the **Quản Lý** button in the header center → select a staff member to see their personal workload
4. **Browse customers** — navigate to **Khách Hàng**, search or filter by segment / priority / staff, then click any row to open a customer profile
5. **Open a customer profile** — view purchase history, care history, and contact info across three tabs
6. **Add a care note** — click **Thêm Ghi Chú Chăm Sóc** or **Đặt Lịch Theo Dõi** at the bottom of the profile page

---

## ✨ Key Features

### 🏷️ Customer Segmentation
Automatically classifies every customer into one of **6 segments** using rule-based logic (total spend + order count + days since last purchase):

| Segment | Criteria |
|---|---|
| 💎 **VIP** | Spend ≥ 20 triệu & ≥ 5 orders |
| 🤝 **Thân Thiết** | Spend ≥ 5 triệu & ≥ 3 orders |
| 🌱 **Tiềm Năng** | Spend ≥ 5 triệu & ≥ 1 order |
| 🛍️ **Mua 1 Lần** | All other active buyers |
| ⏳ **Không Hoạt Động** | No purchase in > 90 days |
| 🛑 **Vắng Lâu** | No purchase in > 365 days |

Segments are computed at runtime from raw customer data — no manual tagging required.

### 📋 Care Task Engine
Generates prioritized follow-up tasks (🔥 High / ⚡ Medium / 🍃 Low) based on days since last purchase and customer segment.

### 👁️ View Mode Switcher
Instantly toggle between **Manager view** (all customers) and **Staff view** (their assigned customers) without any login.

### 👤 Customer Profile
Full profile with purchase history (650 orders), care note history, contact details, and key metrics — with a one-click phone number copy.

### 📝 Add Care Notes & Schedule Follow-ups
Log a contact attempt, set a follow-up appointment (`DA_HEN`), or mark as pending — saved in-app state immediately with a date picker modal.

### 🔍 Advanced Filtering
Filter by customer segment, priority level, days inactive, and assigned staff across both the care list and customer list pages.

### 📊 Phân Bổ Nhóm Khách (Segment Distribution)
Animated 3D progress bar chart on the Overview dashboard showing live segment breakdown — each bar is clickable and navigates to the filtered care list.

### 📱 Responsive Layout
Collapsible sidebar on mobile, sticky header, mobile-friendly modals, and lazy-loaded routes for fast initial load.

---

## 🛠️ Tech Stack

| Layer | Technology | Version |
|---|---|---|
| Build Tool | Vite | ^7.x |
| Framework | React | ^19.x |
| Language | TypeScript | ~5.9 |
| CSS | Tailwind CSS | ^4.x |
| UI Components | shadcn/ui + Radix UI | latest |
| Icons | lucide-react | ^0.577 |
| Routing | React Router | ^7.x |
| State Management | Zustand | ^5.x |
| Data | Static JSON files | — |
| Deployment | Vercel | — |

---

## 🚀 Run Locally

```bash
# Clone the repository
git clone https://github.com/your-org/crm-cham-soc-khach-hang.git
cd crm-cham-soc-khach-hang

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📁 Project Structure

```
src/
├── components/
│   ├── bang/            # BangKhachHang, BangChamSoc (data tables)
│   ├── DanhSachChamSoc/ # BoDaoLoc (filter panel)
│   ├── layout/          # AppLayout, Header, ThanhBen (Sidebar)
│   ├── modal/           # ModalThemGhiChu, ModalDatLich
│   ├── tong-quan/       # TheChiSo, PhanBoNhomKhach, BangChamSocHomNay
│   ├── view-mode/       # ViewModeSwitcher
│   └── ui/              # shadcn base components (Button, Dialog, DropdownMenu)
├── constants/           # phanLoai — segment thresholds, labels, colors
├── data/                # Static JSON loader + type adapters
├── hooks/               # useDuLieuTheoCheDo
├── lib/                 # cn (classname utility)
├── pages/
│   ├── TongQuan/        # Overview dashboard (Manager & Staff views)
│   ├── KhachHang/       # Customer list with search & filters
│   ├── DanhSachChamSoc/ # Care task list
│   └── HoSoKhachHang/   # Customer profile with tabs
├── store/               # Zustand stores (cheDoxem, ghiChu, loc)
├── types/               # TypeScript interfaces
└── utils/               # phanLoai, uuTien, dinhDang, nhiemVuChamSoc
```

---

## 🗄️ Mock Data

| File | Records | Description |
|---|---|---|
| `khachHang.json` | 200 | Customers across 6 segments |
| `donHang.json` | 650 | Purchase orders (2020–2026) |
| `ghiChuChamSoc.json` | 160 | Care interaction history |
| `nhanVien.json` | 8 | Staff members |

---

## 🗺️ Routes

| Path | Page | Description |
|---|---|---|
| `/tong-quan` | Tổng Quan | Overview dashboard |
| `/khach-hang` | Khách Hàng | Full customer list |
| `/khach-hang/:id` | Hồ Sơ Khách Hàng | Individual customer profile |
| `/cham-soc-khach-hang` | Danh Sách Chăm Sóc | Prioritized care task list |

---

> **Note — Prototype Only**
>
> This is a front-end prototype with simulated data. There is no backend, no database, and no authentication. All state lives in memory and resets on page refresh. It is intended for demonstration and UX validation purposes only.

---

*Color palette: Emerald `#1A5C45` + Gold `#B8860B` — Vietnamese Jewelry & Gemstone industry*
