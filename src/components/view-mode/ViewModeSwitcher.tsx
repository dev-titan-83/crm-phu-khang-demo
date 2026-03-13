import { Building2, Check, ChevronDown, User } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useCheDoXemStore } from '@/store/cheDoxemStore'
import { cn } from '@/lib/utils'
import { danhSachNhanVien, soKhachCuaNhanVien } from '@/data/index'

export function ViewModeSwitcher() {
  const { cheDo, nhanVienDuocChon, laQuanLy, chuyenSangQuanLy, chuyenSangNhanVien, tenHienThi } =
    useCheDoXemStore()
  const isQuanLy = laQuanLy()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className={cn(
            'flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-medium',
            'cursor-pointer outline-none transition-colors duration-150',
            'focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-1',
            isQuanLy
              ? 'border-[#1A5C45] bg-[#1A5C45] text-white hover:bg-[#2D8A6B]'
              : 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100',
          )}
        >
          {isQuanLy ? <Building2 className="h-3.5 w-3.5 shrink-0" /> : <User className="h-3.5 w-3.5 shrink-0" />}
          <span className="hidden max-w-30 truncate sm:inline">{tenHienThi()}</span>
          <ChevronDown className="h-3.5 w-3.5 shrink-0 opacity-70" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="center"
        sideOffset={8}
        className="w-64 rounded-xl border border-ivory-300 bg-white p-1.5 shadow-lg"
      >
        <DropdownMenuGroup>
          <DropdownMenuItem
            onClick={chuyenSangQuanLy}
            className={cn(
              'flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 transition-colors duration-150',
              cheDo === 'quan-ly'
                ? 'bg-[#1A5C45] text-white focus:bg-[#2D8A6B] focus:text-white'
                : 'text-gray-700 focus:bg-emerald-50 focus:text-emerald-700',
            )}
          >
            <div className={cn('flex h-7 w-7 shrink-0 items-center justify-center rounded-md', cheDo === 'quan-ly' ? 'bg-white/20' : 'bg-emerald-50')}>
              <Building2 className={cn('h-4 w-4', cheDo === 'quan-ly' ? 'text-white' : 'text-emerald-700')} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">Quản Lý</p>
              <p className={cn('truncate text-xs', cheDo === 'quan-ly' ? 'text-white/70' : 'text-gray-400')}>
                Xem toàn bộ công ty
              </p>
            </div>
            {cheDo === 'quan-ly' && <Check className="h-4 w-4 shrink-0 text-white" />}
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator className="my-1.5 bg-ivory-300" />

        <DropdownMenuLabel className="px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
          Nhân Viên
        </DropdownMenuLabel>

        <DropdownMenuGroup className="max-h-56 space-y-0.5 overflow-y-auto">
          {danhSachNhanVien.map((nv) => {
            const isActive = cheDo === 'nhan-vien' && nhanVienDuocChon?.id === nv.id
            const soKhach = soKhachCuaNhanVien(nv.maNhanVien)
            const initial = nv.hoTen.split(' ').pop()?.charAt(0) ?? 'N'

            return (
              <DropdownMenuItem
                key={nv.id}
                onClick={() => chuyenSangNhanVien({ id: nv.id, maNhanVien: nv.maNhanVien, hoTen: nv.hoTen })}
                className={cn(
                  'flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 transition-colors duration-150',
                  isActive
                    ? 'bg-[#1A5C45] text-white focus:bg-[#2D8A6B] focus:text-white'
                    : 'text-gray-700 focus:bg-emerald-50 focus:text-emerald-700',
                )}
              >
                <div className={cn('flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold', isActive ? 'bg-white/20 text-white' : 'bg-emerald-50 text-emerald-700')}>
                  {initial}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-medium">{nv.hoTen}</p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <span className={cn('rounded-full px-1.5 py-0.5 text-[10px] font-medium', isActive ? 'bg-white/20 text-white' : 'bg-emerald-50 text-emerald-700')}>
                    {soKhach} KH
                  </span>
                  {isActive && <Check className="h-3.5 w-3.5 text-white" />}
                </div>
              </DropdownMenuItem>
            )
          })}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
