import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { NHAN_NHOM } from "@/constants/phanLoai";
import type { KhachHangDuLieu } from "@/data";
import type { NhomKhach } from "@/types";

const DS_NHOM: NhomKhach[] = [
  "vip",
  "than-thiet",
  "tiem-nang",
  "mot-lan",
  "khong-hoat-dong",
  "da-mat",
];

type BarConfig = { gradient: string; glow: string; dot: string };

const BAR_CONFIG: Record<NhomKhach, BarConfig> = {
  vip: {
    gradient: "linear-gradient(135deg, #c084fc 0%, #a855f7 45%, #7c3aed 100%)",
    glow: "rgba(139, 92, 246, 0.45)",
    dot: "#a855f7",
  },
  "than-thiet": {
    gradient: "linear-gradient(135deg, #60a5fa 0%, #3b82f6 45%, #1d4ed8 100%)",
    glow: "rgba(59, 130, 246, 0.4)",
    dot: "#3b82f6",
  },
  "tiem-nang": {
    gradient: "linear-gradient(135deg, #6ee7b7 0%, #10b981 45%, #047857 100%)",
    glow: "rgba(16, 185, 129, 0.4)",
    dot: "#10b981",
  },
  "mot-lan": {
    gradient: "linear-gradient(135deg, #d1d5db 0%, #9ca3af 45%, #6b7280 100%)",
    glow: "rgba(107, 114, 128, 0.3)",
    dot: "#9ca3af",
  },
  "khong-hoat-dong": {
    gradient: "linear-gradient(135deg, #fbbf24 0%, #f97316 45%, #c2410c 100%)",
    glow: "rgba(249, 115, 22, 0.45)",
    dot: "#f97316",
  },
  "da-mat": {
    gradient: "linear-gradient(135deg, #fca5a5 0%, #ef4444 45%, #b91c1c 100%)",
    glow: "rgba(239, 68, 68, 0.4)",
    dot: "#ef4444",
  },
};

type PhanBoNhomKhachProps = {
  danhSachKhach: KhachHangDuLieu[];
};

const prefersReducedMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function PhanBoNhomKhach({ danhSachKhach }: PhanBoNhomKhachProps) {
  const navigate = useNavigate();
  const [animate, setAnimate] = useState(false);

  // Re-trigger animation khi chuyển nhân viên / chế độ
  useEffect(() => {
    if (prefersReducedMotion) {
      setAnimate(true);
      return;
    }
    setAnimate(false);
    const t = setTimeout(() => setAnimate(true), 60);
    return () => clearTimeout(t);
  }, [danhSachKhach]);

  const thongKe = useMemo(() => {
    const tong = danhSachKhach.length;
    return DS_NHOM.map((nhom) => {
      const soLuong = danhSachKhach.filter((k) => k.nhom === nhom).length;
      const phanTram = tong === 0 ? 0 : Math.round((soLuong / tong) * 100);
      return { nhom, soLuong, phanTram };
    });
  }, [danhSachKhach]);

  return (
    <div className="card p-5">
      <div className="mb-5 text-lg font-semibold text-gray-800">Phân Bổ Nhóm Khách</div>

      <div className="space-y-3">
        {thongKe.map((item, index) => {
          const cfg = BAR_CONFIG[item.nhom];
          const delayMs = prefersReducedMotion ? 0 : index * 75;

          return (
            <button
              key={item.nhom}
              type="button"
              onClick={() => navigate(`/cham-soc-khach-hang?nhom=${item.nhom}`)}
              className="w-full cursor-pointer rounded-xl border border-transparent px-2.5 py-2 text-left transition-all duration-200 hover:border-gray-200 hover:bg-primary-50 hover:shadow-sm"
            >
              {/* Header row */}
              <div className="mb-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {/* Color dot */}
                  <span
                    className="inline-block h-2 w-2 shrink-0 rounded-full"
                    style={{
                      background: cfg.dot,
                      boxShadow: `0 0 4px ${cfg.glow}`,
                    }}
                  />
                  <span className="text-sm font-medium text-gray-700">
                    {NHAN_NHOM[item.nhom]}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-bold text-gray-800">{item.soLuong}</span>
                  <span className="text-xs text-gray-300">·</span>
                  <span className="w-8 text-right text-xs font-semibold text-gray-500">
                    {item.phanTram}%
                  </span>
                </div>
              </div>

              {/* 3D Track */}
              <div
                className="relative h-3.5 w-full overflow-hidden rounded-full"
                style={{
                  background: "linear-gradient(to bottom, #d4d8df 0%, #edf0f3 60%, #e2e5e9 100%)",
                  boxShadow:
                    "inset 0 2px 5px rgba(0,0,0,0.18), inset 0 -1px 2px rgba(255,255,255,0.75)",
                }}
              >
                {/* 3D Fill bar */}
                <div
                  style={{
                    height: "100%",
                    borderRadius: "9999px",
                    width: animate ? `${item.phanTram}%` : "0%",
                    background: cfg.gradient,
                    boxShadow: `0 3px 8px ${cfg.glow}, inset 0 1px 2px rgba(255,255,255,0.4), inset 0 -1px 2px rgba(0,0,0,0.18)`,
                    transition: prefersReducedMotion
                      ? "none"
                      : `width 0.7s cubic-bezier(0.34, 1.08, 0.64, 1) ${delayMs}ms`,
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {/* Shine highlight — top edge gloss */}
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: "9999px",
                      background:
                        "linear-gradient(to bottom, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.1) 45%, transparent 100%)",
                      pointerEvents: "none",
                    }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
