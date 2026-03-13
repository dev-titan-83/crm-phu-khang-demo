import type { MucUuTien, NhomKhach } from "../types";

export const NGUONG_PHAN_LOAI = {
  VIP: {
    tongChiTieuToiThieu: 20_000_000,
    soDonToiThieu: 5,
  },
  THAN_THIET: {
    tongChiTieuToiThieu: 5_000_000,
    soDonToiThieu: 3,
  },
  TIEM_NANG: {
    tongChiTieuToiThieu: 5_000_000,
    soDonToiThieu: 1,
  },
  KHONG_HOAT_DONG: {
    soNgayKhongMuaToiThieu: 90,
  },
  DA_MAT: {
    soNgayKhongMuaToiThieu: 365,
  },
} as const;

export const NHAN_NHOM: Record<NhomKhach, string> = {
  vip: "💎 VIP",
  "than-thiet": "🤝 Thân Thiết",
  "tiem-nang": "🌱 Tiềm Năng",
  "mot-lan": "🛍️ Mua 1 lần",
  "khong-hoat-dong": "⏳ Không Hoạt Động",
  "da-mat": "🛑 Vắng Lâu",
};

export const MAU_NHOM: Record<NhomKhach, string> = {
  vip: "bg-violet-100 text-violet-800 border border-violet-200",
  "than-thiet": "bg-blue-100 text-blue-800 border border-blue-200",
  "tiem-nang": "bg-green-100 text-green-800 border border-green-200",
  "mot-lan": "bg-gray-100 text-gray-700 border border-gray-200",
  "khong-hoat-dong": "bg-orange-100 text-orange-800 border border-orange-200",
  "da-mat": "bg-red-100 text-red-800 border border-red-200",
};

export const NHAN_UU_TIEN: Record<MucUuTien, string> = {
  CAO: "🔥 Ưu tiên cao",
  TRUNG_BINH: "⚡ Ưu tiên TB",
  THAP: "🍃 Ưu tiên thấp",
};

export const MAU_UU_TIEN: Record<MucUuTien, string> = {
  CAO: "bg-red-100 text-red-800 border border-red-200",
  TRUNG_BINH: "bg-yellow-100 text-yellow-800 border border-yellow-200",
  THAP: "bg-green-100 text-green-800 border border-green-200",
};

