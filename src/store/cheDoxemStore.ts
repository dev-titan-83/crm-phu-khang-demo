import { create } from "zustand";

import type { CheDo, NhanVien } from "../types";

type NhanVienDuocChon = Pick<NhanVien, "id" | "maNhanVien" | "hoTen">;

type CheDoXemState = {
  cheDo: CheDo;
  nhanVienDuocChon: NhanVienDuocChon | null;
  chuyenSangQuanLy: () => void;
  chuyenSangNhanVien: (nhanVien: NhanVienDuocChon) => void;
  laQuanLy: () => boolean;
  laNhanVien: () => boolean;
  tenHienThi: () => string;
};

export const useCheDoXemStore = create<CheDoXemState>((set, get) => ({
  cheDo: "quan-ly",
  nhanVienDuocChon: null,

  chuyenSangQuanLy: () => {
    set({ cheDo: "quan-ly", nhanVienDuocChon: null });
  },

  chuyenSangNhanVien: (nhanVien) => {
    set({ cheDo: "nhan-vien", nhanVienDuocChon: nhanVien });
  },

  laQuanLy: () => get().cheDo === "quan-ly",

  laNhanVien: () => get().cheDo === "nhan-vien",

  tenHienThi: () => {
    const state = get();
    if (state.cheDo === "quan-ly") {
      return "Quản lý";
    }

    return state.nhanVienDuocChon?.hoTen ?? "Nhân viên";
  },
}));
