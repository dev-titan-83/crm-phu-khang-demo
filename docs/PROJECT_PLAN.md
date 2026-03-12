# CRM Chăm Sóc Khách Hàng — Kế Hoạch Dự Án

**Sản phẩm:** CRM Chăm Sóc Khách Hàng — Prototype Demo  
**Thời gian:** 2 ngày (Day 1 + Day 2)  
**Team:** 1 người + AI (Codex / Copilot Agent / Claude Code)  
**Deploy:** Vercel (auto deploy qua GitHub)  
**CI/CD:** Vercel tự động — không cần setup thêm  
**Ngôn ngữ:** 100% tiếng Việt

---

## Tổng Quan Sprint

```
Day 1 — Nền Móng & Dữ Liệu & Core UI
  Buổi sáng  →  Setup dự án + Dữ liệu JSON + Store
  Buổi chiều →  Layout + Dashboard + View Mode Switcher

Day 2 — Màn Hình Chính & Polish & Deploy
  Buổi sáng  →  Danh Sách Chăm Sóc + Hồ Sơ Khách Hàng
  Buổi chiều →  Ghi chú chăm sóc + Test luồng demo + Deploy
```

---

## Phân Công Vai Trò

| Người thực hiện | Trách nhiệm |
|---|---|
| **Bạn (1 người)** | Review output AI, quyết định UX, test luồng demo, deploy |
| **AI (Codex / Copilot Agent)** | Sinh code boilerplate, component, store, utils |
| **AI (Claude Code)** | Sinh mock data JSON, logic phức tạp, debug |

> **Nguyên tắc làm việc:**  
> Bạn đưa ra yêu cầu → AI sinh code → Bạn review & chạy → Chuyển task tiếp theo.  
> Không cần viết code từ đầu. Mọi thứ đều bắt đầu từ prompt.

---

## DAY 1 — Nền Móng & Dữ Liệu & Core UI

### Buổi Sáng (4 tiếng) — Setup + Dữ Liệu + Store

---

#### TASK 1.1 — Khởi Tạo Dự Án
**Thời gian:** 30 phút  
**Người làm:** Bạn  
**AI hỗ trợ:** Codex / Copilot Agent

**Việc cần làm:**
```bash
# 1. Tạo project Vite + React + TypeScript
npm create vite@latest crm-cham-soc-khach-hang -- --template react-ts
cd crm-cham-soc-khach-hang

# 2. Cài dependencies
npm install
npm install -D tailwindcss postcss autoprefixer
npm install react-router-dom zustand lucide-react
npm install class-variance-authority clsx tailwind-merge
npm install @radix-ui/react-dropdown-menu @radix-ui/react-dialog
npm install @radix-ui/react-select @radix-ui/react-badge
npm install -D tailwindcss @tailwindcss/vite


# 3. Cài shadcn/ui
npx shadcn@latest init

# 4. Thêm shadcn components cần thiết
npx shadcn@latest add button badge card dialog
npx shadcn@latest add dropdown-menu select table separator
```

**Prompt cho AI (Copilot Agent):**
```
Tạo cấu trúc thư mục đầy đủ cho dự án CRM Chăm Sóc Khách Hàng theo spec sau:
- src/pages/TongQuan/
- src/pages/DanhSachChamSoc/
- src/pages/HoSoKhachHang/
- src/pages/KhachHang/
- src/components/layout/ (AppLayout, ThanhBen, Header)
- src/components/view-mode/ (ViewModeSwitcher)
- src/components/tong-quan/
- src/components/bang/
- src/components/modal/
- src/data/ (tạo file rỗng: khachHang.json, donHang.json, ghiChuChamSoc.json, nhanVien.json, index.ts)
- src/store/ (cheDoxemStore.ts, ghiChuStore.ts, locStore.ts)
- src/utils/ (phanLoai.ts, nhiemVuChamSoc.ts, dinhDang.ts, uuTien.ts)
- src/types/index.ts
- src/constants/phanLoai.ts
Tạo tất cả file với nội dung placeholder "// TODO"
```

**Định nghĩa Hoàn Thành:**
- [ ] `npm run dev` chạy được, không lỗi
- [ ] Cấu trúc thư mục đúng theo spec
- [ ] shadcn/ui hoạt động (import Button không lỗi)

---

#### TASK 1.2 — TypeScript Types & Constants
**Thời gian:** 20 phút  
**Người làm:** AI  
**AI hỗ trợ:** Copilot Agent

**Prompt cho AI:**
```
Tạo file src/types/index.ts với đầy đủ TypeScript interfaces cho dự án CRM trang sức:
- CheDo = 'quan-ly' | 'nhan-vien'
- NhomKhach = 'vip' | 'than-thiet' | 'tiem-nang' | 'mot-lan' | 'khong-hoat-dong' | 'da-mat'
- MucUuTien = 'CAO' | 'TRUNG_BINH' | 'THAP'
- TrangThaiGhiChu = 'DA_LIEN_HE' | 'DA_HEN' | 'CHO_XU_LY'
- Interface: NhanVien, KhachHang, DonHang, ChiTietDonHang, GhiChuChamSoc, NhiemVuChamSoc, ChiSoTongQuan, BoDaoLoc

Tạo file src/constants/phanLoai.ts với:
- NGUONG_PHAN_LOAI (VIP: 20tr/5 đơn, Thân Thiết: 3 đơn/5tr, Tiềm Năng: 1 đơn/5tr, Không HĐ: 90 ngày, Đã Mất: 365 ngày)
- NHAN_NHOM (label tiếng Việt có emoji cho mỗi nhóm)
- MAU_NHOM (Tailwind classes màu cho mỗi nhóm)
- NHAN_UU_TIEN (label tiếng Việt có emoji cho mỗi mức ưu tiên)
- MAU_UU_TIEN (Tailwind classes màu)
```

