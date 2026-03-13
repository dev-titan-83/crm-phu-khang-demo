import donHangJson from "./donHang.json";
import ghiChuChamSocJson from "./ghiChuChamSoc.json";
import khachHangJson from "./khachHang.json";
import nhanVienJson from "./nhanVien.json";

import type { DonHang, GhiChuChamSoc, KhachHang, MucUuTien, NhanVien, NhomKhach } from "../types";
import { phanLoaiKhach } from "../utils/phanLoai";
import { tinhUuTien } from "../utils/uuTien";

type NhanVienJson = {
  id: string;
  ten: string;
};

type KhachHangJson = {
  id: string;
  ten: string;
  soDienThoai: string;
  email?: string | null;
  diaChi?: string | null;
  ngaySinh?: string | null;
  gioiTinh?: string | null;
  ngayDangKy?: string | null;
  nhom?: NhomKhach;
  tongChiTieu?: number;
  soLanMua?: number;
  ngayMuaCuoi?: string | null;
  soNgayKhongMua?: number;
  nguonKhach?: string | null;
  ghiChuNhanh?: string | null;
  ma_nhan_vien?: string;
  muc_uu_tien?: MucUuTien;
};

type DonHangJson = {
  id: string;
  khachHangId: string;
  ngayMua: string;
  tongTien: number;
  trangThai?: string;
  phuongThucThanhToan?: string;
  ghiChu?: string | null;
  sanPham?: Array<{
    ten: string;
    loai?: string;
    chatLieu?: string;
    soLuong: number;
    donGia: number;
  }>;
};

type GhiChuJson = {
  id?: string;
  khachHangId?: string;
  nhanVienId?: string;
  noiDung?: string;
  trangThai?: "DA_LIEN_HE" | "DA_HEN" | "CHO_XU_LY";
  thoiGian?: string;
  ngayTao?: string;
  ngayHen?: string;
};

export type KhachHangDuLieu = KhachHang & {
  ma_nhan_vien: string;
  so_ngay_chua_mua: number;
  muc_uu_tien: MucUuTien;
};

const danhSachNhanVienRaw = nhanVienJson as NhanVienJson[];
const danhSachKhachRaw = khachHangJson as KhachHangJson[];
const danhSachDonHangRaw = donHangJson as DonHangJson[];
const danhSachGhiChuRaw = ghiChuChamSocJson as GhiChuJson[];

// Tính tongChiTieu theo donHang; nếu chưa có đơn trong mock thì fallback từ khachHang.json
const tongChiTieuTheoKhach = new Map<string, number>();
for (const don of danhSachDonHangRaw) {
  tongChiTieuTheoKhach.set(
    don.khachHangId,
    (tongChiTieuTheoKhach.get(don.khachHangId) ?? 0) + don.tongTien,
  );
}

const DS_NHOM_HOP_LE: NhomKhach[] = [
  "vip",
  "than-thiet",
  "tiem-nang",
  "mot-lan",
  "khong-hoat-dong",
  "da-mat",
];

const DS_UU_TIEN_HOP_LE: MucUuTien[] = ["CAO", "TRUNG_BINH", "THAP"];

const doiGioiTinh = (
  gioiTinh?: string | null
): "nam" | "nu" | "khac" | undefined => {
  if (!gioiTinh) {
    return undefined;
  }

  const gt = gioiTinh.toLowerCase();
  if (gt === "nam") {
    return "nam";
  }

  if (gt === "nu" || gt === "nữ") {
    return "nu";
  }

  return "khac";
};

const layNhanVienMacDinh = (maKhach: string): string => {
  if (danhSachNhanVienRaw.length === 0) {
    return "NV001";
  }

  const so = Number(maKhach.replace(/\D/g, ""));
  const index = Number.isFinite(so)
    ? Math.abs(so) % danhSachNhanVienRaw.length
    : 0;

  return danhSachNhanVienRaw[index]?.id ?? danhSachNhanVienRaw[0].id;
};

export const danhSachNhanVien: NhanVien[] = danhSachNhanVienRaw.map((nv) => ({
  id: nv.id,
  maNhanVien: nv.id,
  hoTen: nv.ten,
  soDienThoai: "",
  cheDo: "nhan-vien",
  dangHoatDong: true,
  ngayTao: new Date().toISOString(),
}));

