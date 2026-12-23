
import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  className?: string;
}

export default function Badge({
  children,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-[#F2F2F2] px-3 py-1 text-[10px] font-medium text-[#333333] ${className}`}
    >
      {children}
    </span>
  );
}