**Định nghĩa Hoàn Thành:**
- [ ] `tsc --noEmit` không lỗi type
- [ ] Tất cả types export được

---

#### TASK 1.3 — Sinh Dữ Liệu JSON (Mock Data)
**Thời gian:** 60 phút  
**Người làm:** AI (Claude Code)  
**AI hỗ trợ:** Claude Code

> **Dùng 4 prompts đã có sẵn trong TECHNICAL_SPEC.md §11**

**Bước thực hiện:**

**Bước 1 — Sinh nhanVien.json (thủ công, 5 phút):**
```json
// src/data/nhanVien.json
[
  { "id": "NV001", "ten": "Nguyễn Thị Minh" },
  { "id": "NV002", "ten": "Trần Văn Hùng" },
  { "id": "NV003", "ten": "Lê Thị Lan" },
  { "id": "NV004", "ten": "Phạm Quốc Bảo" },
  { "id": "NV005", "ten": "Võ Thị Hương" },
  { "id": "NV006", "ten": "Đặng Minh Tuấn" },
  { "id": "NV007", "ten": "Bùi Thị Thu" },
  { "id": "NV008", "ten": "Hoàng Văn Nam" }
]
```

**Bước 2 — Dùng Prompt 1 (TECHNICAL_SPEC §11) → Sinh khachHang.json (200 khách)**

**Bước 3 — Dùng Prompt 2 (TECHNICAL_SPEC §11) → Sinh donHang.json (600+ đơn)**

**Bước 4 — Dùng Prompt 3 (TECHNICAL_SPEC §11) → Sinh ghiChuChamSoc.json (150+ ghi chú)**

**Bước 5 — Dùng Prompt 4 (TECHNICAL_SPEC §11) → Sinh 10 khách đặc biệt, thêm vào khachHang.json**

**Định nghĩa Hoàn Thành:**
- [ ] `khachHang.json` có đúng 200+ bản ghi, đúng phân bổ nhóm
- [ ] `donHang.json` có 600+ bản ghi, liên kết đúng `ma_khach_hang`
- [ ] `ghiChuChamSoc.json` có 150+ bản ghi
- [ ] JSON hợp lệ (paste vào jsonlint.com không lỗi)

---

#### TASK 1.4 — Utils: Phân Loại + Ưu Tiên + Định Dạng
**Thời gian:** 30 phút  
**Người làm:** AI  
**AI hỗ trợ:** Copilot Agent

**Prompt cho AI:**
```
Tạo các file utils sau cho dự án CRM trang sức Việt Nam:

1. src/utils/phanLoai.ts
   - Hàm phanLoaiKhach(khach): NhomKhach
   - Thứ tự ưu tiên: da-mat → khong-hoat-dong → vip → than-thiet → tiem-nang → mot-lan
   - Dùng NGUONG_PHAN_LOAI từ constants

2. src/utils/uuTien.ts
   - Hàm tinhUuTien(nhom, soNgay): MucUuTien
   - VIP + >60 ngày → CAO; Thân Thiết + >60 ngày → CAO
   - Tiềm Năng + >14 ngày → CAO; Không HĐ → TRUNG_BINH
   - Mua Một Lần + >30 ngày → TRUNG_BINH; Đã Mất → THAP

3. src/utils/dinhDang.ts
   - dinhDangTien(so: number): string
     → >= 1.000.000: "32 triệu" hoặc "32,5 triệu"
     → < 1.000.000: "500.000đ"
   - dinhDangNgay(ngay: string): string → "20/12/2025"
   - dinhDangSoNgay(soNgay: number): string
     → 0: "Hôm nay" | 1: "Hôm qua" | <30: "X ngày trước"
     → >=30: "X tháng trước" | >=365: "X năm trước"

4. src/utils/nhiemVuChamSoc.ts
   - QUY_TAC_THEO_DOI theo nhóm
   - Hàm canTheoDoi(khach): boolean
   - Hàm taoNhiemVuChamSoc(danhSachKhach): NhiemVuChamSoc[]
   - Sort theo: CAO → TRUNG_BINH → THAP, rồi so_ngay_chua_mua giảm dần
```

**Định nghĩa Hoàn Thành:**
- [ ] `tsc --noEmit` không lỗi
- [ ] Test nhanh: `phanLoaiKhach({tong_chi_tieu: 25000000, so_don_hang: 1, so_ngay_chua_mua: 10})` → `'vip'`
- [ ] `dinhDangTien(32000000)` → `'32 triệu'`

---

#### TASK 1.5 — Data Index + Zustand Stores
**Thời gian:** 40 phút  
**Người làm:** AI  
**AI hỗ trợ:** Copilot Agent

