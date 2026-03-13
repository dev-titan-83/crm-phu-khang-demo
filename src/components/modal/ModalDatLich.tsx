import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog'
import { useGhiChuStore } from '@/store/ghiChuStore'
import { useCheDoXemStore } from '@/store/cheDoxemStore'
import type { GhiChuChamSoc } from '@/types'
import { cn } from '@/lib/utils'

interface ModalDatLichProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  khachHangId: string
  tenKhachHang: string
}

const TODAY = new Date().toISOString().split('T')[0]

export function ModalDatLich({
  open,
  onOpenChange,
  khachHangId,
  tenKhachHang,
}: ModalDatLichProps) {
  const { themGhiChu } = useGhiChuStore()
  const { nhanVienDuocChon } = useCheDoXemStore()

  const [ngayHen, setNgayHen]   = useState('')
  const [ghiChu, setGhiChu]     = useState('')

  const handleXacNhan = () => {
    if (!ngayHen) return

    const ghiChuMoi: GhiChuChamSoc = {
      id: `GC-${Date.now()}`,
      khachHangId,
      nhanVienId: nhanVienDuocChon?.id ?? 'NV001',
      noiDung: ghiChu.trim() || `Đã đặt lịch theo dõi ngày ${ngayHen}`,
      trangThai: 'DA_HEN',
      thoiDiemLienHe: new Date().toISOString(),
      lichHenTiepTheo: ngayHen,
      ngayTao: new Date().toISOString(),
    }

    themGhiChu(ghiChuMoi)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm gap-0 p-0 overflow-hidden rounded-xl">
        {/* Header */}
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-ivory-300">
          <DialogTitle className="text-base font-semibold text-gray-900 leading-snug">
            Đặt Lịch Theo Dõi
            <span className="block text-sm font-normal text-primary mt-0.5 truncate">
              {tenKhachHang}
            </span>
          </DialogTitle>
        </DialogHeader>

        {/* Body */}
        <div className="px-6 py-5 space-y-4">
          {/* Ngày hẹn */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-gray-700">
              Ngày hẹn <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              value={ngayHen}
              onChange={(e) => setNgayHen(e.target.value)}
              min={TODAY}
              className={cn(
                'w-full rounded-lg border px-3 py-2 text-sm outline-none',
                'transition-colors duration-150 border-ivory-300 bg-white',
                'focus:border-primary focus:ring-2 focus:ring-primary/20',
                !ngayHen && 'text-gray-400',
              )}
            />
            {ngayHen && ngayHen < TODAY && (
              <p className="text-xs text-red-500">Ngày hẹn không thể trong quá khứ</p>
            )}
          </div>

          {/* Ghi chú nhanh */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-gray-700">
              Ghi chú nhanh
              <span className="text-gray-400 font-normal ml-1">(tuỳ chọn)</span>
            </label>
            <textarea
              value={ghiChu}
              onChange={(e) => setGhiChu(e.target.value)}
              placeholder="Mục đích cuộc gặp, lưu ý chuẩn bị..."
              rows={3}
              className={cn(
                'w-full rounded-lg border px-3 py-2 text-sm resize-none outline-none',
                'placeholder:text-gray-400 transition-colors duration-150',
                'border-ivory-300 bg-white',
                'focus:border-primary focus:ring-2 focus:ring-primary/20',
              )}
            />
          </div>

          {/* Preview lịch hẹn */}
          {ngayHen && ngayHen >= TODAY && (
            <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-secondary border border-primary/20">
              <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
              <p className="text-xs text-primary">
                Lịch hẹn:{' '}
                <span className="font-semibold">
                  {new Date(ngayHen).toLocaleDateString('vi-VN', {
                    weekday: 'long',
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                  })}
                </span>
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <DialogFooter className="px-6 py-4 border-t border-ivory-300 bg-ivory-100 gap-2">
          <DialogClose asChild>
            <button
              type="button"
              className="px-4 py-2 rounded-lg text-sm font-medium border border-ivory-300 bg-white text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              Huỷ
            </button>
          </DialogClose>
          <button
            type="button"
            onClick={handleXacNhan}
            disabled={!ngayHen || ngayHen < TODAY}
            className={cn(
              'px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150',
              ngayHen && ngayHen >= TODAY
                ? 'bg-primary text-white hover:bg-[#2D8A6B] cursor-pointer'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed',
            )}
          >
            Xác Nhận
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
