import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import BangChamSoc, { type DongChamSoc } from "@/components/bang/BangChamSoc";
import BoDaoLoc from "@/components/DanhSachChamSoc/BoDaoLoc";
import { danhSachNhanVien } from "@/data";
import { useDuLieuTheoCheDo } from "@/hooks/useDuLieuTheoCheDo";
import { useLocStore } from "@/store/locStore";
import type { MucUuTien, NhomKhach } from "@/types";
import { taoNhiemVuChamSoc } from "@/utils/nhiemVuChamSoc";

const NHOM_HOP_LE = new Set<string>([
  "vip",
  "than-thiet",
  "tiem-nang",
  "mot-lan",
  "khong-hoat-dong",
  "da-mat",
]);

const apDungBoDaoLoc = (
  danhSach: DongChamSoc[],
  boLoc: {
    nhomKhach: string;
    soNgayChuaMua: string;
    mucUuTien: string;
    nhanVien: string;
    laQuanLy: boolean;
  }
): DongChamSoc[] => {
  return danhSach.filter((dong) => {
    if (boLoc.nhomKhach !== "tat-ca" && dong.nhom !== boLoc.nhomKhach) return false;
    if (boLoc.mucUuTien !== "tat-ca" && dong.mucUuTien !== boLoc.mucUuTien) return false;
    if (boLoc.laQuanLy && boLoc.nhanVien !== "tat-ca" && dong.maNhanVien !== boLoc.nhanVien) return false;

    if (boLoc.soNgayChuaMua === "duoi-30" && dong.soNgayChuaMua >= 30) return false;
    if (boLoc.soNgayChuaMua === "30-60" && (dong.soNgayChuaMua < 30 || dong.soNgayChuaMua > 60)) return false;
    if (boLoc.soNgayChuaMua === "60-90" && (dong.soNgayChuaMua < 60 || dong.soNgayChuaMua > 90)) return false;
    if (boLoc.soNgayChuaMua === "tren-90" && dong.soNgayChuaMua <= 90) return false;

    return true;
  });
};

export default function DanhSachChamSoc() {
  const { khachHienThi, laQuanLy } = useDuLieuTheoCheDo();
  const { nhomKhach, nhanVien, soNgayChuaMua, mucUuTien, datLoc, xoaLoc } = useLocStore();
  const [searchParams] = useSearchParams();
  const [dangTaiBang, setDangTaiBang] = useState(true);

  useEffect(() => {
    const nhomQuery = searchParams.get("nhom");
    if (nhomQuery && NHOM_HOP_LE.has(nhomQuery)) {
      datLoc("nhomKhach", nhomQuery);
    }
  }, [datLoc, searchParams]);

  const duLieuRaw = useMemo(() => {
    const dsNhiemVu = taoNhiemVuChamSoc(khachHienThi);

    return dsNhiemVu
      .map((nhiemVu) => {
        const khach = khachHienThi.find((item) => item.id === nhiemVu.khachHangId);
        if (!khach) return null;

        const nhanVienPhuTrach = danhSachNhanVien.find((nv) => nv.id === khach.ma_nhan_vien);

        return {
          id: khach.id,
          tenKhach: khach.hoTen,
          soDienThoai: khach.soDienThoai,
          nhom: khach.nhom as NhomKhach,
          lanMuaGanNhat: khach.lanMuaGanNhat,
          tongChiTieu: khach.tongChiTieu,
          soNgayChuaMua: khach.so_ngay_chua_mua,
          mucUuTien: nhiemVu.mucUuTien as MucUuTien,
          tenNhanVien: nhanVienPhuTrach?.hoTen ?? "Chưa phân công",
          maNhanVien: khach.ma_nhan_vien,
        } satisfies DongChamSoc;
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [khachHienThi]);

  const duLieu = useMemo(
    () =>
      apDungBoDaoLoc(duLieuRaw, {
        nhomKhach,
        soNgayChuaMua,
        mucUuTien,
        nhanVien,
        laQuanLy,
      }),
    [duLieuRaw, laQuanLy, mucUuTien, nhanVien, nhomKhach, soNgayChuaMua]
  );

  const dangLoc =
    nhomKhach !== "tat-ca" ||
    soNgayChuaMua !== "tat-ca" ||
    mucUuTien !== "tat-ca" ||
    (laQuanLy && nhanVien !== "tat-ca");

  useEffect(() => {
    setDangTaiBang(true);
    const timer = window.setTimeout(() => setDangTaiBang(false), 220);
    return () => window.clearTimeout(timer);
  }, [duLieuRaw, nhomKhach, soNgayChuaMua, mucUuTien, nhanVien, laQuanLy]);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Danh Sách Chăm Sóc Khách Hàng</h1>
        <p className="mt-1 text-sm text-gray-500">{duLieu.length} nhiệm vụ cần xử lý</p>
      </div>

      <BoDaoLoc
        nhomKhach={nhomKhach}
        soNgayChuaMua={soNgayChuaMua}
        mucUuTien={mucUuTien}
        nhanVien={nhanVien}
        laQuanLy={laQuanLy}
        danhSachNhanVien={danhSachNhanVien}
        soKetQua={duLieu.length}
        datLoc={datLoc}
        xoaLoc={xoaLoc}
      />

      <BangChamSoc danhSach={duLieu} laQuanLy={laQuanLy} dangTai={dangTaiBang} dangLoc={dangLoc} />
    </div>
  );
}