**Prompt cho AI:**
```
Tạo src/data/index.ts:
- Import khachHang.json, donHang.json, ghiChuChamSoc.json, nhanVien.json
- Hàm layTatCaKhachHang(): KhachHang[] — trả về khách đã có nhom + muc_uu_tien từ JSON
- Hàm layDonHangCuaKhach(maKhachHang: string): DonHang[]
- Hàm soKhachCuaNhanVien(maNhanVien: string): number
- Export danhSachNhanVien

Tạo src/store/cheDoxemStore.ts với Zustand:
- State: cheDo (mặc định 'quan-ly'), nhanVienDuocChon (null)
- Actions: chuyenSangQuanLy(), chuyenSangNhanVien(nhanVien)
- Helpers: laQuanLy(), laNhanVien(), tenHienThi()

Tạo src/store/ghiChuStore.ts:
- State: danhSachGhiChu (khởi tạo từ ghiChuChamSoc.json)
- Actions: themGhiChu(ghiChu), capNhatTrangThai(id, trangThai)
- Getter: layGhiChuCuaKhach(maKhachHang)

Tạo src/store/locStore.ts:
- State: nhomKhach, nhanVien, soNgayChuaMua, mucUuTien (tất cả mặc định 'tat-ca')
- Actions: datLoc(truong, giaTri), xoaLoc()

Tạo src/hooks/useDuLieuTheoCheDo.ts:
- Dùng cheDoxemStore + layTatCaKhachHang()
- Return: { khachHienThi, laQuanLy }
- Nếu cheDo = 'quan-ly' → trả tất cả khách
- Nếu cheDo = 'nhan-vien' → filter theo ma_nhan_vien
```

**Định nghĩa Hoàn Thành:**
- [ ] `useCheDoxemStore()` hoạt động trong component
- [ ] `useDuLieuTheoCheDo()` trả đúng số lượng khách theo chế độ

---

### Buổi Chiều (4 tiếng) — Layout + Dashboard + View Mode

---

#### TASK 1.6 — App Layout + Routing
**Thời gian:** 30 phút  
**Người làm:** AI  
**AI hỗ trợ:** Copilot Agent

**Prompt cho AI:**
```
Tạo routing và layout cho CRM Chăm Sóc Khách Hàng:

src/App.tsx:
- React Router v6
- Các route: / → /tong-quan, /tong-quan, /khach-hang, /cham-soc-khach-hang, /khach-hang/:id
- KHÔNG có route /dang-nhap
- Lazy load tất cả pages với React.lazy + Suspense
- Suspense fallback: spinner đơn giản với text "Đang tải..."

src/components/layout/AppLayout.tsx:
- Flex layout: ThanhBen (trái, w-64) + main content (phải, flex-1)
- Header sticky top
- Outlet cho nội dung trang
- Responsive: sidebar collapse trên mobile (<768px)

src/main.tsx:
- Wrap với BrowserRouter
- Không có AuthProvider, không có UserProvider
```

**Định nghĩa Hoàn Thành:**
- [ ] Navigate giữa các route hoạt động
- [ ] Layout render đúng sidebar + header + content

---

#### TASK 1.7 — Header + View Mode Switcher
**Thời gian:** 50 phút  
**Người làm:** AI  
**AI hỗ trợ:** Copilot Agent

**Prompt cho AI:**
```
Tạo 2 components cho CRM Chăm Sóc Khách Hàng:

1. src/components/view-mode/ViewModeSwitcher.tsx
Dropdown chọn chế độ xem, nằm ở giữa Header:
- Trigger button: hiện "👔 Quản Lý" (nền xanh đậm) hoặc "👤 [Tên NV]" (nền xanh nhạt)
- Dropdown menu:
  + Item đầu: "👔 Quản Lý — Xem toàn bộ công ty" (check icon nếu đang chọn)
  + Separator + label "NHÂN VIÊN"
  + 8 nhân viên: "👤 [Tên] — X khách" (check icon nếu đang chọn)
- Khi chọn → gọi chuyenSangQuanLy() hoặc chuyenSangNhanVien()
- Transition mượt khi dropdown mở/đóng
- Dùng shadcn DropdownMenu

2. src/components/layout/Header.tsx
- Bên trái: "🏪 CRM Chăm Sóc Khách Hàng" (font bold)
- Giữa: <ViewModeSwitcher />
- Bên phải: badge "🔬 Prototype Demo" (nền vàng nhạt, border vàng)
- Sticky top, border-b, bg-white, shadow-sm, z-50
- Height: h-16

3. src/components/layout/ThanhBen.tsx
- Menu thay đổi theo cheDo (dùng useCheDoxemStore)
- Chế độ Quản Lý: Tổng Quan, Khách Hàng, Chăm Sóc KH, Báo Cáo NV
- Chế độ Nhân Viên: Tổng Quan, Khách Của Tôi, Nhiệm Vụ Hôm Nay
- Active state: nền xanh nhạt + text xanh đậm
- Icons từ lucide-react
- Transition mượt khi chuyển chế độ (menu tự đổi)
```

**Định nghĩa Hoàn Thành:**
- [ ] Dropdown hiển thị đúng 8 nhân viên kèm số khách
- [ ] Chuyển chế độ → menu sidebar đổi ngay, không reload
- [ ] Button đổi màu đúng (đậm = Quản Lý, nhạt = Nhân Viên)

---

