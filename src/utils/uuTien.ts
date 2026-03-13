import type { MucUuTien, NhomKhach } from "../types";

export const tinhUuTien = (nhom: NhomKhach, soNgay: number): MucUuTien => {
  if (nhom === "da-mat") {
    return "THAP";
  }

  if (nhom === "khong-hoat-dong") {
    return "TRUNG_BINH";
  }

  if (nhom === "vip" && soNgay > 60) {
    return "CAO";
  }

  if (nhom === "than-thiet" && soNgay > 60) {
    return "CAO";
  }

  if (nhom === "tiem-nang" && soNgay > 14) {
    return "CAO";
  }

  if (nhom === "mot-lan" && soNgay > 30) {
    return "TRUNG_BINH";
  }

  if (nhom === "mot-lan") {
    return "THAP";
  }

  return "TRUNG_BINH";
};
