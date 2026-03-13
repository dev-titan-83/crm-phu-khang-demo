import { useMemo } from "react";
import { useNavigate } from "react-router-dom";

import { MAU_NHOM, MAU_UU_TIEN, NHAN_NHOM, NHAN_UU_TIEN } from "@/constants/phanLoai";
import { danhSachNhanVien, type KhachHangDuLieu } from "@/data";
import { dinhDangTien } from "@/utils/dinhDang";
import { taoNhiemVuChamSoc } from "@/utils/nhiemVuChamSoc";

type BangChamSocHomNayProps = {
  danhSachKhach: KhachHangDuLieu[];
  anNhanVien?: boolean;
};

export default function BangChamSocHomNay({ danhSachKhach, anNhanVien = false }: BangChamSocHomNayProps) {
  const navigate = useNavigate();

  const duLieu = useMemo(() => {
    const dsNhiemVu = taoNhiemVuChamSoc(danhSachKhach);
    const theoUuTien = {
      CAO: dsNhiemVu.filter((item) => item.mucUuTien === "CAO"),
      TRUNG_BINH: dsNhiemVu.filter((item) => item.mucUuTien === "TRUNG_BINH"),
      THAP: dsNhiemVu.filter((item) => item.mucUuTien === "THAP"),
    };

    const deXuat: typeof dsNhiemVu = [];
    if (theoUuTien.CAO[0]) deXuat.push(theoUuTien.CAO[0]);
    if (theoUuTien.TRUNG_BINH[0]) deXuat.push(theoUuTien.TRUNG_BINH[0]);
    if (theoUuTien.CAO[1]) deXuat.push(theoUuTien.CAO[1]);
    if (theoUuTien.THAP[0]) deXuat.push(theoUuTien.THAP[0]);

    const daLay = new Set(deXuat.map((item) => item.id));
    const dsNhiemVuDaPhanBo = [...deXuat, ...dsNhiemVu.filter((item) => !daLay.has(item.id))].slice(0, 5);

    return dsNhiemVuDaPhanBo
      .map((nhiemVu) => {
        const khach = danhSachKhach.find((item) => item.id === nhiemVu.khachHangId);
        if (!khach) {
          return null;
        }

        const nhanVien = danhSachNhanVien.find((nv) => nv.id === nhiemVu.nguoiPhuTrachId);

        return {
          id: nhiemVu.id,
          tenKhach: khach.hoTen,
          nhom: khach.nhom,
          tongChiTieu: khach.tongChiTieu,
          soNgayChuaMua: khach.so_ngay_chua_mua,
          mucUuTien: nhiemVu.mucUuTien,
          nhanVien: nhanVien?.hoTen ?? "Chưa phân công",
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [danhSachKhach]);

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between border-b border-ivory-300 bg-ivory-100 px-4 py-3">
        <h3 className="text-lg font-semibold text-gray-800">Chăm Sóc Hôm Nay</h3>
        <button
          type="button"
          onClick={() => navigate("/cham-soc-khach-hang")}
          className="text-sm font-medium text-primary-600 hover:underline"
        >
          Xem tất cả →
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="border-b border-ivory-300 bg-ivory-100">
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">Tên KH</th>
              <th className="w-30 px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">Nhóm</th>
              <th className="w-[128px] whitespace-nowrap px-4 py-3 text-right text-xs font-medium uppercase tracking-wide text-gray-500">Tổng Chi Tiêu</th>
              <th className="w-[110px] px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">Số ngày chưa mua</th>
              <th className="w-[170px] px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">Ưu tiên</th>
              {!anNhanVien && (
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">Nhân viên</th>
              )}
            </tr>
          </thead>

          <tbody>
            {duLieu.map((item) => (
              <tr key={item.id} className="border-b border-ivory-200 hover:bg-primary-50">
                <td className="px-4 py-3 text-sm font-semibold text-gray-900">{item.tenKhach}</td>
                <td className="w-30 px-4 py-3">
                  <span className={["whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium", MAU_NHOM[item.nhom]].join(" ")}>
                    {NHAN_NHOM[item.nhom]}
                  </span>
                </td>
                <td className="w-[128px] whitespace-nowrap px-4 py-3 text-right text-sm font-semibold text-primary-600">
                  {dinhDangTien(item.tongChiTieu)}
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">{item.soNgayChuaMua}</td>
                <td className="w-[170px] px-4 py-3">
                  <span className={["whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium", MAU_UU_TIEN[item.mucUuTien]].join(" ")}>
                    {NHAN_UU_TIEN[item.mucUuTien]}
                  </span>
                </td>
                {!anNhanVien && (
                  <td className="px-4 py-3 text-sm text-gray-700">{item.nhanVien}</td>
                )}
              </tr>
            ))}

            {duLieu.length === 0 ? (
              <tr>
                <td colSpan={anNhanVien ? 5 : 6} className="px-4 py-8 text-center text-sm text-gray-400">
                  🎉 Tuyệt vời! Không có khách nào cần chăm sóc hôm nay.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}

