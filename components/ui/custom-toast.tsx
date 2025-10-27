"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"
import { X } from "lucide-react"
import Image from "next/image"

interface Toast {
  id: string
  title: string
  description?: string
  variant?: "default" | "success" | "error"
  duration?: number
}

interface ToastContextType {
  showToast: (toast: Omit<Toast, "id">) => void
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const showToast = useCallback((toast: Omit<Toast, "id">) => {
    const id = Math.random().toString(36).substring(7)
    const newToast = { ...toast, id }

    setToasts((prev) => [...prev, newToast])

    // Auto remove after duration
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, toast.duration || 3000)
  }, [])

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[9999] flex flex-col gap-2 pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`
              flex flex-col items-start gap-2.5 flex-1 pointer-events-auto
              transition-all duration-300 rounded
              ${toast.variant === "success" ? "bg-[#306439] text-white" : "bg-white text-neutral-900 border border-neutral-200"}
              min-w-[680px] max-w-[1020px]
            `}
            style={{ padding: "6px 16px" }}
          >
            <div className="flex items-center gap-3 w-full">
              {toast.variant === "success" && (
                <Image
                  src="/icons/checkmark-success.jpg"
                  alt="Success"
                  width={20}
                  height={20}
                  className="flex-shrink-0"
                />
              )}
              <div className="flex-1">
                <div className="font-medium">{toast.title}</div>
                {toast.description && <div className="text-sm opacity-90">{toast.description}</div>}
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="flex-shrink-0 hover:opacity-70 transition-opacity"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useCustomToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error("useCustomToast must be used within ToastProvider")
  }
  return context
}
