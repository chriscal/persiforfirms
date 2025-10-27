import type React from "react"
import { cn } from "@/lib/utils"
import Image from "next/image"

interface MessageProps {
  from: "user" | "assistant"
  children: React.ReactNode
  className?: string
  isLoading?: boolean
}

export function Message({ from, children, className, isLoading = false }: MessageProps) {
  return (
    <div className={cn("flex gap-4", from === "user" ? "justify-end" : "justify-start", className)}>
      {from === "assistant" && (
        <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 relative">
          <Image
            src="/images/persi-yellow.svg"
            alt="Persi"
            width={20}
            height={20}
            className={cn("w-5 h-5", isLoading && "animate-spin")}
          />
        </div>
      )}
      {children}
    </div>
  )
}

interface MessageContentProps {
  children: React.ReactNode
  from?: "user" | "assistant"
  className?: string
}

export function MessageContent({ children, from, className }: MessageContentProps) {
  return (
    <div
      className={cn(
        "px-4 py-3 max-w-[80%] rounded-lg",
        from === "user" ? "bg-[#1B657D] text-white" : "bg-secondary text-neutral-900",
        className,
      )}
    >
      {children}
    </div>
  )
}
