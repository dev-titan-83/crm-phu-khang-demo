import { Check, ChevronDown } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import BangKhachHang from "@/components/bang/BangKhachHang";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { danhSachNhanVien } from "@/data";
import { useDuLieuTheoCheDo } from "@/hooks/useDuLieuTheoCheDo";
import { cn } from "@/lib/utils";

const LUA_CHON_NHOM = [
  { value: "tat-ca", label: "Tất cả" },
  { value: "vip", label: "VIP" },
  { value: "than-thiet", label: "Thân Thiết" },
  { value: "tiem-nang", label: "Tiềm Năng" },
  { value: "mot-lan", label: "Mua Một Lần" },
  { value: "khong-hoat-dong", label: "Lâu chưa quay lại" },
  { value: "da-mat", label: "Rất lâu chưa quay lại" },
] as const;

const LUA_CHON_UU_TIEN = [
  { value: "tat-ca", label: "Tất cả" },
  { value: "CAO", label: "Cao" },
  { value: "TRUNG_BINH", label: "Trung Bình" },
  { value: "THAP", label: "Thấp" },
] as const;

export default function KhachHang() {
  const navigate = useNavigate();
  const { khachHienThi, laQuanLy } = useDuLieuTheoCheDo();

  const [nhom, setNhom] = useState("tat-ca");
  const [nhanVien, setNhanVien] = useState("tat-ca");
  const [mucUuTien, setMucUuTien] = useState("tat-ca");
  const [tuKhoa, setTuKhoa] = useState("");
  const [dangTaiBang, setDangTaiBang] = useState(true);

  useEffect(() => {
    if (!laQuanLy) {
      navigate("/khach-hang", { replace: true });
    }
  }, [laQuanLy, navigate]);

  const duLieuLoc = useMemo(() => {
    return khachHienThi.filter((khach) => {
      if (nhom !== "tat-ca" && khach.nhom !== nhom) return false;
      if (mucUuTien !== "tat-ca" && khach.muc_uu_tien !== mucUuTien) return false;
      if (laQuanLy && nhanVien !== "tat-ca" && khach.ma_nhan_vien !== nhanVien) return false;
      return true;
    });
  }, [khachHienThi, laQuanLy, mucUuTien, nhanVien, nhom]);

  const dangLoc =
    nhom !== "tat-ca" ||
    mucUuTien !== "tat-ca" ||
    (laQuanLy && nhanVien !== "tat-ca");

  useEffect(() => {
    setDangTaiBang(true);
    const timer = window.setTimeout(() => setDangTaiBang(false), 220);
    return () => window.clearTimeout(timer);
  }, [nhom, nhanVien, mucUuTien, khachHienThi]);

  const nhanNhom = LUA_CHON_NHOM.find((item) => item.value === nhom)?.label ?? "Tất cả";
  const nhanUuTien = LUA_CHON_UU_TIEN.find((item) => item.value === mucUuTien)?.label ?? "Tất cả";

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Tất Cả Khách Hàng</h1>
        <p className="mt-1 text-sm text-gray-500">{duLieuLoc.length} khách hàng</p>
      </div>

      <div className="card p-4">
        <div className="flex flex-wrap items-end gap-3">
          <div className="flex min-w-[180px] flex-col gap-1 text-xs text-gray-500">
            <span>Nhóm</span>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className={cn(
                    "flex items-center justify-between rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700",
                    "transition-colors hover:border-emerald-300 hover:bg-emerald-50"
                  )}
                >
                  <span>{nhanNhom}</span>
                  <ChevronDown className="h-4 w-4 opacity-70" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-[180px] rounded-xl border border-ivory-300 bg-white p-1.5 shadow-lg">
                {LUA_CHON_NHOM.map((item) => (
                  <DropdownMenuItem
                    key={item.value}
                    onClick={() => setNhom(item.value)}
                    className={cn(
                      "flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm",
                      nhom === item.value
                        ? "bg-[#1A5C45] text-white focus:bg-[#2D8A6B] focus:text-white"
                        : "text-gray-700 focus:bg-emerald-50 focus:text-emerald-700"
                    )}
                  >
                    {item.label}
                    {nhom === item.value ? <Check className="h-4 w-4" /> : null}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {laQuanLy ? (
            <label className="flex min-w-[180px] flex-col gap-1 text-xs text-gray-500">
              Nhân Viên
              <select
                value={nhanVien}
                onChange={(e) => setNhanVien(e.target.value)}
                className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700"
              >
                <option value="tat-ca">Tất cả</option>
                {danhSachNhanVien.map((nv) => (
                  <option key={nv.id} value={nv.id}>
                    {nv.hoTen}
                  </option>
                ))}
              </select>
            </label>
          ) : null}

          <div className="flex min-w-[180px] flex-col gap-1 text-xs text-gray-500">
            <span>Ưu Tiên</span>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className={cn(
                    "flex items-center justify-between rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700",
                    "transition-colors hover:border-emerald-300 hover:bg-emerald-50"
                  )}
                >
                  <span>{nhanUuTien}</span>
                  <ChevronDown className="h-4 w-4 opacity-70" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-[180px] rounded-xl border border-ivory-300 bg-white p-1.5 shadow-lg">
                {LUA_CHON_UU_TIEN.map((item) => (
                  <DropdownMenuItem
                    key={item.value}
                    onClick={() => setMucUuTien(item.value)}
                    className={cn(
                      "flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm",
                      mucUuTien === item.value
                        ? "bg-[#1A5C45] text-white focus:bg-[#2D8A6B] focus:text-white"
                        : "text-gray-700 focus:bg-emerald-50 focus:text-emerald-700"
                    )}
                  >
                    {item.label}
                    {mucUuTien === item.value ? <Check className="h-4 w-4" /> : null}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      <BangKhachHang
        danhSach={duLieuLoc}
        danhSachNhanVien={danhSachNhanVien}
        tuKhoa={tuKhoa}
        onDoiTuKhoa={setTuKhoa}
        dangTai={dangTaiBang}
        dangLoc={dangLoc}
      />
    </div>
  );
}

