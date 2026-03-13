import { useEffect, useMemo, useState } from "react";

import { layDonHangCuaKhach } from "@/data";
import { dinhDangNgay, dinhDangTien } from "@/utils/dinhDang";

type LichSuMuaHangProps = {
  khachHangId: string;
};

const NHAN_DANH_MUC: Record<string, string> = {
  nhan: "Nhẫn",
  "lac-tay": "Lắc tay",
  vong: "Vòng",
  "day-chuyen": "Dây chuyền",
  "bong-tai": "Bông tai",
  "trang-suc-khac": "Trang sức khác",
};

const dinhDangDanhMuc = (danhMuc?: string): string => {
  if (!danhMuc) return "";
  if (NHAN_DANH_MUC[danhMuc]) return NHAN_DANH_MUC[danhMuc];

  return danhMuc
    .split("-")
    .map((tu) => (tu ? tu[0].toUpperCase() + tu.slice(1) : tu))
    .join(" ");
};

export default function LichSuMuaHang({ khachHangId }: LichSuMuaHangProps) {
  const [dangTai, setDangTai] = useState(true);

  const danhSachDonHang = useMemo(() => {
    return layDonHangCuaKhach(khachHangId).sort(
      (a, b) => new Date(b.ngayDat).getTime() - new Date(a.ngayDat).getTime()
    );
  }, [khachHangId]);

  useEffect(() => {
    setDangTai(true);
    const timer = window.setTimeout(() => setDangTai(false), 180);
    return () => window.clearTimeout(timer);
  }, [khachHangId]);

  const tongGiaTri = useMemo(
    () => danhSachDonHang.reduce((tong, don) => tong + don.tongTien, 0),
    [danhSachDonHang]
  );

  if (!dangTai && danhSachDonHang.length === 0) {
    return (
      <div className="card p-8 text-center text-sm text-gray-400">
        🛍️ Chưa có lịch sử mua hàng.
      </div>
    );
  }

  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="border-b border-ivory-300 bg-ivory-100">
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">Ngày</th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">Sản phẩm</th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">Danh mục</th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">Giá trị</th>
            </tr>
          </thead>

          <tbody>
            {dangTai
              ? Array.from({ length: 3 }).map((_, idx) => (
                  <tr key={`loading-${idx}`} className="border-b border-ivory-200">
                    <td colSpan={4} className="px-4 py-4">
                      <div className="h-4 w-full animate-pulse rounded bg-gray-100" />
                    </td>
                  </tr>
                ))
              : danhSachDonHang.map((don) => {
                  const tenSanPham = don.chiTiet.map((item) => item.tenSanPham).join(", ");
                  const danhMuc = Array.from(
                    new Set(don.chiTiet.map((item) => dinhDangDanhMuc(item.danhMuc)).filter(Boolean))
                  ).join(", ");

                  return (
                    <tr key={don.id} className="border-b border-ivory-200 hover:bg-primary-50">
                      <td className="px-4 py-3 text-sm text-gray-700">{dinhDangNgay(don.ngayDat)}</td>
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">{tenSanPham || "-"}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{danhMuc || "-"}</td>
                      <td className="px-4 py-3 text-sm font-medium text-primary-600">{dinhDangTien(don.tongTien)}</td>
                    </tr>
                  );
                })}
          </tbody>
        </table>
      </div>

      {!dangTai ? (
        <div className="border-t border-ivory-300 bg-ivory-100 px-4 py-3 text-sm font-medium text-gray-700">
          Tổng {danhSachDonHang.length} đơn hàng | Tổng giá trị: {dinhDangTien(tongGiaTri)}
        </div>
      ) : null}
    </div>
  );
}
