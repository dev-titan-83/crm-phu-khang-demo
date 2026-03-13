import TongQuanNhanVien from "./TongQuanNhanVien";
import TongQuanQuanLy from "./TongQuanQuanLy";

import { useDuLieuTheoCheDo } from "@/hooks/useDuLieuTheoCheDo";

export default function TongQuan() {
  const { khachHienThi, laQuanLy } = useDuLieuTheoCheDo();

  if (laQuanLy) {
    return <TongQuanQuanLy danhSachKhach={khachHienThi} />;
  }

  return <TongQuanNhanVien danhSachKhach={khachHienThi} />;
}
