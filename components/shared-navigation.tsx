"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import {
  Home,
  BarChart3,
  Briefcase,
  Search,
  TrendingUp,
  Building,
  Scale,
  CreditCard,
  Settings,
  X,
  HelpCircle,
  Bell,
  MessageCircle,
  Lock,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCapability, type CapabilityLevel } from "@/contexts/capability-context"
import { RouteGuard } from "@/components/route-guard"

// Navigation taxonomy
const navigationTaxonomy = {
  Home: [],
  Dashboards: [],
  Matters: ["Create Matter", "All Matters"],
  Sourcing: ["Create Request with AI", "Create Rate Review Request", "All Requests", "All Template"],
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
  Persi: [],
}

// HelpDialog component for question mark icon
const HelpDialog: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4 shadow-xl">
        <div className="flex justify-between items-start mb-6">
          <h2 className="text-2xl font-bold text-gray-900">About This Mockup</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-4 text-gray-700">
          <p>
            This is a <strong>lo-fi quick mockup</strong> designed to support discussion around the proposed taxonomy
            and navigation structure.
          </p>

          <p>
            The purpose is to continue discussions around the{" "}
            <strong>unification plan between Persuit & Apperio</strong>, exploring how the combined platform might be
            organized and accessed.
          </p>

          <p>
            Use the "View as:" dropdown in the top navigation to explore different capability levels and see how the
            interface adapts for different user types.
          </p>
        </div>

        <div className="mt-8 flex justify-end">
          <Button onClick={onClose} className="bg-[#1B657D] hover:bg-[#164f61] text-white px-6 py-2">
            Got it
          </Button>
        </div>
      </div>
    </div>
  )
}

// Top Navigation Component
export const TopNavigation: React.FC = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isHelpDialogOpen, setIsHelpDialogOpen] = useState(false)
  const [isPersiHovered, setIsPersiHovered] = useState(false)
  const { currentCapability, setCapability } = useCapability()
  const router = useRouter()
  const pathname = usePathname()

  const isPersiRoute = pathname?.startsWith("/persi")
  const persiViewNumber = pathname?.match(/\/persi\/(\d+)/)?.[1]

  const viewOptions: CapabilityLevel[] = ["Full Capabilities", "Persuit Users Only", "Apperio Users Only"]

  const persiViewOptions = [
    { number: "1", name: "Cards Layout" },
    { number: "business-rules", name: "Business Rules" },
  ]

  const handleViewSelect = (option: CapabilityLevel) => {
    setCapability(option)
    setIsDropdownOpen(false)
  }

  const handlePersiViewSelect = (viewNumber: string) => {
    router.push(`/persi/${viewNumber}`)
    setIsDropdownOpen(false)
  }

  return (
    <>
      <div className="h-12 bg-[#2a2a2a] border-b border-gray-700 flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <img src="/images/persuit-logo.png" alt="PERSUIT" className="h-6 w-auto" />
        </div>

        <div className="flex items-center gap-4">
          {/* Briefcase icon with notification badge */}
          <button className="p-1.5 text-white hover:bg-[#e5c02a] hover:text-black rounded relative transition-colors">
            <MessageCircle className="w-5 h-5" />
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-xs font-medium text-white">8</span>
            </div>
          </button>

          <div className="relative group">
            <button
              className="rounded-full transition-all duration-300 p-1.5 bg-transparent text-white"
              onClick={() => router.push(isPersiRoute ? "/" : "/persi")}
              onMouseEnter={() => setIsPersiHovered(true)}
              onMouseLeave={() => setIsPersiHovered(false)}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 26 26"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={`transition-all duration-300 ${isPersiHovered ? "animate-spin-slow" : ""}`}
              >
                {/* Top right circle - always red for notification */}
                <path
                  d="M19.7244 17.1586C22.0462 17.1586 23.9284 15.2951 23.9284 12.9965C23.9284 10.6979 22.0462 8.8345 19.7244 8.8345C17.4026 8.8345 15.5204 10.6979 15.5204 12.9965C15.5204 15.2951 17.4026 17.1586 19.7244 17.1586Z"
                  fill="#FF5449"
                />
                {/* Bottom left circle - dynamic color */}
                <path
                  d="M6.27553 24.0213C8.59734 24.0213 10.4795 22.1579 10.4795 19.8593C10.4795 17.5607 8.59734 15.6973 6.27553 15.6973C3.95373 15.6973 2.07153 17.5607 2.07153 19.8593C2.07153 22.1579 3.95373 24.0213 6.27553 24.0213Z"
                  fill={isPersiHovered ? "#EDC620" : "#FFFFFF"}
                />
                {/* Top left circle - dynamic color */}
                <path
                  d="M6.27553 10.3029C8.59734 10.3029 10.4795 8.4395 10.4795 6.14087C10.4795 3.84225 8.59734 1.97884 6.27553 1.97884C3.95373 1.97884 2.07153 3.84225 2.07153 6.14087C2.07153 8.4395 3.95373 10.3029 6.27553 10.3029Z"
                  fill={isPersiHovered ? "#EDC620" : "#FFFFFF"}
                />
              </svg>
            </button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-2 bg-white text-black text-sm rounded shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
              You have 2 notifications
            </div>
          </div>

          {/* Help icon */}
          <button
            className="p-1.5 text-white hover:bg-[#e5c02a] hover:text-black rounded transition-colors"
            onClick={() => setIsHelpDialogOpen(true)}
          >
            <HelpCircle className="w-5 h-5" />
          </button>

          {/* Bell notification icon */}
          <button
            className="p-1.5 text-white hover:bg-[#e5c02a] hover:text-black rounded transition-colors relative"
            title="You have 2 notifications"
          >
            <Bell className="w-5 h-5" />
            <div
              className="absolute top-0 right-0 w-2 h-2 rounded-full animate-pulsate"
              style={{ backgroundColor: "#FF5449" }}
            />
          </button>

          {/* User avatar */}
          <button className="p-1.5 text-white hover:bg-[#e5c02a] hover:text-black rounded transition-colors">
            <div className="h-8 w-8 bg-gray-600 rounded-full flex items-center justify-center text-sm font-medium">
              AS
            </div>
          </button>
        </div>
      </div>

      <HelpDialog isOpen={isHelpDialogOpen} onClose={() => setIsHelpDialogOpen(false)} />
    </>
  )
}

