import { create } from "zustand";

import { danhSachGhiChuChamSoc } from "../data";
import type { GhiChuChamSoc, TrangThaiGhiChu } from "../types";

type GhiChuStoreState = {
  danhSachGhiChu: GhiChuChamSoc[];
  themGhiChu: (ghiChu: GhiChuChamSoc) => void;
  capNhatTrangThai: (id: string, trangThai: TrangThaiGhiChu) => void;
  layGhiChuCuaKhach: (maKhachHang: string) => GhiChuChamSoc[];
};

export const useGhiChuStore = create<GhiChuStoreState>((set, get) => ({
  danhSachGhiChu: danhSachGhiChuChamSoc,

  themGhiChu: (ghiChu) => {
    set((state) => ({ danhSachGhiChu: [ghiChu, ...state.danhSachGhiChu] }));
  },

  capNhatTrangThai: (id, trangThai) => {
    set((state) => ({
      danhSachGhiChu: state.danhSachGhiChu.map((ghiChu) => {
        if (ghiChu.id !== id) {
          return ghiChu;
        }

        return {
          ...ghiChu,
          trangThai,
          ngayCapNhat: new Date().toISOString(),
        };
      }),
    }));
  },

  layGhiChuCuaKhach: (maKhachHang) => {
    return get().danhSachGhiChu.filter((ghiChu) => ghiChu.khachHangId === maKhachHang);
  },
}));
