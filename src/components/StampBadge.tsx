interface StampBadgeProps {
  top: string;
  bottom: string;
  className?: string;
}

export function StampBadge({ top, bottom, className = '' }: StampBadgeProps) {
  return (
    <div
      className={`flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white p-2 shadow-[0_18px_45px_rgba(12,41,37,0.22)] ring-1 ring-[#D49A3A]/30 ${className}`}
    >
      <div className="flex h-full w-full flex-col items-center justify-center rounded-full border-2 border-dashed border-[#D49A3A]/80 text-center">
        <span className="font-serif text-3xl leading-none text-[#0C2925]">
          {top}
        </span>
        <span className="mt-1 text-[9px] font-semibold tracking-[0.18em] text-[#A8721E] uppercase">
          {bottom}
        </span>
      </div>
    </div>
  );
}
