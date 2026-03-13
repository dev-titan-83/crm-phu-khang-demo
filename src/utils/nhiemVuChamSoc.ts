import { NHAN_NHOM } from "../constants/phanLoai";
import type { KhachHang, MucUuTien, NhiemVuChamSoc, NhomKhach } from "../types";
import { phanLoaiKhach } from "./phanLoai";
import { tinhUuTien } from "./uuTien";

const MS_MOI_NGAY = 24 * 60 * 60 * 1000;

export const QUY_TAC_THEO_DOI: Record<NhomKhach, { chuKyNgay: number }> = {
  vip: { chuKyNgay: 30 },
  "than-thiet": { chuKyNgay: 45 },
  "tiem-nang": { chuKyNgay: 14 },
  "mot-lan": { chuKyNgay: 30 },
  "khong-hoat-dong": { chuKyNgay: 7 },
  "da-mat": { chuKyNgay: 180 },
};

const THU_TU_UU_TIEN: Record<MucUuTien, number> = {
  CAO: 3,
  TRUNG_BINH: 2,
  THAP: 1,
};

const tinhSoNgayChuaMua = (lanMuaGanNhat?: string): number => {
  if (!lanMuaGanNhat) {
    return Number.POSITIVE_INFINITY;
  }

  const moc = new Date(lanMuaGanNhat).getTime();
  if (Number.isNaN(moc)) {
    return Number.POSITIVE_INFINITY;
  }

  return Math.max(0, Math.floor((Date.now() - moc) / MS_MOI_NGAY));
};

const tinhHanXuLy = (mucUuTien: MucUuTien): string => {
  const han = new Date();

  if (mucUuTien === "CAO") {
    han.setDate(han.getDate() + 1);
  } else if (mucUuTien === "TRUNG_BINH") {
    han.setDate(han.getDate() + 3);
  } else {
    han.setDate(han.getDate() + 7);
  }

  return han.toISOString();
};

export const canTheoDoi = (khach: KhachHang): boolean => {
  const nhom = phanLoaiKhach(khach);
  const soNgayChuaMua = tinhSoNgayChuaMua(khach.lanMuaGanNhat);

  return soNgayChuaMua >= QUY_TAC_THEO_DOI[nhom].chuKyNgay;
};

export const taoNhiemVuChamSoc = (
  danhSachKhach: KhachHang[]
): NhiemVuChamSoc[] => {
  const bayGio = new Date().toISOString();

  return danhSachKhach
    .map((khach) => {
      const nhom = phanLoaiKhach(khach);
      const soNgayChuaMua = tinhSoNgayChuaMua(khach.lanMuaGanNhat);

      if (soNgayChuaMua < QUY_TAC_THEO_DOI[nhom].chuKyNgay) {
        return null;
      }

      const mucUuTien = tinhUuTien(nhom, soNgayChuaMua);
      const nhiemVu: NhiemVuChamSoc = {
        id: `task-${khach.id}`,
        tieuDe: `Chăm sóc ${khach.hoTen}`,
        moTa: `${NHAN_NHOM[nhom]} | ${soNgayChuaMua} ngày chưa mua`,
        khachHangId: khach.id,
        nguoiPhuTrachId: khach.nhanVienPhuTrachId ?? "chua-phan-cong",
        mucUuTien,
        hanXuLy: tinhHanXuLy(mucUuTien),
        daHoanThanh: false,
        ghiChu: "Tự động tạo từ hệ thống theo dõi CRM",
        ngayTao: bayGio,
      };

      return { nhiemVu, soNgayChuaMua };
    })
    .filter((item): item is { nhiemVu: NhiemVuChamSoc; soNgayChuaMua: number } => item !== null)
    .sort((a, b) => {
      const diemUuTien = THU_TU_UU_TIEN[b.nhiemVu.mucUuTien] - THU_TU_UU_TIEN[a.nhiemVu.mucUuTien];
      if (diemUuTien !== 0) {
        return diemUuTien;
      }

      return b.soNgayChuaMua - a.soNgayChuaMua;
    })
    .map((item) => item.nhiemVu);
};
