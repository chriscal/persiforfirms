"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

export type CapabilityLevel = "Full Capabilities" | "Persuit Users Only" | "Apperio Users Only"

interface CapabilityContextType {
  currentCapability: CapabilityLevel
  setCapability: (capability: CapabilityLevel) => void
  isMenuAccessible: (menuItem: string) => boolean
  isMenuLocked: (menuItem: string) => boolean
}

const CapabilityContext = createContext<CapabilityContextType | undefined>(undefined)

const ACCESS_RULES: Record<
  CapabilityLevel,
  {
    accessible: string[]
    locked: string[]
  }
> = {
  "Full Capabilities": {
    accessible: [
      "Home",
      "Dashboards",
      "Matters",
      "Sourcing",
      "Analytics",
      "Firms",
      "Benchmarking",
      "Billing",
      "Settings",
    ],
    locked: [],
  },
  "Persuit Users Only": {
    accessible: ["Home", "Dashboards", "Matters", "Sourcing", "Analytics", "Firms", "Benchmarking", "Settings"],
    locked: ["Billing"],
  },
  "Apperio Users Only": {
    accessible: ["Home", "Dashboards", "Matters", "Settings"],
    locked: ["Sourcing", "Analytics", "Firms", "Benchmarking", "Billing"],
  },
}

export function CapabilityProvider({ children }: { children: ReactNode }) {
  const [currentCapability, setCurrentCapability] = useState<CapabilityLevel>("Full Capabilities")

  const setCapability = (capability: CapabilityLevel) => {
    setCurrentCapability(capability)
  }

  const isMenuAccessible = (menuItem: string): boolean => {
    return ACCESS_RULES[currentCapability].accessible.includes(menuItem)
  }

  const isMenuLocked = (menuItem: string): boolean => {
    return ACCESS_RULES[currentCapability].locked.includes(menuItem)
  }

  return (
    <CapabilityContext.Provider
      value={{
        currentCapability,
        setCapability,
        isMenuAccessible,
        isMenuLocked,
      }}
    >
      {children}
    </CapabilityContext.Provider>
  )
}

export function useCapability() {
  const context = useContext(CapabilityContext)
  if (context === undefined) {
    throw new Error("useCapability must be used within a CapabilityProvider")
  }
  return context
}