#### TASK 1.8 — Dashboard: Chế Độ Quản Lý
**Thời gian:** 60 phút  
**Người làm:** AI  
**AI hỗ trợ:** Copilot Agent

**Prompt cho AI:**
```
Tạo trang Tổng Quan cho CRM trang sức:

src/components/tong-quan/TheChiSo.tsx:
- Props: tieuDe, giaTri, moTa (optional), icon, mauSac, onClick (optional)
- Card style: rounded-xl border shadow-sm hover:shadow-md transition
- Khi có onClick: cursor-pointer, hover effect nhẹ
- Hiện số lớn (giaTri), tiêu đề nhỏ bên dưới, moTa nhỏ hơn nữa

src/components/tong-quan/PhanBoNhomKhach.tsx:
- Hiển thị 6 nhóm theo danh sách (không cần chart thật)
- Mỗi dòng: [emoji + Tên nhóm] [Số lượng] [Thanh progress] [%]
- Màu thanh progress theo màu nhóm
- Click vào dòng → navigate đến /cham-soc-khach-hang?nhom=[nhom]

src/components/tong-quan/BangChamSocHomNay.tsx:
- Bảng 5 dòng đầu của danh sách cần chăm sóc hôm nay
- Cột: Tên KH, Nhóm (badge), Số ngày chưa mua, Ưu tiên (badge), Nhân viên
- Nút "Xem tất cả →" → navigate đến /cham-soc-khach-hang

src/pages/TongQuan/TongQuanQuanLy.tsx:
- 4 thẻ chỉ số: Tổng KH, VIP, Không Hoạt Động, Cần Chăm Sóc Hôm Nay
- Click "Không HĐ" → navigate /cham-soc-khach-hang?nhom=khong-hoat-dong
- Click "VIP" → navigate /cham-soc-khach-hang?nhom=vip
- PhanBoNhomKhach
- BangChamSocHomNay

src/pages/TongQuan/TongQuanNhanVien.tsx:
- 3 thẻ: KH Của Tôi, Cần Chăm Sóc, VIP Của Tôi
- PhanBoNhomKhach (chỉ khách của NV đó)
- BangChamSocHomNay (chỉ nhiệm vụ của NV đó)

src/pages/TongQuan/index.tsx:
- Dùng useDuLieuTheoCheDo()
- Nếu laQuanLy → TongQuanQuanLy
- Nếu không → TongQuanNhanVien
```

**Định nghĩa Hoàn Thành:**
- [ ] 4 thẻ chỉ số hiển thị đúng số từ JSON
- [ ] Click thẻ → navigate đến danh sách đã filter
- [ ] Chuyển chế độ Nhân Viên → số liệu đổi ngay

---

#### TASK 1.9 — Deploy Lần 1 (Preview)
**Thời gian:** 20 phút  
**Người làm:** Bạn

**Bước thực hiện:**
```bash
# 1. Tạo repo GitHub
gh repo create Phong-Vo-Alliance/crm-cham-soc-khach-hang --private

# 2. Push code
git init
git add .
git commit -m "feat: khởi tạo dự án CRM - Day 1 Buổi Sáng"
git remote add origin https://github.com/Phong-Vo-Alliance/crm-cham-soc-khach-hang.git
git push -u origin main

# 3. Kết nối Vercel
# → vercel.com → New Project → Import từ GitHub
# → Framework: Vite → Deploy
```

**vercel.json (thêm vào root):**
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/" }]
}
```

**Định nghĩa Hoàn Thành:**
- [ ] Vercel deploy thành công, không lỗi build
- [ ] URL preview hoạt động: `crm-cham-soc-khach-hang.vercel.app`
- [ ] Dashboard hiển thị được trên URL live

---

### Tổng Kết Day 1

| Task | Thời gian | Người làm | Trạng thái |
|---|---|---|---|
| 1.1 Khởi tạo dự án | 30 phút | Bạn + AI | ⬜ |
| 1.2 TypeScript Types & Constants | 20 phút | AI | ⬜ |
| 1.3 Sinh Dữ Liệu JSON | 60 phút | AI (Claude) | ⬜ |
| 1.4 Utils: Phân loại + Format | 30 phút | AI | ⬜ |
| 1.5 Data Index + Stores | 40 phút | AI | ⬜ |
| 1.6 App Layout + Routing | 30 phút | AI | ⬜ |
| 1.7 Header + View Mode Switcher | 50 phút | AI | ⬜ |
| 1.8 Dashboard | 60 phút | AI | ⬜ |
| 1.9 Deploy Lần 1 | 20 phút | Bạn | ⬜ |
| **Tổng** | **~6 tiếng** | | |

**Kết quả cuối Day 1:**
- ✅ App chạy được trên Vercel
- ✅ View Mode Switcher hoạt động
- ✅ Dashboard đầy đủ số liệu từ JSON
- ✅ 200 khách hàng trong hệ thống

---

## DAY 2 — Màn Hình Chính & Polish & Deploy

### Buổi Sáng (4 tiếng) — Danh Sách + Hồ Sơ

---

#### TASK 2.1 — Trang Danh Sách Chăm Sóc
**Thời gian:** 90 phút  
**Người làm:** AI  
**AI hỗ trợ:** Copilot Agent

**Prompt cho AI:**
```
Tạo trang Danh Sách Chăm Sóc Khách Hàng:

src/components/bang/BangChamSoc.tsx:
Bảng hiển thị danh sách khách cần chăm sóc:
- Cột 1: Tên KH (bold) + số điện thoại (muted, bên dưới)
- Cột 2: Nhóm — Badge màu (dùng NHAN_NHOM + MAU_NHOM)
- Cột 3: Lần Mua Gần Nhất — dùng dinhDangNgay()
- Cột 4: Tổng Chi Tiêu — dùng dinhDangTien()
- Cột 5: Số Ngày Chưa Mua — số ngày, tô đỏ nếu vượt ngưỡng nhóm
- Cột 6: Ưu Tiên — Badge đỏ/vàng/xám
- Cột 7: Nhân Viên — chỉ hiện khi chế độ Quản Lý
- Cột 8: Thao Tác — 3 nút nhỏ: "Xem", "Đã Liên Hệ", "Ghi Chú"
Sortable: click header cột → sort tăng/giảm (Số Ngày, Tổng Chi Tiêu)
Hover row: nền xám nhạt
Empty state: icon + "Không có khách nào cần chăm sóc hôm nay 🎉"

src/components/DanhSachChamSoc/BoDaoLoc.tsx:
Thanh bộ lọc ngang:
- Select "Nhóm khách": Tất cả / VIP / Thân Thiết / Tiềm Năng / Mua Một Lần / Không HĐ / Đã Mất
- Select "Số ngày chưa mua": Tất cả / Dưới 30 / 30–60 ngày / 60–90 ngày / Trên 90 ngày
- Select "Mức ưu tiên": Tất cả / Cao / Trung Bình / Thấp
- Select "Nhân viên": (chỉ hiện khi chế độ Quản Lý)
- Nút "Xoá bộ lọc" (chỉ hiện khi có filter đang áp dụng)
- Hiện số kết quả: "Đang hiển thị X khách"

src/pages/DanhSachChamSoc/index.tsx:
- useDuLieuTheoCheDo() + useLocStore()
- Đọc query params từ URL (?nhom=vip) → set filter tương ứng khi load trang
- Tính nhiệm vụ = taoNhiemVuChamSoc(khachHienThi) + apDungBoDaoLoc()
- Render BoDaoLoc + BangChamSoc
- Tiêu đề trang: "Danh Sách Chăm Sóc Khách Hàng" + số nhiệm vụ
```

**Định nghĩa Hoàn Thành:**
- [ ] Bảng hiển thị đúng dữ liệu từ JSON
- [ ] Click từ Dashboard → filter đúng nhóm
- [ ] Sort theo cột hoạt động
- [ ] Cột Nhân Viên ẩn/hiện đúng theo chế độ xem
- [ ] Bộ lọc hoạt động, số kết quả cập nhật realtime

---

#### TASK 2.2 — Trang Hồ Sơ Khách Hàng
**Thời gian:** 90 phút  
**Người làm:** AI  
**AI hỗ trợ:** Copilot Agent

**Prompt cho AI:**
```
Tạo trang Hồ Sơ Khách Hàng 360° cho CRM trang sức:

src/pages/HoSoKhachHang/index.tsx:
- Route: /khach-hang/:id
- Dùng useParams() lấy id
- Tìm khách trong khachHienThi (từ useDuLieuTheoCheDo)
- Nếu không tìm thấy: hiện "Không tìm thấy khách hàng" + nút quay lại
- Layout 2 vùng: header thông tin + 3 tabs bên dưới

Header thông tin:
- Nút "← Quay lại" (navigate(-1))
- Tên KH (text-2xl bold) + Badge nhóm
- 4 thẻ thống kê ngang: Tổng Chi Tiêu | Số Đơn Hàng | Lần Mua Cuối | Mức Ưu Tiên

src/pages/HoSoKhachHang/LichSuMuaHang.tsx:
Tab "Lịch Sử Mua Hàng":
- Bảng: Ngày | Sản Phẩm | Danh Mục | Giá Trị
- Dùng layDonHangCuaKhach(id)
- Sort theo ngày mới nhất trước
- Tổng ở cuối: "Tổng X đơn hàng | Tổng giá trị: X triệu"
- Empty state nếu chưa có đơn

src/pages/HoSoKhachHang/LichSuChamSoc.tsx:
Tab "Lịch Sử Chăm Sóc":
- Timeline dọc (dùng CSS border-left)
- Mỗi item: [Ngày + Nhân viên] [Nội dung ghi chú] [Badge trạng thái] [Lịch hẹn nếu có]
- Badge trạng thái: Đã Liên Hệ (xanh) / Đã Hẹn (tím) / Chờ Xử Lý (vàng)
- Dùng layGhiChuCuaKhach(id) từ ghiChuStore
- Sort theo ngày mới nhất trước
- Empty state: "Chưa có ghi chú chăm sóc nào"

Tab "Thông Tin Liên Hệ":
- Số điện thoại (có thể click để copy)
- Email
- Ngày tạo tài khoản
- Nhân viên phụ trách