// Navigation Item Component
const NavItem: React.FC<{
  icon?: React.ReactNode
  label: string
  active?: boolean
  locked?: boolean
  onClick?: () => void
  condensed?: boolean
}> = ({ icon, label, active, locked, onClick, condensed }) => (
  <button
    onClick={locked ? undefined : onClick}
    disabled={locked}
    className={[
      "w-full flex items-center gap-3 px-3 py-2 text-sm rounded",
      locked
        ? "text-gray-500 cursor-not-allowed opacity-60"
        : active
          ? "bg-[#e5c02a] text-black font-medium"
          : "text-white hover:bg-gray-700 hover:text-white",
      condensed ? "justify-center px-2" : "",
    ].join(" ")}
    title={condensed ? label : undefined}
  >
    <span className="shrink-0">{icon}</span>
    {!condensed && (
      <>
        <span className="truncate text-left flex-1">{label}</span>
        {locked && <Lock className="w-4 h-4" />}
      </>
    )}
    {condensed && locked && <Lock className="w-3 h-3 absolute top-1 right-1" />}
  </button>
)

// Sidebar Component
export const Sidebar: React.FC<{
  activeMenuItem: string
  setActiveMenuItem: (item: string) => void
  isSubMenuOpen: boolean
  setIsSubMenuOpen: (open: boolean) => void
}> = ({ activeMenuItem, setActiveMenuItem, isSubMenuOpen, setIsSubMenuOpen }) => {
  const router = useRouter()
  const pathname = usePathname()
  const { isMenuAccessible, isMenuLocked } = useCapability()

  const isCondensed = pathname === "/all-matters/create-new"

  const menuItems = [
    { icon: <Home />, label: "Home", path: "/" },
    { icon: <BarChart3 />, label: "Dashboards", path: "/dashboard" },
    { icon: <Briefcase />, label: "Matters" },
    { icon: <Search />, label: "Sourcing" },
    { icon: <TrendingUp />, label: "Analytics" },
    { icon: <Building />, label: "Firms" },
    { icon: <Scale />, label: "Benchmarking" },
    { icon: <CreditCard />, label: "Billing" },
    { icon: <Settings />, label: "Settings" },
    { icon: undefined, label: "Persi", path: "/persi" },
  ]

  const handleMenuClick = (item: (typeof menuItems)[0]) => {
    console.log("[v0] Menu item clicked:", item.label, "current path:", window.location.pathname)

    if (isMenuLocked(item.label)) {
      console.log("[v0] Menu item is locked:", item.label)
      return
    }

    if (item.path) {
      setIsSubMenuOpen(false)
      router.push(item.path)
    } else {
      const hasSubMenu = navigationTaxonomy[item.label as keyof typeof navigationTaxonomy]?.length > 0
      if (hasSubMenu) {
        setActiveMenuItem(item.label)
        setIsSubMenuOpen(!isSubMenuOpen || activeMenuItem !== item.label)
      }
    }
  }

  return (
    <aside className={`${isCondensed ? "w-[60px]" : "w-[200px]"} bg-[#2a2a2a] text-white z-50`}>
      {" "}
      {/* Conditional width based on route */}
      <div className={`${isCondensed ? "px-2" : "px-4"} space-y-1 pt-4`}>
        {" "}
        {/* Reduced padding when condensed */}
        {menuItems.map((item) => (
          <NavItem
            key={item.label}
            icon={item.icon}
            label={item.label}
            active={activeMenuItem === item.label}
            locked={isMenuLocked(item.label)}
            onClick={() => handleMenuClick(item)}
            condensed={isCondensed} // Pass condensed state to NavItem
          />
        ))}
      </div>
    </aside>
  )
}

