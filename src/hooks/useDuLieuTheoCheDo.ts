import { useMemo } from "react";

import { layTatCaKhachHang, type KhachHangDuLieu } from "../data";
import { useCheDoXemStore } from "../store/cheDoxemStore";

export const useDuLieuTheoCheDo = (): {
  khachHienThi: KhachHangDuLieu[];
  laQuanLy: boolean;
} => {
  const cheDo = useCheDoXemStore((state) => state.cheDo);
  const nhanVienDuocChon = useCheDoXemStore((state) => state.nhanVienDuocChon);

  const tatCaKhach = layTatCaKhachHang();
  const laQuanLy = cheDo === "quan-ly";
  const maNhanVien = nhanVienDuocChon?.maNhanVien ?? nhanVienDuocChon?.id;

  const khachHienThi = useMemo(() => {
    if (laQuanLy) return tatCaKhach;
    if (!maNhanVien) return [];
    return tatCaKhach.filter((khach) => khach.ma_nhan_vien === maNhanVien);
  }, [laQuanLy, maNhanVien, tatCaKhach]);

  return { khachHienThi, laQuanLy };
};
