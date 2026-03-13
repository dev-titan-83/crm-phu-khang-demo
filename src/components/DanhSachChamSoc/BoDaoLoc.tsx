import { Check, ChevronDown } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import type { NhanVien } from "@/types";

type BoDaoLocProps = {
  nhomKhach: string;
  soNgayChuaMua: string;
  mucUuTien: string;
  nhanVien: string;
  laQuanLy: boolean;
  danhSachNhanVien: NhanVien[];
  soKetQua: number;
  datLoc: (truong: "nhomKhach" | "soNgayChuaMua" | "mucUuTien" | "nhanVien", giaTri: string) => void;
  xoaLoc: () => void;
};

type LuaChon = {
  value: string;
  label: string;
};

const LUA_CHON_NHOM: LuaChon[] = [
  { value: "tat-ca", label: "Tất cả" },
  { value: "vip", label: "VIP" },
  { value: "than-thiet", label: "Thân Thiết" },
  { value: "tiem-nang", label: "Tiềm Năng" },
  { value: "mot-lan", label: "Mua Một Lần" },
  { value: "khong-hoat-dong", label: "Lâu chưa quay lại" },
  { value: "da-mat", label: "Rất lâu chưa quay lại" },
];

const LUA_CHON_SO_NGAY: LuaChon[] = [
  { value: "tat-ca", label: "Tất cả" },
  { value: "duoi-30", label: "Dưới 30" },
  { value: "30-60", label: "30–60 ngày" },
  { value: "60-90", label: "60–90 ngày" },
  { value: "tren-90", label: "Trên 90 ngày" },
];

const LUA_CHON_UU_TIEN: LuaChon[] = [
  { value: "tat-ca", label: "Tất cả" },
  { value: "CAO", label: "Cao" },
  { value: "TRUNG_BINH", label: "Trung Bình" },
  { value: "THAP", label: "Thấp" },
];

function FilterDropdown({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: LuaChon[];
  onChange: (value: string) => void;
}) {
  const labelHienThi = options.find((item) => item.value === value)?.label ?? "Tất cả";

  return (
    <div className="flex min-w-[180px] flex-col gap-1 text-xs text-gray-500">
      <span>{label}</span>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            className={cn(
              "flex items-center justify-between rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700",
              "transition-colors hover:border-emerald-300 hover:bg-emerald-50"
            )}
          >
            <span>{labelHienThi}</span>
            <ChevronDown className="h-4 w-4 opacity-70" />
          </button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="start" className="w-[180px] rounded-xl border border-ivory-300 bg-white p-1.5 shadow-lg">
          {options.map((item) => (
            <DropdownMenuItem
              key={item.value}
              onClick={() => onChange(item.value)}
              className={cn(
                "flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm",
                value === item.value
                  ? "bg-[#1A5C45] text-white focus:bg-[#2D8A6B] focus:text-white"
                  : "text-gray-700 focus:bg-emerald-50 focus:text-emerald-700"
              )}
            >
              {item.label}
              {value === item.value ? <Check className="h-4 w-4" /> : null}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

export default function BoDaoLoc({
  nhomKhach,
  soNgayChuaMua,
  mucUuTien,
  nhanVien,
  laQuanLy,
  danhSachNhanVien,
  soKetQua,
  datLoc,
  xoaLoc,
}: BoDaoLocProps) {
  const coLoc =
    nhomKhach !== "tat-ca" ||
    soNgayChuaMua !== "tat-ca" ||
    mucUuTien !== "tat-ca" ||
    (laQuanLy && nhanVien !== "tat-ca");

  const luaChonNhanVien: LuaChon[] = [
    { value: "tat-ca", label: "Tất cả" },
    ...danhSachNhanVien.map((nv) => ({ value: nv.id, label: nv.hoTen })),
  ];

  return (
    <div className="card p-4">
      <div className="flex flex-wrap items-end gap-3">
        <FilterDropdown
          label="Nhóm khách"
          value={nhomKhach}
          options={LUA_CHON_NHOM}
          onChange={(value) => datLoc("nhomKhach", value)}
        />

        <FilterDropdown
          label="Số ngày chưa mua"
          value={soNgayChuaMua}
          options={LUA_CHON_SO_NGAY}
          onChange={(value) => datLoc("soNgayChuaMua", value)}
        />

        <FilterDropdown
          label="Mức ưu tiên"
          value={mucUuTien}
          options={LUA_CHON_UU_TIEN}
          onChange={(value) => datLoc("mucUuTien", value)}
        />

        {laQuanLy ? (
          <FilterDropdown
            label="Nhân viên"
            value={nhanVien}
            options={luaChonNhanVien}
            onChange={(value) => datLoc("nhanVien", value)}
          />
        ) : null}

        {coLoc ? (
          <button
            type="button"
            onClick={xoaLoc}
            className="h-10 rounded-lg border border-gray-200 px-3 text-sm text-gray-700 hover:bg-gray-100"
          >
            Xoá bộ lọc
          </button>
        ) : null}

        <div className="ml-auto text-sm text-gray-500">Đang hiển thị {soKetQua} khách</div>
      </div>
    </div>
  );
}

