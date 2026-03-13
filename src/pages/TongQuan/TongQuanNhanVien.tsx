import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { AlertTriangle, Crown, UserCheck, UsersRound } from "lucide-react";

import BangChamSocHomNay from "@/components/tong-quan/BangChamSocHomNay";
import PhanBoNhomKhach from "@/components/tong-quan/PhanBoNhomKhach";
import TheChiSo from "@/components/tong-quan/TheChiSo";
import type { KhachHangDuLieu } from "@/data";
import { taoNhiemVuChamSoc } from "@/utils/nhiemVuChamSoc";

type TongQuanNhanVienProps = {
  danhSachKhach: KhachHangDuLieu[];
};

export default function TongQuanNhanVien({ danhSachKhach }: TongQuanNhanVienProps) {
  const navigate = useNavigate();

  const soLieu = useMemo(() => {
    const tongKhachCuaToi = danhSachKhach.length;
    const canChamSoc = taoNhiemVuChamSoc(danhSachKhach).length;
    const vipCuaToi = danhSachKhach.filter((khach) => khach.nhom === "vip").length;
    const khongHoatDong = danhSachKhach.filter((khach) => khach.nhom === "khong-hoat-dong").length;

    return { tongKhachCuaToi, canChamSoc, vipCuaToi, khongHoatDong };
  }, [danhSachKhach]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
        <TheChiSo
          tieuDe="Khách Của Tôi"
          giaTri={soLieu.tongKhachCuaToi}
          moTa="Danh sách phụ trách"
          icon={<UsersRound size={18} />}
          mauSac="bg-[#1A5C45]"
        />
        <TheChiSo
          tieuDe="Cần Chăm Sóc"
          giaTri={soLieu.canChamSoc}
          moTa="Dựa trên chu kỳ theo dõi"
          icon={<UserCheck size={18} />}
          mauSac="bg-emerald-600"
        />
        <TheChiSo
          tieuDe="VIP Của Tôi"
          giaTri={soLieu.vipCuaToi}
          moTa="Khách giá trị cao"
          icon={<Crown size={18} />}
          mauSac="bg-[#B8860B]"
          mauNenThe="bg-[#FDFAEE]"
        />
        <TheChiSo
          tieuDe="Không Hoạt Động"
          giaTri={soLieu.khongHoatDong}
          moTa="> 90 ngày chưa mua"
          icon={<AlertTriangle size={18} />}
          mauSac="bg-amber-500"
          onClick={() => navigate("/cham-soc-khach-hang?nhom=khong-hoat-dong")}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-5">
          <PhanBoNhomKhach danhSachKhach={danhSachKhach} />
        </div>
        <div className="xl:col-span-7">
          <BangChamSocHomNay danhSachKhach={danhSachKhach} anNhanVien />
        </div>
      </div>
    </div>
  );
}
