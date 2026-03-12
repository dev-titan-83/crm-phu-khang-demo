# CRM Chăm Sóc Khách Hàng — Product Blueprint

**Sản phẩm:** CRM Chăm Sóc Khách Hàng — Ngành Trang Sức & Đá Quý
**Phiên bản:** 1.3
**Ngày:** 2026-03-12
**Trạng thái:** Prototype Demo
**Thay đổi v1.3:** Xác định bộ màu chủ đạo — Option A: Emerald + Gold

> ⚠️ **Prototype Notice:** Bản demo nhanh để thuyết phục khách hàng.
> Toàn bộ UI bằng **tiếng Việt**. Dữ liệu từ **JSON file tĩnh** — không kết nối database.
> **Không có màn hình đăng nhập** — chuyển chế độ xem trực tiếp trên Header.

---

## Mục Lục

1. [Tóm Tắt Điều Hành](#1-tóm-tắt-điều-hành)
2. [Bối Cảnh Doanh Nghiệp](#2-bối-cảnh-doanh-nghiệp)
3. [Vấn Đề Cần Giải Quyết](#3-vấn-đề-cần-giải-quyết)
4. [Giải Pháp Đề Xuất](#4-giải-pháp-đề-xuất)
5. [Kiến Trúc Hệ Thống](#5-kiến-trúc-hệ-thống)
6. [Mô Hình Dữ Liệu](#6-mô-hình-dữ-liệu)
7. [Luồng Nghiệp Vụ Chính](#7-luồng-nghiệp-vụ-chính)
8. [Chiến Lược Phân Loại Khách Hàng](#8-chiến-lược-phân-loại-khách-hàng)
9. [Chế Độ Xem & Phân Quyền](#9-chế-độ-xem--phân-quyền)
10. [Cấu Trúc Điều Hướng UI](#10-cấu-trúc-điều-hướng-ui)
11. [Hệ Thống Màu Sắc & Thiết Kế](#11-hệ-thống-màu-sắc--thiết-kế)
12. [Thiết Kế Màn Hình](#12-thiết-kế-màn-hình)
13. [Luồng Demo Prototype](#13-luồng-demo-prototype)
14. [Phạm Vi MVP](#14-phạm-vi-mvp)
15. [Triển Khai](#15-triển-khai)
16. [Lộ Trình Tương Lai](#16-lộ-trình-tương-lai)

---

## 1. Tóm Tắt Điều Hành

**CRM Chăm Sóc Khách Hàng** là hệ thống chuyên biệt cho doanh nghiệp kinh doanh **trang sức và đá quý** (vòng ngọc, chuỗi ngọc, nhẫn, bông tai, ngọc trai, đá phong thủy...).

Hệ thống **không thay thế KiotViet** mà hoạt động như một **lớp CRM bổ sung** — tập trung vào phát hiện khách cần chăm sóc, phân loại giá trị khách hàng và hỗ trợ đội sales làm việc có hệ thống.

**Giá Trị Cốt Lõi:**
> Giúp doanh nghiệp phát hiện khách lâu chưa quay lại, ưu tiên chăm sóc đúng người đúng lúc — tăng tỷ lệ quay lại và tối ưu doanh thu.

---

## 2. Bối Cảnh Doanh Nghiệp

### 2.1 Thông Tin Doanh Nghiệp

| Thông số | Giá trị |
|---|---|
| Ngành | Trang sức & Đá quý (Vòng ngọc, Chuỗi ngọc, Nhẫn, Bông tai, Ngọc trai, Đá phong thủy) |
| Quy mô khách hàng | ~10.000 khách hàng/năm |
| Quy mô đội sales | ~100 nhân viên |
| Hệ thống POS hiện tại | KiotViet |
| Đặc điểm ngành | Giá trị đơn hàng cao, mua theo cảm xúc / dịp / phong thủy |

### 2.2 Hệ Thống Hiện Tại — KiotViet

KiotViet đã giải quyết tốt:
- ✅ Quản lý đơn hàng
- ✅ Quản lý khách hàng cơ bản
- ✅ Quản lý doanh thu

KiotViet **chưa hỗ trợ**:
- ❌ Phát hiện khách lâu chưa quay lại
- ❌ Phân loại khách hàng theo giá trị (RFM)
- ❌ Danh sách nhiệm vụ chăm sóc cho sales
- ❌ Tổng quan theo dõi hiệu quả chăm sóc

---

## 3. Vấn Đề Cần Giải Quyết

### 3.1 Các Vấn Đề Chính

| # | Vấn đề | Hệ quả |
|---|---|---|
| 1 | Không phát hiện được khách lâu chưa quay lại | Mất khách mà không hay biết |
| 2 | Sales phải nhớ thủ công khách cần chăm sóc | Bỏ sót khách, chăm sóc không đều |
| 3 | Không có danh sách nhiệm vụ chăm sóc | Sales không biết hôm nay cần làm gì |
| 4 | Không phân loại khách theo giá trị | Lãng phí thời gian chăm sóc sai đối tượng |

### 3.2 Tác Động Kinh Doanh

> **20% khách hàng VIP tạo ra ~70% doanh thu**

---

## 4. Giải Pháp Đề Xuất

### 4.1 Định Vị Sản Phẩm

```
KiotViet (POS)                    CRM Chăm Sóc Khách Hàng
─────────────────                 ────────────────────────────
Quản lý đơn hàng          ───►    Phân loại giá trị khách hàng
Quản lý doanh thu                 Phát hiện khách cần chăm sóc
Quản lý khách cơ bản              Danh sách nhiệm vụ cho sales
                                  Tổng quan & báo cáo
```

### 4.2 Tính Năng Cốt Lõi

| Tính năng | Mô tả |
|---|---|
| **Phân loại khách hàng** | Tự động phân loại theo RFM (6 nhóm) |
| **Phát hiện cần chăm sóc** | Quét hàng ngày, phát hiện khách cần liên hệ |
| **Quản lý nhiệm vụ** | Tạo danh sách việc cần làm cho từng sales |
| **Hồ sơ khách 360°** | Lịch sử mua hàng + lịch sử chăm sóc đầy đủ |
| **Tổng quan quản lý** | Báo cáo tình trạng khách hàng cho quản lý |

---

## 5. Kiến Trúc Hệ Thống

```
┌───────────────────────────────────��────────────────────────┐
│                        KiotViet POS                        │
└──────────────────────────┬─────────────────────────────────┘
                           │ Xuất / Đồng bộ dữ liệu
                           ▼
┌────────────────────────────────────────────────────────────┐
│              Bộ Máy Tính Toán Chỉ Số Khách Hàng            │
└──────────────────────────┬─────────────────────────────────┘
                           │
             ┌─────────────┼─────────────┐
             ▼             ▼             ▼
   ┌──────────────┐ ┌──────────────┐ ┌─────────────────┐
   │  Phân Loại   │ │  Phát Hiện   │ │  Tạo Nhiệm Vụ  │
   └──────────────┘ └──────────────┘ └─────────────────┘
                           │
                           ▼
┌───────────────────────────────────────────��────────────────┐
│                 Giao Diện React (Vite)                      │
│         Màu chủ đạo: Emerald #1A5C45 + Gold #B8860B        │
└────────────────────────────────────────────────────────────┘
```

---

## 6. Mô Hình Dữ Liệu

*(Giữ nguyên từ v1.2)*

---

## 7. Luồng Nghiệp Vụ Chính

*(Giữ nguyên từ v1.2)*

---

## 8. Chiến Lược Phân Loại Khách Hàng

### 8.1 Framework: Mô Hình RFM

| Yếu tố | Ý nghĩa trong ngành trang sức |
|---|---|
| **R** — Recency | Thời gian không mua là dấu hiệu nguy hiểm nhất |
| **F** — Frequency | Tần suất thấp nhưng mỗi lần mua có giá trị lớn |
| **M** — Monetary | Phân hoá rõ: một đơn VIP có thể bằng 10 đơn thường |

### 8.2 Định Nghĩa Các Nhóm & Màu Sắc

| Nhóm | Điều kiện | Màu Badge | Chu kỳ | Ưu tiên |
|---|---|---|---|---|
| 👑 VIP | `>= 20tr` HOẶC `>= 5 đơn` | 🟡 Vàng `#B8860B` | 30 ngày | Rất cao |
| 💎 Thân Thiết | `>= 3 đơn` VÀ `>= 5tr` | 🟢 Emerald `#1A5C45` | 45 ngày | Cao |
| 🌟 Tiềm Năng | `1 đơn` VÀ `>= 5tr` | 🩵 Jade `#2D8A6B` | 14 ngày | Cao |
| 🛍️ Mua Một Lần | `1 đơn` VÀ `< 5tr` | ⚪ Xám `#9CA3AF` | 30 ngày | Trung bình |
| 😴 Không Hoạt Động | `> 90 ngày` | 🟠 Hổ Phách `#D97706` | Ngay lập tức | Trung bình |
| ❌ Đã Mất | `> 365 ngày` | 🔴 Hồng Đậm `#9F1239` | 6 tháng | Thấp |

> **Lưu ý:** Không Hoạt Động và Đã Mất **ghi đè** tất cả nhóm khác.

---

## 9. Chế Độ Xem & Phân Quyền

*(Giữ nguyên từ v1.2 — View Mode Switcher không đăng nhập)*

---

## 10. Cấu Trúc Điều Hướng UI

*(Giữ nguyên từ v1.2)*

---

## 11. Hệ Thống Màu Sắc & Thiết Kế

> **Bộ màu được chọn: Option A — Hoàng Kim Ngọc Bích**
> Lấy cảm hứng từ **vàng 18K + ngọc bích xanh lá** — 2 chất liệu phổ biến nhất trong ngành trang sức Việt Nam.

### 11.1 Bảng Màu Chính

| Vai trò | Tên màu | Mã HEX | Dùng cho |
|---|---|---|---|
| **Primary** | Emerald Deep | `#1A5C45` | Nút chính, sidebar active, header accent |
| **Primary Hover** | Jade Green | `#2D8A6B` | Hover state nút chính |
| **Primary Light** | Emerald Tint | `#F0FAF5` | Nền hover row, nền badge Thân Thiết |
| **Secondary** | Gold Warm | `#B8860B` | Badge VIP, accent quan trọng, icon VIP |
| **Secondary Light** | Gold Tint | `#FDFAEE` | Nền badge VIP, nền thẻ VIP |
| **Background** | Ivory Cream | `#FAF7F2` | Nền toàn trang |
| **Surface** | White Pearl | `#FFFFFF` | Card, modal, bảng |
| **Border** | Sand Beige | `#E8E0D5` | Đường viền card, divider |
| **Text Primary** | Charcoal | `#1C1C1E` | Tiêu đề, text quan trọng |
| **Text Secondary** | Stone Gray | `#6B7280` | Mô tả, label phụ |
| **Text Muted** | Warm Gray | `#9CA3AF` | Placeholder, text ít quan trọng |

### 11.2 Màu Badge Nhóm Khách Hàng

| Nhóm | Nền | Chữ | Viền |
|---|---|---|---|
| 👑 VIP | `#FDFAEE` (vàng rất nhạt) | `#92650A` (vàng đậm) | `#E9C46A` (vàng nhạt) |
| 💎 Thân Thiết | `#F0FAF5` (xanh ngọc rất nhạt) | `#1A5C45` (emerald) | `#6FCF97` (xanh nhạt) |
| 🌟 Tiềm Năng | `#F0FDF9` (teal rất nhạt) | `#0F5740` (teal đậm) | `#4CC9A4` (teal nhạt) |
| 🛍️ Mua Một Lần | `#F9FAFB` (xám rất nhạt) | `#4B5563` (xám) | `#D1D5DB` (xám nhạt) |
| 😴 Không Hoạt Động | `#FFFBEB` (hổ phách rất nhạt) | `#92400E` (nâu đậm) | `#FCD34D` (vàng hổ phách) |
| ❌ Đã Mất | `#FFF1F2` (hồng rất nhạt) | `#9F1239` (đỏ hồng đậm) | `#FDA4AF` (hồng nhạt) |

### 11.3 Màu Badge Mức Ưu Tiên

| Mức | Nền | Chữ | Ý nghĩa màu |
|---|---|---|---|
| 🔴 Cao | `#FEF2F2` | `#B91C1C` | Đỏ — cần hành động ngay |
| 🟡 Trung Bình | `#FFFBEB` | `#92400E` | Hổ phách — cần theo dõi |
| 🔵 Thấp | `#F8FAFC` | `#475569` | Xám xanh — không cấp bách |

### 11.4 Màu Trạng Thái Ghi Chú Chăm Sóc

| Trạng thái | Màu | Mã HEX |
|---|---|---|
| ✅ Đã Liên Hệ | Emerald | `#1A5C45` |
| 📅 Đã Hẹn | Tím | `#6D28D9` |
| ⏳ Chờ Xử Lý | Hổ Phách | `#D97706` |

### 11.5 Màu View Mode Switcher

| Chế độ | Nền nút | Chữ | Viền |
|---|---|---|---|
| 👔 Quản Lý | `#1A5C45` (emerald đậm) | `#FFFFFF` | Không có |
| 👤 Nhân Viên | `#F0FAF5` (emerald rất nhạt) | `#1A5C45` | `#A7D9C5` |

### 11.6 Màu Sidebar

| Phần tử | Trạng thái | Màu |
|---|---|---|
| Nền sidebar | — | `#FAF7F2` (Ivory Cream) |
| Menu item | Bình thường | `#6B7280` chữ, trong suốt nền |
| Menu item | Hover | Nền `#F0FAF5`, chữ `#1A5C45` |
| Menu item | Active | Nền `#1A5C45`, chữ `#FFFFFF` |
| Divider | — | `#E8E0D5` |

### 11.7 Nguyên Tắc Sử Dụng Màu

```
✅ ĐÚNG:
  - Emerald (#1A5C45) → nút chính, active state, icon quan trọng
  - Gold (#B8860B) → chỉ dùng cho VIP và điểm nhấn cao cấp
  - Ivory (#FAF7F2) → nền trang, không dùng trắng thuần
  - Màu ngữ nghĩa → đúng nhóm (vàng=VIP, xanh=Thân Thiết...)

❌ TRÁNH:
  - Đừng dùng blue mặc định của Tailwind (trông như phần mềm kế toán)
  - Đừng dùng Gold cho mọi thứ (sẽ rối, mất điểm nhấn)
  - Đừng dùng nền trắng thuần #FFFFFF cho toàn trang
  - Đừng dùng màu quá đậm trên nền đậm (khó đọc cả ngày)
```

### 11.8 Typography

| Phần tử | Font size | Font weight | Màu |
|---|---|---|---|
| Tiêu đề trang | `text-2xl` (24px) | `font-bold` (700) | `#1C1C1E` |
| Tiêu đề phần | `text-lg` (18px) | `font-semibold` (600) | `#1C1C1E` |
| Giá trị thẻ chỉ số | `text-3xl` (30px) | `font-bold` (700) | `#1C1C1E` |
| Đầu cột bảng | `text-xs` (12px) | `font-medium` (500) | `#6B7280` uppercase |
| Nội dung bảng | `text-sm` (14px) | `font-normal` (400) | `#1C1C1E` |
| Mô tả phụ | `text-xs` (12px) | `font-normal` (400) | `#9CA3AF` |
| Tên khách hàng | `text-sm` (14px) | `font-semibold` (600) | `#1C1C1E` |
| Số tiền (tổng chi tiêu) | `text-sm` (14px) | `font-medium` (500) | `#1A5C45` |

---

## 12. Thiết Kế Màn Hình

### Màn Hình 1 — Tổng Quan Khách Hàng

```
┌──────────────────────────────────────────────────────────────┐
│  [#1C1C1E bold] 🏪 CRM Chăm Sóc Khách Hàng                  │
│  [bg #FAF7F2]   Đang xem: [bg:#1A5C45 text:white 👔 Quản Lý]│
│                                          [🔬 Prototype Demo] │
├──────────────────────────────────────────────────────────────┤
│  Nền trang: #FAF7F2 (Ivory Cream)                           │
│                                                              │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌───────┐  │
│  │ bg:#FFFFFF  │ │ bg:#FDFAEE  │ │ bg:#FFFBEB  │ │bg:#F0 │  │
│  │ Tổng KH     │ │👑 Khách VIP │ │😴 Không HĐ  │ │FAF5   │  │
│  │ 10.248      │ │ 1.254       │ │ 1.120       │ │ 87    │  │
│  │ text:#1C1C  │ │text:#92650A │ │text:#92400E │ │Chăm SC│  │
│  └─────────────┘ └─────────────┘ └─────────────┘ └───────┘  │
│                                                              │
│  Phân Bố Nhóm Khách Hàng                                    │
│  ──────────────────────────────────────────────────────────  │
│  👑 VIP           ████████░░  1.254  (12,2%)  [#B8860B bar]  │
│  💎 Thân Thiết    ██████████  2.800  (27,3%)  [#1A5C45 bar]  │
│  🌟 Tiềm Năng     ███░░░░░░░    874   (8,5%)  [#2D8A6B bar]  │
│  🛍️ Mua Một Lần   ████████░░  3.100  (30,2%)  [#9CA3AF bar]  │
│  😴 Không HĐ      ███░░░░░░░  1.120  (10,9%)  [#D97706 bar]  │
│  ❌ Đã Mất        ███░░░░░░░  1.100  (10,9%)  [#9F1239 bar]  │
└──────────────────────────────────────────────────────────────┘
```

### Màn Hình 2 — Danh Sách Chăm Sóc

```
Nút lọc active:    bg:#1A5C45 text:white
Nút lọc normal:    border:#E8E0D5 text:#6B7280
Row hover:         bg:#F0FAF5
Số ngày tô đỏ:     text:#B91C1C font-semibold (khi vượt ngưỡng)
Số tiền:           text:#1A5C45 font-medium
```

### Màn Hình 3 — Hồ Sơ Khách Hàng

```
Header hồ sơ:      bg:#1A5C45 text:white (gradient nhẹ)
Thẻ thống kê:      bg:#FFFFFF border:#E8E0D5
Tổng chi tiêu:     text:#B8860B font-bold (nhấn mạnh giá trị)
Timeline dot:      màu theo trạng thái (emerald/tím/hổ phách)
```

---

## 13. Luồng Demo Prototype

*(Giữ nguyên từ v1.2)*

---

## 14. Phạm Vi MVP

*(Giữ nguyên từ v1.2)*

---

## 15. Triển Khai

| Môi trường | Nền tảng | URL |
|---|---|---|
| Prototype | Vercel | `crm-prototype.vercel.app` |

**Nhãn Header:**
```
CRM Chăm Sóc Khách Hàng
🔬 Prototype Demo | Dữ liệu mô phỏng từ KiotViet
```

---

## 16. Lộ Trình Tương Lai

*(Giữ nguyên từ v1.2)*

---

*Blueprint v1.3 — Thêm hệ thống màu sắc: Emerald #1A5C45 + Gold #B8860B*
*Phù hợp ngành trang sức & đá quý Việt Nam*