Action buttons (bottom sticky bar):
- "📝 Thêm Ghi Chú Chăm Sóc" (primary)
- "📅 Đặt Lịch Theo Dõi" (secondary)
```

**Định nghĩa Hoàn Thành:**
- [ ] Navigate từ Danh Sách → Hồ Sơ hoạt động
- [ ] 4 thẻ thống kê hiển thị đúng
- [ ] Timeline chăm sóc hiển thị ghi chú từ JSON
- [ ] Tab chuyển mượt không reload

---

#### TASK 2.3 — Modal Thêm Ghi Chú Chăm Sóc
**Thời gian:** 40 phút  
**Người làm:** AI  
**AI hỗ trợ:** Copilot Agent

**Prompt cho AI:**
```
Tạo 2 modal cho CRM:

src/components/modal/ModalThemGhiChu.tsx:
- Dùng shadcn Dialog
- Tiêu đề: "Thêm Ghi Chú — [Tên Khách Hàng]"
- Form fields:
  + Textarea "Nội dung ghi chú" (required, placeholder: "Nhập nội dung chăm sóc...")
  + Select "Trạng thái": Đã Liên Hệ / Đã Hẹn / Chờ Xử Lý
  + Input date "Ngày hẹn tiếp theo" (optional, chỉ hiện khi chọn "Đã Hẹn")
- Nút: "Huỷ" + "Lưu Ghi Chú" (disabled khi textarea rỗng)
- Khi lưu: gọi themGhiChu() từ ghiChuStore → đóng modal → hiển thị ghi chú mới ngay

src/components/modal/ModalDatLich.tsx:
- Dùng shadcn Dialog
- Tiêu đề: "Đặt Lịch Theo Dõi — [Tên Khách Hàng]"
- Form:
  + Input date "Ngày hẹn" (required, không chọn ngày trong quá khứ)
  + Textarea "Ghi chú nhanh" (optional)
- Nút: "Huỷ" + "Xác Nhận"
- Khi lưu: tạo GhiChuChamSoc với trang_thai = 'DA_HEN'

Cả 2 modal đều:
- Đóng khi click ngoài hoặc nhấn Escape
- Animation slide-in mượt (shadcn mặc định)
- Không reset form khi đóng (giữ lại nếu lỡ đóng nhầm)
```

**Định nghĩa Hoàn Thành:**
- [ ] Thêm ghi chú → hiển thị ngay trong timeline
- [ ] Trạng thái badge đúng màu
- [ ] Form validation hoạt động (không lưu khi rỗng)

---

### Buổi Chiều (4 tiếng) — Trang Khách Hàng + Polish + Deploy

---

#### TASK 2.4 — Trang Danh Sách Khách Hàng (Admin)
**Thời gian:** 40 phút  
**Người làm:** AI  
**AI hỗ trợ:** Copilot Agent

**Prompt cho AI:**
```
Tạo trang Khách Hàng (chỉ hiển thị đầy đủ ở chế độ Quản Lý):

src/components/bang/BangKhachHang.tsx:
Bảng tất cả khách hàng:
- Cột: Tên KH + SĐT | Nhóm | Tổng Chi Tiêu | Số Đơn | Lần Mua Cuối | Số Ngày | NV Phụ Trách | Thao Tác
- Nút thao tác: "Xem Hồ Sơ"
- Sortable: Tổng Chi Tiêu (mặc định giảm dần), Số Ngày
- Phân trang đơn giản: hiện 20 dòng/trang, nút Trước/Sau
- Search nhanh: ô tìm kiếm theo tên hoặc SĐT

src/pages/KhachHang/index.tsx:
- Tiêu đề: "Tất Cả Khách Hàng" + số lượng
- Thanh filter: Nhóm + Nhân Viên + Ưu Tiên
- Ô tìm kiếm
- BangKhachHang
- Nếu chế độ Nhân Viên: redirect về /khach-hang (danh sách khách của NV đó)
```

**Định nghĩa Hoàn Thành:**
- [ ] Bảng 200 khách hiển thị đúng
- [ ] Search hoạt động realtime
- [ ] Phân trang hoạt động

---

#### TASK 2.5 — Polish: Responsive + Empty States + Loading
**Thời gian:** 50 phút  
**Người làm:** AI  
**AI hỗ trợ:** Copilot Agent

**Prompt cho AI:**
```
Polish toàn bộ app CRM:

1. Responsive cho mobile (≥320px):
   - Header: ẩn text logo trên mobile, chỉ giữ icon + ViewModeSwitcher
   - Sidebar: ẩn trên mobile (<768px), thêm hamburger menu
   - Bảng: horizontal scroll trên mobile
   - Cards: 2 cột trên mobile, 4 cột trên desktop

2. Empty states cho mọi trang:
   - Không có nhiệm vụ: "🎉 Tuyệt vời! Không có khách nào cần chăm sóc hôm nay."
   - Không có kết quả filter: "🔍 Không tìm thấy kết quả phù hợp. Thử thay đổi bộ lọc."
   - Không có lịch sử mua: "🛍️ Chưa có lịch sử mua hàng."
   - Không có ghi chú: "📝 Chưa có ghi chú chăm sóc nào."

3. Loading states:
   - Skeleton loader cho bảng (3 dòng placeholder khi đang tính toán)
   - Spinner cho Suspense fallback

4. Prototype banner:
   Thêm banner nhỏ ở bottom của trang:
   "🔬 Prototype Demo · Dữ liệu mô phỏng từ KiotViet · Không kết nối database"
   Style: fixed bottom, bg-amber-50, text-amber-700, text nhỏ, có thể đóng lại

