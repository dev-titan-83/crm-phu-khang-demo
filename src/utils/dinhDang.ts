const DINH_DANG_SO = new Intl.NumberFormat("vi-VN");

export const dinhDangTien = (so: number): string => {
  if (!Number.isFinite(so)) {
    return "0đ";
  }

  const giaTriTuyetDoi = Math.abs(so);

  if (giaTriTuyetDoi >= 1_000_000_000) {
    const ty = so / 1_000_000_000;
    const tron = Math.round(ty * 10) / 10;
    const laSoNguyen = Number.isInteger(tron);
    const hienThi = laSoNguyen ? String(tron) : tron.toFixed(1).replace(".", ",");

    return `${hienThi} tỷ`;
  }

  if (giaTriTuyetDoi >= 1_000_000) {
    const trieu = so / 1_000_000;
    const tron = Math.round(trieu * 10) / 10;
    const laSoNguyen = Number.isInteger(tron);
    const hienThi = laSoNguyen ? String(tron) : tron.toFixed(1).replace(".", ",");

    return `${hienThi} triệu`;
  }

  return `${DINH_DANG_SO.format(Math.round(so))}đ`;
};

export const dinhDangNgay = (ngay: string): string => {
  const giaTriNgay = new Date(ngay);
  if (Number.isNaN(giaTriNgay.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(giaTriNgay);
};

export const dinhDangSoNgay = (soNgay: number): string => {
  if (soNgay <= 0) {
    return "Hôm nay";
  }

  if (soNgay === 1) {
    return "Hôm qua";
  }

  if (soNgay < 30) {
    return `${soNgay} ngày trước`;
  }

  if (soNgay >= 365) {
    const soNam = Math.floor(soNgay / 365);
    return `${soNam} năm trước`;
  }

  const soThang = Math.floor(soNgay / 30);
  return `${soThang} tháng trước`;
};
