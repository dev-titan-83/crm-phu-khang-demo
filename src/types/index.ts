export type CheDo = "quan-ly" | "nhan-vien";

export type NhomKhach =
  | "vip"
  | "than-thiet"
  | "tiem-nang"
  | "mot-lan"
  | "khong-hoat-dong"
  | "da-mat";

export type MucUuTien = "CAO" | "TRUNG_BINH" | "THAP";

export type TrangThaiGhiChu = "DA_LIEN_HE" | "DA_HEN" | "CHO_XU_LY";

export type NgayISO = string;

export interface NhanVien {
  id: string;
  maNhanVien: string;
  hoTen: string;
  soDienThoai: string;
  email?: string;
  cheDo: CheDo;
  dangHoatDong: boolean;
  ngayTao: NgayISO;
  ngayCapNhat?: NgayISO;
}

export interface KhachHang {
  id: string;
  maKhachHang: string;
  hoTen: string;
  soDienThoai: string;
  email?: string;
  ngaySinh?: NgayISO;
  gioiTinh?: "nam" | "nu" | "khac";
  diaChi?: string;
  nhom: NhomKhach;
  tongChiTieu: number;
  soDonHang: number;
  lanMuaGanNhat?: NgayISO;
  nguonKhach?: string;
  nhanVienPhuTrachId?: string;
  ghiChuNoiBo?: string;
  ngayTao: NgayISO;
  ngayCapNhat?: NgayISO;
}

export interface ChiTietDonHang {
  id: string;
  tenSanPham: string;
  danhMuc?: string;
  chatLieu?: string;
  soLuong: number;
  donGia: number;
  giamGia?: number;
  thanhTien: number;
}

export interface DonHang {
  id: string;
  maDonHang: string;
  khachHangId: string;
  nhanVienId: string;
  ngayDat: NgayISO;
  chiTiet: ChiTietDonHang[];
  tamTinh: number;
  giamGia?: number;
  phiVanChuyen?: number;
  tongTien: number;
  phuongThucThanhToan?: "tien-mat" | "chuyen-khoan" | "the" | "vi-dien-tu";
  trangThai?: "MOI" | "HOAN_TAT" | "HUY";
  ghiChu?: string;
}

export interface GhiChuChamSoc {
  id: string;
  khachHangId: string;
  nhanVienId: string;
  noiDung: string;
  kenhLienHe?: "goi-dien" | "zalo" | "sms" | "facebook" | "truc-tiep" | "khac";
  trangThai: TrangThaiGhiChu;
  thoiDiemLienHe: NgayISO;
  lichHenTiepTheo?: NgayISO;
  ngayTao: NgayISO;
  ngayCapNhat?: NgayISO;
}

export interface NhiemVuChamSoc {
  id: string;
  tieuDe: string;
  moTa?: string;
  khachHangId: string;
  nguoiPhuTrachId: string;
  mucUuTien: MucUuTien;
  hanXuLy: NgayISO;
  daHoanThanh: boolean;
  ngayHoanThanh?: NgayISO;
  ghiChu?: string;
  ngayTao: NgayISO;
}

export interface ChiSoTongQuan {
  tongKhachHang: number;
  tongKhachMoiThang: number;
  tongDonHangThang: number;
  doanhThuThang: number;
  doanhThuTrungBinhDon: number;
  tiLeKhachQuayLai: number;
  soNhiemVuChoXuLy: number;
  soGhiChuChoXuLy: number;
  capNhatLuc: NgayISO;
}

export interface BoDaoLoc {
  tuKhoa?: string;
  nhomKhach?: NhomKhach[];
  nhanVienId?: string;
  mucUuTien?: MucUuTien[];
  trangThaiGhiChu?: TrangThaiGhiChu[];
  khoangThoiGian?: {
    tuNgay?: NgayISO;
    denNgay?: NgayISO;
  };
  chiTieuMin?: number;
  chiTieuMax?: number;
  chiLayKhachConHoatDong?: boolean;
}
