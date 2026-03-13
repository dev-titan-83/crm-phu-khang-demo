import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { MAU_NHOM, MAU_UU_TIEN, NHAN_NHOM, NHAN_UU_TIEN } from "@/constants/phanLoai";
import { danhSachNhanVien } from "@/data";
import { useDuLieuTheoCheDo } from "@/hooks/useDuLieuTheoCheDo";
import { dinhDangNgay, dinhDangTien } from "@/utils/dinhDang";
import { ModalThemGhiChu } from "@/components/modal/ModalThemGhiChu";
import { ModalDatLich } from "@/components/modal/ModalDatLich";
import LichSuChamSoc from "./LichSuChamSoc";
import LichSuMuaHang from "./LichSuMuaHang";

type Tab = "lich-su-mua-hang" | "lich-su-cham-soc" | "thong-tin-lien-he";

export default function HoSoKhachHang() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { khachHienThi } = useDuLieuTheoCheDo();
  const [tab, setTab] = useState<Tab>("lich-su-mua-hang");
  const [daCopy, setDaCopy] = useState(false);
  const [modalGhiChuOpen, setModalGhiChuOpen] = useState(false);
  const [modalDatLichOpen, setModalDatLichOpen] = useState(false);

  const khach = useMemo(
    () => khachHienThi.find((item) => item.id === id),
    [id, khachHienThi]
  );

  if (!khach) {
    return (
      <div className="card flex min-h-[280px] flex-col items-center justify-center gap-4 p-6 text-center">
        <p className="text-lg font-semibold text-gray-700">Không tìm thấy khách hàng</p>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="btn-secondary"
        >
          ← Quay lại
        </button>
      </div>
    );
  }

  const nhanVienPhuTrach = danhSachNhanVien.find((nv) => nv.id === khach.ma_nhan_vien);

  const copySoDienThoai = async () => {
    try {
      await navigator.clipboard.writeText(khach.soDienThoai);
      setDaCopy(true);
      window.setTimeout(() => setDaCopy(false), 1500);
    } catch {
      setDaCopy(false);
    }
  };

  return (
    <div className="space-y-6 pb-24">
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-4 text-sm font-medium text-primary-600 hover:underline"
        >
          ← Quay lại
        </button>

        <div className="mb-5 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold text-gray-900">{khach.hoTen}</h1>
          <span className={["rounded-full px-2.5 py-1 text-xs font-medium", MAU_NHOM[khach.nhom]].join(" ")}>
            {NHAN_NHOM[khach.nhom]}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-lg border border-ivory-300 bg-ivory-100 p-3">
            <div className="text-xs text-gray-500">Tổng Chi Tiêu</div>
            <div className="mt-1 text-lg font-semibold text-primary-600">{dinhDangTien(khach.tongChiTieu)}</div>
          </div>
          <div className="rounded-lg border border-ivory-300 bg-ivory-100 p-3">
            <div className="text-xs text-gray-500">Số Đơn Hàng</div>
            <div className="mt-1 text-lg font-semibold text-gray-900">{khach.soDonHang}</div>
          </div>
          <div className="rounded-lg border border-ivory-300 bg-ivory-100 p-3">
            <div className="text-xs text-gray-500">Lần Mua Cuối</div>
            <div className="mt-1 text-lg font-semibold text-gray-900">
              {khach.lanMuaGanNhat ? dinhDangNgay(khach.lanMuaGanNhat) : "-"}
            </div>
          </div>
          <div className="rounded-lg border border-ivory-300 bg-ivory-100 p-3">
            <div className="text-xs text-gray-500">Mức Ưu Tiên</div>
            <div className="mt-1">
              <span className={["rounded-full px-2.5 py-1 text-xs font-medium", MAU_UU_TIEN[khach.muc_uu_tien]].join(" ")}>
                {NHAN_UU_TIEN[khach.muc_uu_tien]}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-ivory-300 pb-2">
        <button
          type="button"
          onClick={() => setTab("lich-su-mua-hang")}
          className={[
            "rounded-lg px-3 py-2 text-sm",
            tab === "lich-su-mua-hang" ? "bg-[#1A5C45] text-white" : "bg-white text-gray-600",
          ].join(" ")}
        >
          Lịch Sử Mua Hàng
        </button>
        <button
          type="button"
          onClick={() => setTab("lich-su-cham-soc")}
          className={[
            "rounded-lg px-3 py-2 text-sm",
            tab === "lich-su-cham-soc" ? "bg-[#1A5C45] text-white" : "bg-white text-gray-600",
          ].join(" ")}
        >
          Lịch Sử Chăm Sóc
        </button>
        <button
          type="button"
          onClick={() => setTab("thong-tin-lien-he")}
          className={[
            "rounded-lg px-3 py-2 text-sm",
            tab === "thong-tin-lien-he" ? "bg-[#1A5C45] text-white" : "bg-white text-gray-600",
          ].join(" ")}
        >
          Thông Tin Liên Hệ
        </button>
      </div>

      {tab === "lich-su-mua-hang" ? <LichSuMuaHang khachHangId={khach.id} /> : null}
      {tab === "lich-su-cham-soc" ? <LichSuChamSoc khachHangId={khach.id} /> : null}

      {tab === "thong-tin-lien-he" ? (
        <div className="card p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <div className="text-xs text-gray-500">Số điện thoại</div>
              <button
                type="button"
                onClick={copySoDienThoai}
                className="mt-1 text-sm font-medium text-primary-600 hover:underline"
              >
                {khach.soDienThoai}
              </button>
              {daCopy ? <div className="text-xs text-emerald-600">Đã copy</div> : null}
            </div>
            <div>
              <div className="text-xs text-gray-500">Email</div>
              <div className="mt-1 text-sm text-gray-800">{khach.email ?? "-"}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500">Ngày tạo tài khoản</div>
              <div className="mt-1 text-sm text-gray-800">{dinhDangNgay(khach.ngayTao)}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500">Nhân viên phụ trách</div>
              <div className="mt-1 text-sm text-gray-800">{nhanVienPhuTrach?.hoTen ?? "Chưa phân công"}</div>
            </div>
          </div>
        </div>
      ) : null}

      <div className="crm-action-bar">
        <button type="button" className="btn-primary" onClick={() => setModalGhiChuOpen(true)}>
          📝 Thêm Ghi Chú Chăm Sóc
        </button>
        <button type="button" className="btn-secondary" onClick={() => setModalDatLichOpen(true)}>
          📅 Đặt Lịch Theo Dõi
        </button>
      </div>

      <ModalThemGhiChu
        open={modalGhiChuOpen}
        onOpenChange={setModalGhiChuOpen}
        khachHangId={khach.id}
        tenKhachHang={khach.hoTen}
      />
      <ModalDatLich
        open={modalDatLichOpen}
        onOpenChange={setModalDatLichOpen}
        khachHangId={khach.id}
        tenKhachHang={khach.hoTen}
      />
    </div>
  );
}

