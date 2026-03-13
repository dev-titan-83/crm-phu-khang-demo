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
import type { GhiChuChamSoc, TrangThaiGhiChu } from '@/types'
import { cn } from '@/lib/utils'

interface ModalThemGhiChuProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  khachHangId: string
  tenKhachHang: string
}

const TRANG_THAI_OPTIONS: { value: TrangThaiGhiChu; label: string }[] = [
  { value: 'DA_LIEN_HE', label: 'Đã Liên Hệ' },
  { value: 'DA_HEN',     label: 'Đã Hẹn' },
  { value: 'CHO_XU_LY',  label: 'Chờ Xử Lý' },
]

export function ModalThemGhiChu({
  open,
  onOpenChange,
  khachHangId,
  tenKhachHang,
}: ModalThemGhiChuProps) {
  const { themGhiChu } = useGhiChuStore()
  const { nhanVienDuocChon } = useCheDoXemStore()

  const [noiDung, setNoiDung]       = useState('')
  const [trangThai, setTrangThai]   = useState<TrangThaiGhiChu>('DA_LIEN_HE')
  const [ngayHen, setNgayHen]       = useState('')

  const handleLuu = () => {
    if (!noiDung.trim()) return

    const ghiChu: GhiChuChamSoc = {
      id: `GC-${Date.now()}`,
      khachHangId,
      nhanVienId: nhanVienDuocChon?.id ?? 'NV001',
      noiDung: noiDung.trim(),
      trangThai,
      thoiDiemLienHe: new Date().toISOString(),
      lichHenTiepTheo: trangThai === 'DA_HEN' && ngayHen ? ngayHen : undefined,
      ngayTao: new Date().toISOString(),
    }

    themGhiChu(ghiChu)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md gap-0 p-0 overflow-hidden rounded-xl">
        {/* Header */}
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-ivory-300">
          <DialogTitle className="text-base font-semibold text-gray-900 leading-snug">
            Thêm Ghi Chú
            <span className="block text-sm font-normal text-primary mt-0.5 truncate">
              {tenKhachHang}
            </span>
          </DialogTitle>
        </DialogHeader>

        {/* Body */}
        <div className="px-6 py-5 space-y-4">
          {/* Nội dung */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-gray-700">
              Nội dung ghi chú <span className="text-red-500">*</span>
            </label>
            <textarea
              value={noiDung}
              onChange={(e) => setNoiDung(e.target.value)}
              placeholder="Nhập nội dung chăm sóc..."
              rows={4}
              className={cn(
                'w-full rounded-lg border px-3 py-2 text-sm resize-none outline-none',
                'placeholder:text-gray-400 transition-colors duration-150',
                'border-ivory-300 bg-white',
                'focus:border-primary focus:ring-2 focus:ring-primary/20',
              )}
            />
          </div>

          {/* Trạng thái */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-gray-700">Trạng thái</label>
            <div className="flex gap-2 flex-wrap">
              {TRANG_THAI_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setTrangThai(opt.value)}
                  className={cn(
                    'px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors duration-150 cursor-pointer',
                    trangThai === opt.value
                      ? 'bg-primary text-white border-primary'
                      : 'bg-white text-gray-600 border-gray-200 hover:border-primary hover:text-primary',
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Ngày hẹn — chỉ hiện khi DA_HEN */}
          {trangThai === 'DA_HEN' && (
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-700">
                Ngày hẹn tiếp theo
              </label>
              <input
                type="date"
                value={ngayHen}
                onChange={(e) => setNgayHen(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className={cn(
                  'w-full rounded-lg border px-3 py-2 text-sm outline-none',
                  'transition-colors duration-150 border-ivory-300 bg-white',
                  'focus:border-primary focus:ring-2 focus:ring-primary/20',
                )}
              />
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
            onClick={handleLuu}
            disabled={!noiDung.trim()}
            className={cn(
              'px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150',
              noiDung.trim()
                ? 'bg-primary text-white hover:bg-[#2D8A6B] cursor-pointer'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed',
            )}
          >
            Lưu Ghi Chú
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
