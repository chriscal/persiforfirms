"use client"

import { useCapability } from "@/contexts/capability-context"
import { useRouter, usePathname } from "next/navigation"
import { useEffect, type ReactNode } from "react"
import { Lock, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"

interface RouteGuardProps {
  children: ReactNode
  requiredAccess?: string
}

export function RouteGuard({ children, requiredAccess }: RouteGuardProps) {
  const { isMenuAccessible, isMenuLocked, currentCapability } = useCapability()
  const router = useRouter()
  const pathname = usePathname()

  // Map routes to menu items for access control
  const getMenuItemFromPath = (path: string): string | null => {
    if (path.startsWith("/billing")) return "Billing"
    if (path.startsWith("/sourcing")) return "Sourcing"
    if (path.startsWith("/analytics")) return "Analytics"
    if (path.startsWith("/firms")) return "Firms"
    if (path.startsWith("/benchmarking")) return "Benchmarking"
    if (path.startsWith("/all-matters")) return "Matters"
    if (path.startsWith("/settings")) return "Settings"
    if (path.startsWith("/dashboard")) return "Dashboards"
    if (path === "/") return "Home"
    return null
  }

  const menuItem = requiredAccess || getMenuItemFromPath(pathname)

  useEffect(() => {
    if (menuItem && isMenuLocked(menuItem)) {
      // Redirect to home if trying to access locked feature
      router.push("/")
    }
  }, [menuItem, isMenuLocked, router])

  // Show access denied page for locked features
  if (menuItem && isMenuLocked(menuItem)) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-8 text-center">
        <div className="bg-gray-100 rounded-full p-6 mb-6">
          <Lock className="w-12 h-12 text-gray-500" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Access Restricted</h1>
        <p className="text-gray-600 mb-2 max-w-md">This feature is not available in your current capability mode:</p>
        <p className="text-lg font-medium text-gray-800 mb-6">{currentCapability}</p>
        <div className="flex items-center gap-2 text-amber-600 bg-amber-50 px-4 py-2 rounded-lg mb-6">
          <AlertTriangle className="w-5 h-5" />
          <span className="text-sm">Switch to "Full Capabilities" to access all features</span>
        </div>
        <Button onClick={() => router.push("/")} className="bg-[#1B657D] hover:bg-[#164f61] text-white">
          Return to Dashboard
        </Button>
      </div>
    )
  }

  return <>{children}</>
}
