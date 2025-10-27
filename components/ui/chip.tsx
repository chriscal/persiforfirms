"use client"
import { cn } from "@/lib/utils"

export interface ChipProps {
  label: string
  onClick?: () => void
  className?: string
}

export function NewChip({ label, onClick, className }: ChipProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center justify-center px-4 py-2 rounded-full",
        "bg-white border border-[#4B585C]",
        "text-sm font-semibold text-neutral-900",
        "hover:bg-[#F1F3F3]",
        "transition-all duration-200",
        "focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:ring-offset-2",
        className,
      )}
    >
      {label}
    </button>
  )
}
