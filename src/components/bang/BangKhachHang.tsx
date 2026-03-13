import { ArrowUpDown, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { MAU_NHOM, NHAN_NHOM } from "@/constants/phanLoai";
import type { KhachHangDuLieu } from "@/data";
import type { NhanVien } from "@/types";
import { dinhDangNgay, dinhDangTien } from "@/utils/dinhDang";

type KhoaSort = "tongChiTieu" | "so_ngay_chua_mua";
type ThuTuSort = "asc" | "desc";

type BangKhachHangProps = {
  danhSach: KhachHangDuLieu[];
  danhSachNhanVien: NhanVien[];
  tuKhoa: string;
  onDoiTuKhoa: (value: string) => void;
  dangTai?: boolean;
  dangLoc?: boolean;
};

const SO_DONG_MOI_TRANG = 20;

export default function BangKhachHang({
  danhSach,
  danhSachNhanVien,
  tuKhoa,
  onDoiTuKhoa,
  dangTai = false,
  dangLoc = false,
}: BangKhachHangProps) {
  const navigate = useNavigate();
  const [khoaSort, setKhoaSort] = useState<KhoaSort>("tongChiTieu");
  const [thuTuSort, setThuTuSort] = useState<ThuTuSort>("desc");
  const [trang, setTrang] = useState(1);

  const doiSort = (khoaMoi: KhoaSort) => {
    if (khoaSort === khoaMoi) {
      setThuTuSort((prev) => (prev === "asc" ? "desc" : "asc"));
      return;
    }

    setKhoaSort(khoaMoi);
    setThuTuSort("desc");
  };

  const ketQuaTimKiem = useMemo(() => {
    const khoa = tuKhoa.trim().toLowerCase();
    if (!khoa) return danhSach;

    return danhSach.filter(
      (khach) =>
        khach.hoTen.toLowerCase().includes(khoa) ||
        khach.soDienThoai.toLowerCase().includes(khoa)
    );
  }, [danhSach, tuKhoa]);

  const daSort = useMemo(() => {
    const ds = [...ketQuaTimKiem];
    const huong = thuTuSort === "asc" ? 1 : -1;
    return ds.sort((a, b) => (a[khoaSort] - b[khoaSort]) * huong);
  }, [ketQuaTimKiem, khoaSort, thuTuSort]);

  const tongTrang = Math.max(1, Math.ceil(daSort.length / SO_DONG_MOI_TRANG));
  const trangHienTai = Math.min(trang, tongTrang);

  const duLieuTrang = useMemo(() => {
    const batDau = (trangHienTai - 1) * SO_DONG_MOI_TRANG;
    return daSort.slice(batDau, batDau + SO_DONG_MOI_TRANG);
  }, [daSort, trangHienTai]);

  return (
    <div className="card overflow-hidden">
      <div className="border-b border-gray-100 p-4">
        <label className="relative block">
          <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={tuKhoa}
            onChange={(e) => {
              setTrang(1);
              onDoiTuKhoa(e.target.value);
            }}
            placeholder="Tìm theo tên hoặc số điện thoại..."
            className="w-full rounded-lg border border-gray-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-primary-600"
          />
        </label>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">Tên KH + SĐT</th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">Nhóm</th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                <button className="inline-flex items-center gap-1" type="button" onClick={() => doiSort("tongChiTieu")}>
                  Tổng Chi Tiêu
                  <ArrowUpDown size={14} />
                </button>
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">Số Đơn</th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">Lần Mua Cuối</th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                <button className="inline-flex items-center gap-1" type="button" onClick={() => doiSort("so_ngay_chua_mua")}>
                  Số Ngày
                  <ArrowUpDown size={14} />
                </button>
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">NV Phụ Trách</th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">Thao Tác</th>
            </tr>
          </thead>

          <tbody>
            {dangTai
              ? Array.from({ length: 3 }).map((_, index) => (
                  <tr key={`loading-${index}`} className="border-t border-gray-100">
                    <td colSpan={8} className="px-4 py-4">
                      <div className="h-4 w-full animate-pulse rounded bg-gray-100" />
                    </td>
                  </tr>
                ))
              : duLieuTrang.map((khach) => {
                  const nhanVien = danhSachNhanVien.find((nv) => nv.id === khach.ma_nhan_vien);

                  return (
                    <tr key={khach.id} className="border-t border-gray-100 hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <div className="text-sm font-semibold text-gray-900">{khach.hoTen}</div>
                        <div className="text-xs text-gray-400">{khach.soDienThoai}</div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={["rounded-full px-2.5 py-1 text-xs font-medium", MAU_NHOM[khach.nhom]].join(" ")}>
                          {NHAN_NHOM[khach.nhom]}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm font-medium text-primary-600">{dinhDangTien(khach.tongChiTieu)}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{khach.soDonHang}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">
                        {khach.lanMuaGanNhat ? dinhDangNgay(khach.lanMuaGanNhat) : "-"}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-700">{khach.so_ngay_chua_mua}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{nhanVien?.hoTen ?? "Chưa phân công"}</td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => navigate(`/khach-hang/${khach.id}`)}
                          className="rounded-md border border-gray-200 px-2 py-1 text-xs text-gray-700 hover:bg-gray-100"
                        >
                          Xem Hồ Sơ
                        </button>
                      </td>
                    </tr>
                  );
                })}

            {!dangTai && duLieuTrang.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-10 text-center text-sm text-gray-400">
                  {dangLoc || tuKhoa.trim()
                    ? "🔍 Không tìm thấy kết quả phù hợp. Thử thay đổi bộ lọc."
                    : "Chưa có dữ liệu khách hàng."}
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
