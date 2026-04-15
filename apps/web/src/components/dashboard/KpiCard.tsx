type KpiCardProps = {
  title: string;
  value: string;
  change: string;
  type: "blue" | "orange" | "green" | "red";
};

const typeStyles = {
  blue: {
    badge: "bg-[#e8f0ff] text-[#5b7cff]",
    dot: "bg-[#5b7cff]",
  },
  orange: {
    badge: "bg-[#fff2df] text-[#f59e0b]",
    dot: "bg-[#f59e0b]",
  },
  green: {
    badge: "bg-[#e7f8f1] text-[#38c793]",
    dot: "bg-[#38c793]",
  },
  red: {
    badge: "bg-[#ffe8e8] text-[#ff6b6b]",
    dot: "bg-[#ff6b6b]",
  },
};

export default function KpiCard({ title, value, change, type }: KpiCardProps) {
  const style = typeStyles[type];

  return (
    <div className="soft-card p-5">
      <div className="flex items-start justify-between gap-4">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl text-lg font-bold ${style.badge}`}
        >
          <span>■</span>
        </div>

        <div className="flex-1">
          <div className="text-[15px] font-medium text-[#6b7a99]">{title}</div>
          <div className="mt-2 flex items-end gap-3">
            <div className="text-[40px] font-bold leading-none text-[#24314f]">
              {value}
            </div>
            <div className="mb-1 flex items-center gap-2 text-sm font-semibold text-[#7c89a8]">
              <span className={`h-2.5 w-2.5 rounded-full ${style.dot}`} />
              <span className="text-[#38c793]">{change}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
