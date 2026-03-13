import type { ReactNode } from "react";

type TheChiSoProps = {
  tieuDe: string;
  giaTri: string | number;
  moTa?: string;
  icon: ReactNode;
  mauSac: string;
  mauNenThe?: string;
  onClick?: () => void;
};

export default function TheChiSo({
  tieuDe,
  giaTri,
  moTa,
  icon,
  mauSac,
  mauNenThe,
  onClick,
}: TheChiSoProps) {
  const coTheClick = typeof onClick === "function";

  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "w-full rounded-xl border p-5 text-left shadow-sm transition",
        mauNenThe ?? "bg-white",
        "hover:shadow-md",
        coTheClick ? "cursor-pointer hover:-translate-y-0.5" : "cursor-default",
      ].join(" ")}
    >
      <div className="mb-3 flex items-center justify-between">
        <div className={[
          "flex h-9 w-9 items-center justify-center rounded-lg text-white",
          mauSac,
        ].join(" ")}>
          {icon}
        </div>
      </div>

      <div className="text-3xl font-bold text-gray-900">{giaTri}</div>
      <div className="mt-2 text-sm font-medium text-gray-700">{tieuDe}</div>
      {moTa ? <div className="mt-1 text-xs text-gray-500">{moTa}</div> : null}
    </button>
  );
}
