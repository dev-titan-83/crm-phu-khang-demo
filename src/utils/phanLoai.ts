import { NGUONG_PHAN_LOAI } from "../constants/phanLoai";
import type { KhachHang, NhomKhach } from "../types";

const MS_MOI_NGAY = 24 * 60 * 60 * 1000;

const tinhSoNgayChuaMua = (lanMuaGanNhat?: string): number => {
  if (!lanMuaGanNhat) {
    return Number.POSITIVE_INFINITY;
  }

  const mocThoiGian = new Date(lanMuaGanNhat).getTime();
  if (Number.isNaN(mocThoiGian)) {
    return Number.POSITIVE_INFINITY;
  }

  const chenhLech = Date.now() - mocThoiGian;
  return Math.max(0, Math.floor(chenhLech / MS_MOI_NGAY));
};

export const phanLoaiKhach = (khach: KhachHang): NhomKhach => {
  const soNgayChuaMua = tinhSoNgayChuaMua(khach.lanMuaGanNhat);

  if (soNgayChuaMua >= NGUONG_PHAN_LOAI.DA_MAT.soNgayKhongMuaToiThieu) {
    return "da-mat";
  }

  if (
    soNgayChuaMua >=
    NGUONG_PHAN_LOAI.KHONG_HOAT_DONG.soNgayKhongMuaToiThieu
  ) {
    return "khong-hoat-dong";
  }

  if (
    khach.tongChiTieu >= NGUONG_PHAN_LOAI.VIP.tongChiTieuToiThieu &&
    khach.soDonHang >= NGUONG_PHAN_LOAI.VIP.soDonToiThieu
  ) {
    return "vip";
  }

  if (
    khach.tongChiTieu >= NGUONG_PHAN_LOAI.THAN_THIET.tongChiTieuToiThieu &&
    khach.soDonHang >= NGUONG_PHAN_LOAI.THAN_THIET.soDonToiThieu
  ) {
    return "than-thiet";
  }

  if (
    khach.tongChiTieu >= NGUONG_PHAN_LOAI.TIEM_NANG.tongChiTieuToiThieu &&
    khach.soDonHang >= NGUONG_PHAN_LOAI.TIEM_NANG.soDonToiThieu
  ) {
    return "tiem-nang";
  }

  return "mot-lan";
};