const danhSachKhach: KhachHangDuLieu[] = danhSachKhachRaw.map((khach) => {
  const maNhanVien = khach.ma_nhan_vien ?? layNhanVienMacDinh(khach.id);

  const khachCanBan: KhachHang = {
    id: khach.id,
    maKhachHang: khach.id,
    hoTen: khach.ten,
    soDienThoai: khach.soDienThoai,
    email: khach.email ?? undefined,
    ngaySinh: khach.ngaySinh ?? undefined,
    gioiTinh: doiGioiTinh(khach.gioiTinh),
    diaChi: khach.diaChi ?? undefined,
    nhom: "mot-lan",
    tongChiTieu: tongChiTieuTheoKhach.get(khach.id) ?? (khach.tongChiTieu ?? 0),
    soDonHang: khach.soLanMua ?? 0,
    lanMuaGanNhat: khach.ngayMuaCuoi ?? undefined,
    nguonKhach: khach.nguonKhach ?? undefined,
    nhanVienPhuTrachId: maNhanVien,
    ghiChuNoiBo: khach.ghiChuNhanh ?? undefined,
    ngayTao: khach.ngayDangKy ?? new Date().toISOString(),
  };

  const nhom = DS_NHOM_HOP_LE.includes(khach.nhom as NhomKhach)
    ? (khach.nhom as NhomKhach)
    : phanLoaiKhach(khachCanBan);

  const soNgayChuaMua = khach.soNgayKhongMua ?? 0;

  const mucUuTien = DS_UU_TIEN_HOP_LE.includes(khach.muc_uu_tien as MucUuTien)
    ? (khach.muc_uu_tien as MucUuTien)
    : tinhUuTien(nhom, soNgayChuaMua);

  return {
    ...khachCanBan,
    nhom,
    ma_nhan_vien: maNhanVien,
    so_ngay_chua_mua: soNgayChuaMua,
    muc_uu_tien: mucUuTien,
  };
});

const danhSachDonHang: DonHang[] = danhSachDonHangRaw.map((don) => {
  const chiTiet = (don.sanPham ?? []).map((sp, indexSp) => ({
    id: `${don.id}-${indexSp + 1}`,
    tenSanPham: sp.ten,
    danhMuc: sp.loai,
    chatLieu: sp.chatLieu,
    soLuong: sp.soLuong,
    donGia: sp.donGia,
    thanhTien: sp.soLuong * sp.donGia,
  }));

  const tamTinh = chiTiet.reduce((tong, item) => tong + item.thanhTien, 0);
  const nhanVienId = layNhanVienMacDinh(don.khachHangId);

  return {
    id: don.id,
    maDonHang: don.id,
    khachHangId: don.khachHangId,
    nhanVienId,
    ngayDat: don.ngayMua,
    chiTiet,
    tamTinh,
    tongTien: don.tongTien,
    trangThai:
      don.trangThai === "huy"
        ? "HUY"
        : don.trangThai === "hoan-thanh"
        ? "HOAN_TAT"
        : "MOI",
    phuongThucThanhToan:
      don.phuongThucThanhToan === "tien-mat" ||
      don.phuongThucThanhToan === "chuyen-khoan" ||
      don.phuongThucThanhToan === "the"
        ? don.phuongThucThanhToan
        : "vi-dien-tu",
    ghiChu: don.ghiChu ?? undefined,
  } satisfies DonHang;
});

export const danhSachGhiChuChamSoc: GhiChuChamSoc[] = danhSachGhiChuRaw.map(
  (item, index) => ({
    id: item.id ?? `GC${String(index + 1).padStart(4, "0")}`,
    khachHangId: item.khachHangId ?? "",
    nhanVienId: item.nhanVienId ?? danhSachNhanVien[0]?.id ?? "NV001",
    noiDung: item.noiDung ?? "",
    trangThai: item.trangThai ?? "CHO_XU_LY",
    thoiDiemLienHe: item.thoiGian ?? new Date().toISOString(),
    ngayTao: item.ngayTao ?? new Date().toISOString(),
    lichHenTiepTheo: item.ngayHen ?? undefined,
  })
);

export const layTatCaKhachHang = (): KhachHangDuLieu[] => {
  return danhSachKhach;
};

export const layDonHangCuaKhach = (maKhachHang: string): DonHang[] => {
  return danhSachDonHang.filter((don) => don.khachHangId === maKhachHang);
};

export const soKhachCuaNhanVien = (maNhanVien: string): number => {
  return danhSachKhach.filter((khach) => khach.ma_nhan_vien === maNhanVien).length;
};






