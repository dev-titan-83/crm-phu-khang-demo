import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { AlertTriangle, Crown, TrendingUp, Users, UserRoundCheck } from "lucide-react";

import BangChamSocHomNay from "@/components/tong-quan/BangChamSocHomNay";
import PhanBoNhomKhach from "@/components/tong-quan/PhanBoNhomKhach";
import TheChiSo from "@/components/tong-quan/TheChiSo";
import type { KhachHangDuLieu } from "@/data";
import { dinhDangTien } from "@/utils/dinhDang";
import { taoNhiemVuChamSoc } from "@/utils/nhiemVuChamSoc";

type TongQuanQuanLyProps = {
  danhSachKhach: KhachHangDuLieu[];
};

export default function TongQuanQuanLy({ danhSachKhach }: TongQuanQuanLyProps) {
  const navigate = useNavigate();

  const soLieu = useMemo(() => {
    const tongKhach = danhSachKhach.length;
    const soVip = danhSachKhach.filter((khach) => khach.nhom === "vip").length;
    const soKhongHoatDong = danhSachKhach.filter((khach) => khach.nhom === "khong-hoat-dong").length;
    const soCanChamSoc = taoNhiemVuChamSoc(danhSachKhach).length;
    const doanhThuQuayLai = danhSachKhach
      .filter((khach) => khach.soDonHang >= 2)
      .reduce((tong, khach) => tong + khach.tongChiTieu, 0);

    return { tongKhach, soVip, soKhongHoatDong, soCanChamSoc, doanhThuQuayLai };
  }, [danhSachKhach]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-5">
        <TheChiSo
          tieuDe="Tổng Khách Hàng"
          giaTri={soLieu.tongKhach}
          moTa="Toàn hệ thống"
          icon={<Users size={18} />}
          mauSac="bg-[#1A5C45]"
        />
        <TheChiSo
          tieuDe="Khách VIP"
          giaTri={soLieu.soVip}
          moTa="Nhóm giá trị cao"
          icon={<Crown size={18} />}
          mauSac="bg-[#B8860B]"
          mauNenThe="bg-[#FDFAEE]"
          onClick={() => navigate("/cham-soc-khach-hang?nhom=vip")}
        />
        <TheChiSo
          tieuDe="Không Hoạt Động"
          giaTri={soLieu.soKhongHoatDong}
          moTa="> 90 ngày chưa mua"
          icon={<AlertTriangle size={18} />}
          mauSac="bg-amber-500"
          onClick={() => navigate("/cham-soc-khach-hang?nhom=khong-hoat-dong")}
        />
        <TheChiSo
          tieuDe="Cần Chăm Sóc Hôm Nay"
          giaTri={soLieu.soCanChamSoc}
          moTa="Ưu tiên theo rule CRM"
          icon={<UserRoundCheck size={18} />}
          mauSac="bg-emerald-600"
        />
        <TheChiSo
          tieuDe="Doanh Thu Từ Khách Quay Lại"
          giaTri={dinhDangTien(soLieu.doanhThuQuayLai)}
          moTa="Khách đã mua từ 2 đơn trở lên"
          icon={<TrendingUp size={18} />}
          mauSac="bg-emerald-600"
          mauNenThe="bg-emerald-50"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-3">
          <PhanBoNhomKhach danhSachKhach={danhSachKhach} />
        </div>
        <div className="xl:col-span-9">
          <BangChamSocHomNay danhSachKhach={danhSachKhach} />
        </div>
      </div>
    </div>
  );
}
