"use client"

import type React from "react"
import { useState } from "react"
import { TopNavigation, Sidebar, SubMenuPanel } from "@/components/shared-navigation"
import Image from "next/image"
import { useCapability } from "@/contexts/capability-context"

// Navigation taxonomy for the shared navigation
const navigationTaxonomy = {
  Home: [],
  Dashboards: [],
  Matters: ["Create Matter", "All Matters"],
  Sourcing: ["Create Request with AI", "View Requests", "All Template", "Create Rate Review Request"],
  Analytics: ["Insights", "GC Dashboard"],
  Firms: ["Panel Management", "Firm & Lawyer Profiles", "QBRs", "Firm Recommender"],
  Benchmarking: ["Price Benchmarking", "Industry Benchmarking"],
  Billing: ["Invoices", "Approvals", "Spend Dashboard", "Reports"],
  Settings: [
    "Company Settings",
    "Rules & Governance",
    "Users and Teams",
    "AI Settings",
    "Roadmap",
    "Privacy Policy",
    "Manage Templates",
  ],
}

const HomeShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeMenuItem, setActiveMenuItem] = useState("Home")
  const [isSubMenuOpen, setIsSubMenuOpen] = useState(false)

  return (
    <div className="h-screen bg-white text-neutral-900 flex flex-col">
      <TopNavigation />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          activeMenuItem={activeMenuItem}
          setActiveMenuItem={setActiveMenuItem}
          isSubMenuOpen={isSubMenuOpen}
          setIsSubMenuOpen={setIsSubMenuOpen}
        />
        {isSubMenuOpen && navigationTaxonomy[activeMenuItem as keyof typeof navigationTaxonomy]?.length > 0 && (
          <SubMenuPanel
            activeMenuItem={activeMenuItem}
            setActiveMenuItem={setActiveMenuItem}
            setIsSubMenuOpen={setIsSubMenuOpen}
          />
        )}
        <main
          className={`flex-1 min-w-0 bg-white overflow-y-auto ${
            isSubMenuOpen && navigationTaxonomy[activeMenuItem as keyof typeof navigationTaxonomy]?.length > 0
              ? "blur-sm"
              : ""
          }`}
        >
          {children}
        </main>
      </div>
    </div>
  )
}

const HomeScenario1: React.FC = () => {
  const { currentCapability } = useCapability()

  const getImageSrc = () => {
    switch (currentCapability) {
      case "Persuit Users Only":
        return "/images/persuit-dashboard.png"
      case "Apperio Users Only":
        return "/images/apperio-dashboard.png"
      default:
        return "/images/homepage.png" // Default for Full Capabilities
    }
  }

  const getImageAlt = () => {
    switch (currentCapability) {
      case "Persuit Users Only":
        return "Persuit Dashboard"
      case "Apperio Users Only":
        return "Apperio Dashboard"
      default:
        return "Homepage Dashboard"
    }
  }

  return (
    <HomeShell>
      <div className="w-full overflow-y-auto bg-white">
        <div className="w-full">
          <Image
            src={getImageSrc() || "/placeholder.svg"}
            alt={getImageAlt()}
            width={1200}
            height={1600}
            className="w-full h-auto object-contain"
            priority
          />
        </div>
      </div>
    </HomeShell>
  )
}

export default HomeScenario1
