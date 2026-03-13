import { create } from "zustand";

type GiaTriLoc = string;

type TruongLoc = "nhomKhach" | "nhanVien" | "soNgayChuaMua" | "mucUuTien";

type LocState = {
  nhomKhach: GiaTriLoc;
  nhanVien: GiaTriLoc;
  soNgayChuaMua: GiaTriLoc;
  mucUuTien: GiaTriLoc;
  datLoc: (truong: TruongLoc, giaTri: GiaTriLoc) => void;
  xoaLoc: () => void;
};

const LOC_MAC_DINH = {
  nhomKhach: "tat-ca",
  nhanVien: "tat-ca",
  soNgayChuaMua: "tat-ca",
  mucUuTien: "tat-ca",
} as const;

export const useLocStore = create<LocState>((set) => ({
  ...LOC_MAC_DINH,

  datLoc: (truong, giaTri) => {
    set({ [truong]: giaTri } as Pick<LocState, TruongLoc>);
  },

  xoaLoc: () => {
    set({ ...LOC_MAC_DINH });
  },
}));