// SubMenu Panel Component
export const SubMenuPanel: React.FC<{
  activeMenuItem: string
  setActiveMenuItem: (item: string) => void
  setIsSubMenuOpen: (open: boolean) => void
}> = ({ activeMenuItem, setActiveMenuItem, setIsSubMenuOpen }) => {
  const subItems = navigationTaxonomy[activeMenuItem as keyof typeof navigationTaxonomy] || []
  const router = useRouter()

  const bgColor = "bg-white"
  const textColor = "text-black"

  const getButtonVariant = (item: string) => {
    const actionItems = ["Create Matter", "Create Request with AI", "Create Rate Review Request"]

    if (actionItems.includes(item)) {
      return "default"
    } else {
      return "ghost"
    }
  }

  const handleButtonClick = (item: string) => {
    console.log("[v0] SubMenu button clicked:", item, "from menu:", activeMenuItem)

    if (activeMenuItem === "Matters") {
      if (item === "All Matters") {
        setIsSubMenuOpen(false)
        router.push("/all-matters")
      } else if (item === "Create Matter") {
        setIsSubMenuOpen(false)
        router.push("/all-matters/create-new")
      }
    } else if (activeMenuItem === "Sourcing") {
      if (item === "All Requests") {
        setIsSubMenuOpen(false)
        router.push("/sourcing")
      } else if (item === "Create Request with AI") {
        setIsSubMenuOpen(false)
        router.push("/sourcing/create-new-request-AI")
      } else if (item === "All Template") {
        setIsSubMenuOpen(false)
        router.push("/sourcing/template")
      } else if (item === "Create Rate Review Request") {
        setIsSubMenuOpen(false)
        router.push("/sourcing/create-rate-review")
      }
    } else if (activeMenuItem === "Analytics") {
      if (item === "Insights") {
        setIsSubMenuOpen(false)
        router.push("/analytics/insights")
      } else if (item === "GC Dashboard") {
        setIsSubMenuOpen(false)
        router.push("/analytics/gc-dashboard")
      }
    } else if (activeMenuItem === "Firms") {
      if (item === "Panel Management") {
        setIsSubMenuOpen(false)
        router.push("/firms/panel-management")
      } else if (item === "Firm & Lawyer Profiles") {
        setIsSubMenuOpen(false)
        router.push("/firms/firm-lawyer-profiles")
      } else if (item === "QBRs") {
        setIsSubMenuOpen(false)
        router.push("/firms/qbrs")
      } else if (item === "Firm Recommender") {
        setIsSubMenuOpen(false)
        router.push("/firms/firm-recommender")
      }
    } else if (activeMenuItem === "Benchmarking") {
      if (item === "Industry Benchmarking") {
        setIsSubMenuOpen(false)
        router.push("/benchmarking/industry")
      } else if (item === "Price Benchmarking") {
        setIsSubMenuOpen(false)
        router.push("/benchmarking/price")
      }
    } else if (activeMenuItem === "Billing") {
      if (item === "Invoices") {
        setIsSubMenuOpen(false)
        router.push("/billing/invoices")
      } else if (item === "Approvals") {
        setIsSubMenuOpen(false)
        router.push("/billing/approvals")
      } else if (item === "Spend Dashboard") {
        setIsSubMenuOpen(false)
        router.push("/billing/spend-dashboard")
      } else if (item === "Reports") {
        setIsSubMenuOpen(false)
        router.push("/billing/reports")
      }
    } else if (activeMenuItem === "Settings") {
      if (item === "Company Settings") {
        setIsSubMenuOpen(false)
        router.push("/settings/company-settings")
      } else if (item === "Rules & Governance") {
        setIsSubMenuOpen(false)
        router.push("/settings/rules-governance")
      } else if (item === "Users and Teams") {
        setIsSubMenuOpen(false)
        router.push("/settings/users-teams")
      } else if (item === "AI Settings") {
        setIsSubMenuOpen(false)
        router.push("/settings/ai-settings")
      } else if (item === "Roadmap") {
        setIsSubMenuOpen(false)
        router.push("/settings/roadmap")
      } else if (item === "Privacy Policy") {
        setIsSubMenuOpen(false)
        router.push("/settings/privacy-policy")
      } else if (item === "Manage Templates") {
        setIsSubMenuOpen(false)
        router.push("/settings/manage-templates")
      }
    } else if (activeMenuItem === "Persi") {
      console.log("[v0] Generic submenu item clicked:", item, "from", activeMenuItem)
      setIsSubMenuOpen(false)
    } else {
      console.log("[v0] Generic submenu item clicked:", item, "from", activeMenuItem)
      setIsSubMenuOpen(false)
    }
  }

  const handleCloseClick = () => {
    console.log("[v0] X icon clicked - closing submenu from:", activeMenuItem)
    setIsSubMenuOpen(false)
  }

  return (
    <div className={`w-[300px] bg-white p-6 border-r border-gray-200 shadow-sm`}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-black">{activeMenuItem}</h2>
        <button
          onClick={handleCloseClick}
          className="p-2 hover:bg-gray-100 rounded-full transition-all duration-200 hover:scale-110"
          aria-label={`Close ${activeMenuItem} submenu`}
          title={`Close ${activeMenuItem} submenu`}
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      <div className="space-y-3">
        {subItems.map((item, index) => (
          <Button
            key={index}
            variant={getButtonVariant(item)}
            className={`w-full font-medium justify-start transition-all duration-200 hover:shadow-sm ${
              getButtonVariant(item) === "default" ? "bg-[#1B657D] hover:bg-[#164f61] text-white" : ""
            }`}
            onClick={() => handleButtonClick(item)}
          >
            {item}
          </Button>
        ))}
      </div>
    </div>
  )
}