5. Breadcrumb:
   - Dashboard: "Tổng Quan"
   - Care List: "Chăm Sóc Khách Hàng"
   - Profile: "Khách Hàng > [Tên KH]"
```

**Định nghĩa Hoàn Thành:**
- [ ] Mobile xem được, không bị overflow
- [ ] Tất cả empty states hiển thị đúng chỗ
- [ ] Prototype banner hiển thị và có thể đóng

---

#### TASK 2.6 — Kiểm Tra Luồng Demo
**Thời gian:** 40 phút  
**Người làm:** Bạn  
**AI hỗ trợ:** Claude Code (debug nếu lỗi)

**Checklist luồng demo (6 bước):**

```
Bước 1: Mở app
  □ Vào thẳng Dashboard, chế độ Quản Lý (không có màn hình đăng nhập)
  □ 4 thẻ chỉ số hiển thị đúng số (tổng ~210 khách)
  □ Phân bổ 6 nhóm hiển thị đúng tỷ lệ

Bước 2: Demo chế độ Quản Lý
  □ Click thẻ "Không Hoạt Động" → mở Danh Sách đã filter sẵn nhóm "Không HĐ"
  □ Bảng hiển thị đúng, có badge màu, có số ngày tô đỏ
  □ Sort theo Số Ngày → khách lâu nhất lên đầu

Bước 3: Xem Hồ Sơ Khách Hàng
  □ Click "Xem" một khách VIP + Không HĐ
  □ Hồ sơ hiển thị: tên, số điện thoại, 4 thẻ thống kê
  □ Tab Lịch Sử Mua Hàng: có ít nhất 1-2 đơn trang sức
  □ Tab Lịch Sử Chăm Sóc: có timeline ghi chú

Bước 4: Thêm ghi chú
  □ Click "Thêm Ghi Chú" → modal mở
  □ Nhập nội dung + chọn "Đã Liên Hệ" → Lưu
  □ Ghi chú mới xuất hiện ngay đầu timeline ✅

Bước 5: Chuyển sang Nhân Viên
  □ Click dropdown → chọn "Nguyễn Thị Minh"
  □ Header đổi: "👤 Nguyễn Thị Minh"
  □ Dashboard đổi ngay: số khách nhỏ hơn (chỉ của Minh)
  □ Menu sidebar đổi: "Nhiệm Vụ Hôm Nay" thay cho "Chăm Sóc KH"

Bước 6: Chuyển lại Quản Lý
  □ Click → "👔 Quản Lý" → toàn bộ data trở về
  □ Không reload trang, chuyển tức thì
```

**Bug tracker nhanh:**
```
□ Lỗi gì:
□ Ở trang nào:
□ Cách fix: [Prompt cho Claude Code]
```

---

#### TASK 2.7 — Final Deploy + Vercel Config
**Thời gian:** 20 phút  
**Người làm:** Bạn

**Bước thực hiện:**
```bash
# Build kiểm tra local trước
npm run build
npm run preview

# Push lên GitHub → Vercel tự deploy
git add .
git commit -m "feat: hoàn thiện prototype CRM - Day 2"
git push origin main
```

**Kiểm tra trên Vercel:**
- [ ] Build log không có lỗi
- [ ] Bundle size < 500KB gzipped
- [ ] URL live hoạt động: `crm-prototype.vercel.app`
- [ ] Test trên mobile (Chrome DevTools)
- [ ] Test luồng demo 6 bước trên URL live

**Cấu hình domain (tuỳ chọn):**
```
Vercel Dashboard → Settings → Domains
→ Thêm: crm-prototype.vercel.app
```

---

#### TASK 2.8 — Viết README.md Demo
**Thời gian:** 20 phút  
**Người làm:** AI  
**AI hỗ trợ:** Copilot Agent

**Prompt cho AI:**
```
Viết README.md cho dự án CRM Chăm Sóc Khách Hàng prototype, hoàn toàn tiếng Việt:

