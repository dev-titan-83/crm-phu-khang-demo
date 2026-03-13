import { useEffect, useMemo, useState } from "react";

import { danhSachNhanVien } from "@/data";
import { useGhiChuStore } from "@/store/ghiChuStore";
import type { TrangThaiGhiChu } from "@/types";
import { dinhDangNgay } from "@/utils/dinhDang";

const NHAN_TRANG_THAI: Record<TrangThaiGhiChu, string> = {
  DA_LIEN_HE: "Đã Liên Hệ",
  DA_HEN: "Đã Hẹn",
  CHO_XU_LY: "Chờ Xử Lý",
};

const MAU_TRANG_THAI: Record<TrangThaiGhiChu, string> = {
  DA_LIEN_HE: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  DA_HEN: "bg-violet-50 text-violet-700 border border-violet-200",
  CHO_XU_LY: "bg-amber-50 text-amber-700 border border-amber-200",
};

type LichSuChamSocProps = {
  khachHangId: string;
};

export default function LichSuChamSoc({ khachHangId }: LichSuChamSocProps) {
  const layGhiChuCuaKhach = useGhiChuStore((state) => state.layGhiChuCuaKhach);
  const [dangTai, setDangTai] = useState(true);

  const danhSach = useMemo(() => {
    return layGhiChuCuaKhach(khachHangId).sort(
      (a, b) =>
        new Date(b.thoiDiemLienHe).getTime() - new Date(a.thoiDiemLienHe).getTime()
    );
  }, [khachHangId, layGhiChuCuaKhach]);

  useEffect(() => {
    setDangTai(true);
    const timer = window.setTimeout(() => setDangTai(false), 180);
    return () => window.clearTimeout(timer);
  }, [khachHangId]);

  if (!dangTai && danhSach.length === 0) {
    return <div className="card p-8 text-center text-sm text-gray-400">📝 Chưa có ghi chú chăm sóc nào.</div>;
  }

  return (
    <div className="card p-5">
      <div className="relative ml-2 border-l border-ivory-300 pl-6">
        {dangTai
          ? Array.from({ length: 3 }).map((_, idx) => (
              <div key={`loading-${idx}`} className="mb-4 h-4 w-full animate-pulse rounded bg-gray-100" />
            ))
          : danhSach.map((ghiChu) => {
              const nhanVien = danhSachNhanVien.find((nv) => nv.id === ghiChu.nhanVienId);

              return (
                <div key={ghiChu.id} className="relative mb-6 last:mb-0">
                  <span className="absolute -left-[1.9rem] top-1 h-3 w-3 rounded-full bg-primary-600 ring-2 ring-primary-100" />

                  <div className="mb-1 text-xs text-gray-500">
                    {dinhDangNgay(ghiChu.thoiDiemLienHe)} • {nhanVien?.hoTen ?? "Nhân viên"}
                  </div>

                  <div className="mb-2 text-sm text-gray-800">{ghiChu.noiDung}</div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={[
                        "rounded-full px-2.5 py-1 text-xs font-medium",
                        MAU_TRANG_THAI[ghiChu.trangThai],
                      ].join(" ")}
                    >
                      {NHAN_TRANG_THAI[ghiChu.trangThai]}
                    </span>

                    {ghiChu.lichHenTiepTheo ? (
                      <span className="text-xs text-gray-500">Lịch hẹn: {dinhDangNgay(ghiChu.lichHenTiepTheo)}</span>
                    ) : null}
                  </div>
                </div>
              );
            })}
      </div>
    </div>
  );
}