// ChatWidget component to be available globally
const ChatWidget: React.FC = () => {
  const [isBubbleVisible, setIsBubbleVisible] = useState(true)

  return (
    <div className="fixed bottom-6 right-4 z-50 flex flex-col items-end">
      {isBubbleVisible && (
        <div className="relative mb-4">
          <div className="bg-yellow-400 text-black px-6 py-4 rounded-2xl shadow-lg max-w-xs relative">
            <div className="font-medium text-lg leading-tight">
              Hi I am Persi
              <br />
              Talk to me!
            </div>
            <div className="absolute bottom-0 right-8 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[12px] border-t-yellow-400 transform translate-y-full"></div>
            <button
              onClick={() => setIsBubbleVisible(false)}
              className="absolute -top-2 -left-2 w-6 h-6 bg-gray-600 text-white rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
            >
              <X />
            </button>
          </div>
        </div>
      )}

      <div className="relative">
        <button className="w-16 h-16 bg-gray-50 border-2 border-yellow-400 rounded-full shadow-lg flex items-center justify-center hover:bg-white transition-colors group">
          <span className="text-2xl">✨</span>
        </button>
      </div>
    </div>
  )
}

// Shared Layout Component for non-home pages
export const SharedLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeMenuItem, setActiveMenuItem] = useState("Home")
  const [isSubMenuOpen, setIsSubMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    console.log("[v0] SharedLayout useEffect - pathname:", pathname)
    if (pathname === "/") {
      setActiveMenuItem("Home")
      setIsSubMenuOpen(false)
    } else if (pathname === "/dashboard") {
      setActiveMenuItem("Dashboards")
      setIsSubMenuOpen(false)
    } else if (pathname.startsWith("/all-matters")) {
      setActiveMenuItem("Matters")
      setIsSubMenuOpen(false)
    } else if (pathname.startsWith("/sourcing")) {
      setActiveMenuItem("Sourcing")
      setIsSubMenuOpen(false)
    } else if (pathname.startsWith("/sourcing/template")) {
      setActiveMenuItem("Sourcing")
      setIsSubMenuOpen(false)
    } else if (pathname.startsWith("/analytics")) {
      setActiveMenuItem("Analytics")
      setIsSubMenuOpen(false)
    } else if (pathname.startsWith("/firms")) {
      setActiveMenuItem("Firms")
      setIsSubMenuOpen(false)
    } else if (pathname.startsWith("/benchmarking")) {
      setActiveMenuItem("Benchmarking")
      setIsSubMenuOpen(false)
    } else if (pathname.startsWith("/billing")) {
      setActiveMenuItem("Billing")
      setIsSubMenuOpen(false)
    } else if (pathname.startsWith("/settings")) {
      setActiveMenuItem("Settings")
      setIsSubMenuOpen(false)
    } else if (pathname === "/persi") {
      setActiveMenuItem("Persi")
      setIsSubMenuOpen(false)
    }
  }, [pathname])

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
          <RouteGuard>{children}</RouteGuard>
        </main>
      </div>
      <ChatWidget />
    </div>
  )
}