Nội dung:
1. Tiêu đề + badge (Prototype | Vercel | React + TypeScript)
2. Mô tả ngắn: CRM chăm sóc khách hàng ngành trang sức đá quý
3. Link demo: [URL Vercel]
4. Hướng dẫn demo nhanh (6 bước đơn giản)
5. Tính năng chính (bullet points)
6. Tech stack
7. Hướng dẫn chạy local (npm install + npm run dev)
8. Lưu ý: "Đây là bản prototype - dữ liệu mô phỏng, không kết nối database"
```

---

### Tổng Kết Day 2

| Task | Thời gian | Người làm | Trạng thái |
|---|---|---|---|
| 2.1 Danh Sách Chăm Sóc | 90 phút | AI | ⬜ |
| 2.2 Hồ Sơ Khách Hàng | 90 phút | AI | ⬜ |
| 2.3 Modal Ghi Chú | 40 phút | AI | ⬜ |
| 2.4 Danh Sách Khách Hàng | 40 phút | AI | ⬜ |
| 2.5 Polish + Responsive | 50 phút | AI | ⬜ |
| 2.6 Kiểm Tra Luồng Demo | 40 phút | Bạn | ⬜ |
| 2.7 Final Deploy | 20 phút | Bạn | ⬜ |
| 2.8 README.md | 20 phút | AI | ⬜ |
| **Tổng** | **~6,5 tiếng** | | |

---

## Tổng Hợp Toàn Sprint

### Timeline Trực Quan

```
DAY 1
─────────────────────────────────────────────────────────────
08:00  ████ 1.1 Setup (30p)
08:30  ██ 1.2 Types (20p)
08:50  ██████ 1.3 Mock Data JSON (60p)
09:50  ███ 1.4 Utils (30p)
10:20  ████ 1.5 Stores (40p)
11:00  [Break 30p]
11:30  ███ 1.6 Layout + Routing (30p)
12:00  █████ 1.7 Header + View Mode (50p)
13:00  [Break 60p]
14:00  ██████ 1.8 Dashboard (60p)
15:00  ██ 1.9 Deploy #1 (20p)
15:20  [Buffer / Review / Debug]
─────────────────────────────────────────────────────────────
DAY 2
─────────────────────────────────────────────────────────────
08:00  █████████ 2.1 Danh Sách Chăm Sóc (90p)
09:30  █████████ 2.2 Hồ Sơ Khách Hàng (90p)
11:00  [Break 30p]
11:30  ████ 2.3 Modal Ghi Chú (40p)
12:10  [Break 60p]
13:10  ████ 2.4 Danh Sách KH (40p)
13:50  █████ 2.5 Polish (50p)
14:40  ████ 2.6 Kiểm Tra Demo (40p)
15:20  ██ 2.7 Deploy Final (20p)
15:40  ██ 2.8 README (20p)
16:00  ✅ XONG
─────────────────────────────────────────────────────────────
```

### Deliverables Cuối Sprint

| Hạng mục | Mô tả | Trạng thái |
|---|---|---|
| 🌐 URL Live | `crm-prototype.vercel.app` | ⬜ |
| 📊 Dashboard | Tổng quan với View Mode Switcher | ⬜ |
| 📋 Danh Sách Chăm Sóc | Bộ lọc + bảng + sort | ⬜ |
| 👤 Hồ Sơ Khách Hàng | 360° view + timeline | ⬜ |
| 📝 Ghi Chú Chăm Sóc | Modal + lưu vào store | ⬜ |
| 👥 Danh Sách Khách Hàng | Admin view | ⬜ |
| 🔄 View Mode Switcher | Quản Lý ↔ 8 Nhân Viên | ⬜ |
| 📦 Mock Data | 200 KH + 600 đơn + 150 ghi chú | ⬜ |
| 📱 Responsive | Mobile-friendly | ⬜ |
| 📄 README.md | Hướng dẫn demo | ⬜ |

---

## Quy Tắc Làm Việc Với AI

### Cách Prompt Hiệu Quả

```
✅ TỐT:
"Tạo component TheChiSo.tsx theo spec sau: [chi tiết]
 Dùng TypeScript strict, Tailwind CSS, shadcn/ui
 Label tiếng Việt, không dùng từ tiếng Anh trong UI"

❌ TRÁNH:
"Tạo một card component đẹp"
(quá chung chung, AI sẽ tạo ra thứ không khớp)
```

### Khi AI Tạo Code Bị Lỗi

```
1. Copy thông báo lỗi
2. Prompt: "File [tên file] bị lỗi: [paste lỗi].
            Đây là code hiện tại: [paste code].
            Hãy sửa lỗi và giải thích nguyên nhân."
```

### Phân Công AI Theo Loại Task

| Loại Task | Dùng AI nào |
|---|---|
| Sinh code component, store, utils | Copilot Agent |
| Sinh mock data JSON phức tạp | Claude Code |
| Debug lỗi logic phức tạp | Claude Code |
| Refactor, tối ưu code | Copilot Agent |
| Viết tài liệu, README | Copilot Chat |

---

## Xử Lý Rủi Ro

| Rủi ro | Xác suất | Cách xử lý |
|---|---|---|
| JSON mock data không hợp lệ | Trung bình | Dùng jsonlint.com kiểm tra ngay sau khi sinh |
| Type mismatch giữa JSON và TypeScript | Cao | Chạy `tsc --noEmit` sau mỗi task |
| Vercel build lỗi | Thấp | Chạy `npm run build` local trước khi push |
| AI sinh UI tiếng Anh | Trung bình | Nhấn mạnh "100% tiếng Việt" trong mọi prompt |
| Component render chậm (200 khách) | Thấp | Dùng `useMemo` — đã có trong spec |
| View Mode Switcher không filter đúng | Trung bình | Test ngay sau Task 1.7 + 1.8 |

---

## Định Nghĩa "Prototype Thành Công"

Demo được coi là **thành công để thuyết phục khách** khi:

```
✅ Mở URL → vào thẳng Dashboard, không có màn hình đăng nhập
✅ Số liệu trông thực tế: ~200 khách, tên Việt, sản phẩm trang sức
✅ Click Không Hoạt Động → danh sách filter đúng
✅ Xem Hồ Sơ → thấy lịch sử mua: "Vòng Ngọc Bích", "Chuỗi Ngọc Trai"...
✅ Thêm ghi chú → xuất hiện ngay, không cần reload
✅ Chuyển chế độ Quản Lý ↔ Nhân Viên → đổi ngay, số liệu thay đổi rõ ràng
✅ Chạy mượt trên mobile
✅ Không có lỗi console khi demo
```

---

*Project Plan v1.0 — CRM Chăm Sóc Khách Hàng Prototype*
*Sprint 2 ngày | 1 người + AI | Vercel Deploy*