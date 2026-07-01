import type { ReactNode } from "react";

export function SectionBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.1] text-xs font-semibold text-amber-400/90 uppercase tracking-widest">
      <span className="w-1.5 h-1.5 rounded-full bg-amber-400/70" />
      {children}
    </span>
  );
}
