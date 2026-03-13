import { ArrowUpDown, CheckCircle2, FilePenLine, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { MAU_NHOM, MAU_UU_TIEN, NHAN_NHOM, NHAN_UU_TIEN } from "@/constants/phanLoai";
import type { MucUuTien, NhomKhach } from "@/types";
import { dinhDangNgay, dinhDangTien } from "@/utils/dinhDang";
import { QUY_TAC_THEO_DOI } from "@/utils/nhiemVuChamSoc";

export type DongChamSoc = {
  id: string;
  tenKhach: string;
  soDienThoai: string;
  nhom: NhomKhach;
  lanMuaGanNhat: string | undefined;
  tongChiTieu: number;
  soNgayChuaMua: number;
  mucUuTien: MucUuTien;
  tenNhanVien: string;
  maNhanVien: string;
};

type KhoaSort = "soNgayChuaMua" | "tongChiTieu";
type ThuTuSort = "asc" | "desc";

const SO_DONG_MOI_TRANG = 20;

type BangChamSocProps = {
  danhSach: DongChamSoc[];
  laQuanLy: boolean;
  dangTai?: boolean;
  dangLoc?: boolean;
};

export default function BangChamSoc({ danhSach, laQuanLy, dangTai = false, dangLoc = false }: BangChamSocProps) {
  const navigate = useNavigate();
  const [khoaSort, setKhoaSort] = useState<KhoaSort>("soNgayChuaMua");
  const [thuTuSort, setThuTuSort] = useState<ThuTuSort>("desc");
  const [trang, setTrang] = useState(1);

  useEffect(() => {
    setTrang(1);
  }, [danhSach]);

  const doiSort = (khoaMoi: KhoaSort) => {
    if (khoaSort === khoaMoi) {
      setThuTuSort((prev) => (prev === "asc" ? "desc" : "asc"));
      return;
    }

    setKhoaSort(khoaMoi);
    setThuTuSort("desc");
    setTrang(1);
  };

  const duLieuDaSort = useMemo(() => {
    const copy = [...danhSach];

    return copy.sort((a, b) => {
      const dau = thuTuSort === "asc" ? 1 : -1;
      return (a[khoaSort] - b[khoaSort]) * dau;
    });
  }, [danhSach, khoaSort, thuTuSort]);

  const tongTrang = Math.max(1, Math.ceil(duLieuDaSort.length / SO_DONG_MOI_TRANG));
  const trangHienTai = Math.min(trang, tongTrang);

  const duLieuTrang = useMemo(() => {
    const batDau = (trangHienTai - 1) * SO_DONG_MOI_TRANG;
    return duLieuDaSort.slice(batDau, batDau + SO_DONG_MOI_TRANG);
  }, [duLieuDaSort, trangHienTai]);

  const colSpan = laQuanLy ? 8 : 7;

  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">Khách hàng</th>
              <th className="w-[208px] px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">Nhóm</th>
              <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">Lần mua gần nhất</th>
              <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                <button type="button" onClick={() => doiSort("tongChiTieu")} className="inline-flex items-center gap-1">
                  Tổng chi tiêu
                  <ArrowUpDown size={14} />
                </button>
              </th>
              <th className="w-[110px] px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                <button type="button" onClick={() => doiSort("soNgayChuaMua")} className="inline-flex items-center gap-1">
                  Số ngày chưa mua
                  <ArrowUpDown size={14} />
                </button>
              </th>
              <th className="w-[165px] px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">Ưu tiên</th>
              {laQuanLy ? (
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">Nhân viên</th>
              ) : null}
              <th className="w-[112px] px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">Thao tác</th>
            </tr>
          </thead>

          <tbody>
            {dangTai
              ? Array.from({ length: 3 }).map((_, index) => (
                  <tr key={`skeleton-${index}`} className="border-t border-gray-100">
                    <td colSpan={colSpan} className="px-4 py-4">
                      <div className="h-4 w-full animate-pulse rounded bg-gray-100" />
                    </td>
                  </tr>
                ))
              : duLieuTrang.map((item) => {
                  const vuotNguong = item.soNgayChuaMua > QUY_TAC_THEO_DOI[item.nhom].chuKyNgay;

                  return (
                    <tr key={item.id} className="border-t border-gray-100 transition-colors hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <div className="text-sm font-semibold text-gray-900">{item.tenKhach}</div>
                        <div className="text-xs text-gray-400">{item.soDienThoai}</div>
                      </td>

                      <td className="w-[208px] px-4 py-3">
                        <span className={["whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium", MAU_NHOM[item.nhom]].join(" ")}>
                          {NHAN_NHOM[item.nhom]}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-700">
                        {item.lanMuaGanNhat ? dinhDangNgay(item.lanMuaGanNhat) : "-"}
                      </td>

                      <td className="whitespace-nowrap px-4 py-3 text-sm font-medium text-primary-600">{dinhDangTien(item.tongChiTieu)}</td>

                      <td className={["w-[110px] px-4 py-3 text-sm", vuotNguong ? "font-semibold text-red-600" : "text-gray-700"].join(" ")}>
                        {item.soNgayChuaMua}
                      </td>

                      <td className="w-[165px] px-4 py-3">
                        <span
                          className={[
                            "whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium",
                            MAU_UU_TIEN[item.mucUuTien],
                          ].join(" ")}
                        >
                          {NHAN_UU_TIEN[item.mucUuTien]}
                        </span>
                      </td>

                      {laQuanLy ? <td className="px-4 py-3 text-sm text-gray-700">{item.tenNhanVien}</td> : null}

                      <td className="w-[112px] px-4 py-3">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            title="Xem hồ sơ"
                            aria-label="Xem hồ sơ"
                            onClick={() => navigate(`/khach-hang/${item.id}`)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 text-gray-700 transition-colors hover:bg-gray-100"
                          >
                            <Search size={14} />
                          </button>
                          <button
                            type="button"
                            title="Đã liên hệ"
                            aria-label="Đã liên hệ"
                            onClick={() => navigate(`/khach-hang/${item.id}`)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-emerald-200 text-emerald-700 transition-colors hover:bg-emerald-50"
                          >
                            <CheckCircle2 size={14} />
                          </button>
                          <button
                            type="button"
                            title="Ghi chú"
                            aria-label="Ghi chú"
                            onClick={() => navigate(`/khach-hang/${item.id}`)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-amber-200 text-amber-700 transition-colors hover:bg-amber-50"
                          >
                            <FilePenLine size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}

            {!dangTai && duLieuTrang.length === 0 ? (
              <tr>
                <td colSpan={colSpan} className="px-4 py-12 text-center text-sm text-gray-400">
                  {dangLoc
                    ? "🔍 Không tìm thấy kết quả phù hợp. Thử thay đổi bộ lọc."
                    : "🎉 Tuyệt vời! Không có khách nào cần chăm sóc hôm nay."}
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-end gap-2 border-t border-gray-100 p-4">
        <button
          type="button"
          onClick={() => setTrang((prev) => Math.max(1, prev - 1))}
          disabled={trangHienTai <= 1}
          className="rounded-md border border-gray-200 px-3 py-1 text-sm text-gray-700 disabled:opacity-50"
        >
          Trước
        </button>
        <span className="text-sm text-gray-500">
          Trang {trangHienTai}/{tongTrang}
        </span>
        <button
          type="button"
          onClick={() => setTrang((prev) => Math.min(tongTrang, prev + 1))}
          disabled={trangHienTai >= tongTrang}
          className="rounded-md border border-gray-200 px-3 py-1 text-sm text-gray-700 disabled:opacity-50"
        >
          Sau
        </button>
      </div>
    </div>
  );
}

