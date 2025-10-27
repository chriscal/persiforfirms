import type * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cn } from "@/lib/utils"

const buttonVariants = {
  variant: {
    default: "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90",
    destructive: "bg-destructive text-white shadow-sm hover:bg-destructive/90",
    outline: "border bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
    secondary: "border border-[#1B657D] bg-white text-[#1B657D] shadow-sm hover:bg-[#1B657D]/5 font-medium",
    ghost: "hover:bg-accent hover:text-accent-foreground",
    link: "text-primary underline-offset-4 hover:underline",
    primary: "bg-[#1B657D] text-white shadow-sm hover:bg-[#1B657D]/90 font-medium",
    "priority-high": "bg-[#1B657D] text-white shadow-sm hover:bg-[#1B657D]/90 font-medium",
    "priority-medium": "border-2 border-[#1B657D] bg-white text-[#1B657D] shadow-sm hover:bg-[#1B657D]/5 font-medium",
    "priority-low": "border border-gray-300 bg-white text-gray-700 shadow-sm hover:bg-gray-50 font-medium",
    quiet: "text-[#1B657D] hover:text-[#1B657D]/80 font-medium",
  },
  size: {
    default: "h-9 px-4 py-2",
    sm: "h-8 px-3 text-sm",
    lg: "h-10 px-6",
    icon: "h-9 w-9",
  },
}

type ButtonVariant = keyof typeof buttonVariants.variant
type ButtonSize = keyof typeof buttonVariants.size

interface ButtonProps extends React.ComponentProps<"button"> {
  variant?: ButtonVariant
  size?: ButtonSize
  asChild?: boolean
}

function Button({ className, variant = "default", size = "default", asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button"

  const baseClasses =
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
  const variantClasses = buttonVariants.variant[variant]
  const sizeClasses = buttonVariants.size[size]

  return <Comp className={cn(baseClasses, variantClasses, sizeClasses, className)} {...props} />
}

export { Button, buttonVariants }
