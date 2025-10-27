"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import {
  Plus,
  Send,
  Paperclip,
  X,
  ChevronDown,
  ChevronRight,
  HelpCircle,
  Eye,
  ThumbsUp,
  ArrowLeftRight,
  ChevronLeft,
  Filter,
} from "lucide-react"
import { TopNavigation } from "@/components/shared-navigation"
import { cn } from "@/lib/utils"
import { Message, MessageContent } from "@/components/ai/message"
import { Response } from "@/components/ai/response"
import { BackgroundGradient } from "@/components/ui/background-gradient"
import { Toaster } from "@/components/ui/toaster"
import { TypingAnimation } from "@/components/ai/typing-animation"
import { OnboardingDialog, usePersiOnboarding } from "@/components/persi/onboarding-dialog"

const ExecutiveDashboard = () => {
  return (
    <div className="bg-white rounded-lg p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
        <h1 className="text-2xl font-bold text-neutral-900">Executive Dashboard - All Time</h1>
        <span className="text-sm text-neutral-500">Generated on Tuesday 7:21 PM</span>
      </div>

      {/* Financial Overview Section */}
      <div>
        <h2 className="text-xl font-bold text-neutral-900 mb-4">Financial Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Total Spend Card */}
          <div className="border border-neutral-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-semibold text-neutral-900">Total Spend</h3>
              <HelpCircle className="w-4 h-4 text-neutral-400" />
            </div>
            <div className="text-3xl font-bold text-neutral-900 mb-4">67.2M$</div>
            <div className="h-32 flex items-end justify-between gap-1">
              {[
                { height: "20%", value: "0" },
                { height: "85%", value: "10M" },
                { height: "60%", value: "7M" },
                { height: "45%", value: "5M" },
                { height: "40%", value: "4M" },
                { height: "70%", value: "6M" },
                { height: "50%", value: "4M" },
              ].map((bar, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full bg-[#1B657D] rounded-t" style={{ height: bar.height }} />
                  <span className="text-[10px] text-neutral-500">
                    {["2022-Q1", "2023-Q3", "2024-Q3", "2025-Q3"][Math.floor(i / 2)] || ""}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Savings Card */}
          <div className="border border-neutral-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-semibold text-neutral-900">Savings</h3>
              <HelpCircle className="w-4 h-4 text-neutral-400" />
            </div>
            <div className="text-3xl font-bold text-neutral-900 mb-4">21.9M$</div>
            <div className="h-32 flex items-end justify-between gap-1">
              {[
                { height: "50%", value: "4M" },
                { height: "20%", value: "1M" },
                { height: "90%", value: "8M" },
                { height: "30%", value: "2M" },
                { height: "25%", value: "1M" },
                { height: "35%", value: "2M" },
                { height: "20%", value: "1M" },
              ].map((bar, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full bg-[#1B657D] rounded-t" style={{ height: bar.height }} />
                  <span className="text-[10px] text-neutral-500">
                    {["2021-Q3", "2023-Q2", "2024-Q3", "2025-Q4"][Math.floor(i / 2)] || ""}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* PERSUIT ROI Card */}
          <div className="border border-neutral-200 rounded-lg p-4 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-4">
              <h3 className="font-semibold text-neutral-900">PERSUIT ROI</h3>
              <HelpCircle className="w-4 h-4 text-neutral-400" />
            </div>
            <div className="space-y-4">
              <div>
                <div className="text-sm text-neutral-600 mb-1">ROI</div>
                <div className="text-4xl font-bold text-neutral-900">10.41x</div>
              </div>
              <div>
                <div className="text-sm text-neutral-600 mb-1">Total Savings</div>
                <div className="text-2xl font-bold text-neutral-900">$21.9M</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Second Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Apperio Accruals Card */}
        <div className="border border-neutral-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="font-semibold text-neutral-900">Apperio Accruals</h3>
            <HelpCircle className="w-4 h-4 text-neutral-400" />
          </div>
          <div className="text-3xl font-bold text-neutral-900 mb-4">$9.3M billed</div>
          <div className="space-y-2">
            <div className="text-sm text-neutral-600 text-right">Total: $14.2M</div>
            <div className="w-full bg-neutral-200 rounded-full h-8 overflow-hidden">
              <div className="bg-[#1B657D] h-full rounded-full" style={{ width: "65%" }} />
            </div>
          </div>
        </div>

        {/* Spend by Practice Area Card */}
        <div className="border border-neutral-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="font-semibold text-neutral-900">Spend by Practice Area</h3>
            <HelpCircle className="w-4 h-4 text-neutral-400" />
          </div>
          <div className="space-y-3">
            <div className="flex items-start gap-2">
              <span className="text-[#1B657D] mt-1">●</span>
              <div className="flex-1">
                <div className="font-medium text-neutral-900 text-sm">Personal and Family Law</div>
                <div className="text-sm text-neutral-600">$3.9M spend</div>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-[#1B657D] mt-1">●</span>
              <div className="flex-1">
                <div className="font-medium text-neutral-900 text-sm">Public and Administrative Law</div>
                <div className="text-sm text-neutral-600">$3.7M spend</div>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-[#1B657D] mt-1">●</span>
              <div className="flex-1">
                <div className="font-medium text-neutral-900 text-sm">Bankruptcy and Financial Restructuring</div>
                <div className="text-sm text-neutral-600">$3.5M spend</div>
              </div>
            </div>
          </div>
        </div>

        {/* Spend by Region Card */}
        <div className="border border-neutral-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="font-semibold text-neutral-900">Spend by Region</h3>
            <HelpCircle className="w-4 h-4 text-neutral-400" />
          </div>
          <div className="space-y-3">
            <div className="flex items-start gap-2">
              <span className="text-[#1B657D] mt-1">●</span>
              <div className="flex-1">
                <div className="font-medium text-neutral-900 text-sm">Europe</div>
                <div className="text-sm text-neutral-600">$11.0M spend</div>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-[#1B657D] mt-1">●</span>
              <div className="flex-1">
                <div className="font-medium text-neutral-900 text-sm">Africa</div>
                <div className="text-sm text-neutral-600">$10.1M spend</div>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-[#1B657D] mt-1">●</span>
              <div className="flex-1">
                <div className="font-medium text-neutral-900 text-sm">Asia</div>
                <div className="text-sm text-neutral-600">$10.1M spend</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Firm and Panel Management Section */}
      <div>
        <h2 className="text-xl font-bold text-neutral-900 mb-4">Firm and Panel Management</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="border border-neutral-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-semibold text-neutral-900">Spend Allocated to Panel Firms</h3>
              <HelpCircle className="w-4 h-4 text-neutral-400" />
            </div>
            <div className="text-3xl font-bold text-neutral-900 mt-4">54%</div>
          </div>
          <div className="border border-neutral-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-semibold text-neutral-900">Savings Generated by Panel Firms</h3>
              <HelpCircle className="w-4 h-4 text-neutral-400" />
            </div>
            <div className="text-3xl font-bold text-neutral-900 mt-4">$8.9M</div>
          </div>
          <div className="border border-neutral-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-semibold text-neutral-900">Top Firm Spenders</h3>
              <HelpCircle className="w-4 h-4 text-neutral-400" />
            </div>
            <div className="text-sm text-neutral-600 mt-4">View details →</div>
          </div>
        </div>
      </div>
    </div>
  )
}

const FirmsRecommendations = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [scorecardExpanded, setScorecardExpanded] = useState(true)

  const firms = [
    {
      id: 1,
      name: "Firm 101, Daley, Gaffney, McIver, McMillian & Saaed",
      badge: "N",
      timestamp: "29 September 2025, 2:11PM",
      price: "$450,000 AUD",
      feeType: "Fixed Fee | AUD",
      summary:
        "Giant Panda Company Giant Panda Company started 50 years ago in a garage with a mop bucket. Today, o...",
      overallScore: 74,
      scores: [
        { name: "Legal Precedent Strength", weight: 70, score: 76 },
        { name: "Jurisdictional Considerati...", weight: 30, score: 69 },
      ],
    },
    {
      id: 2,
      name: "Firm 102, Delkoussis & Volkhardt",
      badge: null,
      timestamp: "29 September 2025, 2:13PM",
      price: "$585,000 AUD",
      feeType: "Fixed Fee | AUD",
      summary: "Sea Otter CompanySatisfaction Guarantee. We stand by our quality, and we guarantee your satisfacti...",
      overallScore: 48,
      scores: [
        { name: "Legal Precedent Strength", weight: 70, score: 38 },
        { name: "Jurisdictional Considerati...", weight: 30, score: 45 },
      ],
    },
  ]

  const getStarColor = (score: number) => {
    if (score >= 70) return "text-green-600"
    if (score >= 40) return "text-yellow-500"
    return "text-red-600"
  }

  const renderStars = (score: number) => {
    const filledStars = (score / 100) * 10
    const fullStars = Math.floor(filledStars)
    const hasHalfStar = filledStars % 1 >= 0.5
    const emptyStars = 10 - fullStars - (hasHalfStar ? 1 : 0)
    const color = getStarColor(score)

    return (
      <div className="flex items-center gap-0.5">
        {[...Array(fullStars)].map((_, i) => (
          <span key={`full-${i}`} className={`${color} text-lg leading-none`}>
            ★
          </span>
        ))}
        {hasHalfStar && <span className={`${color} text-lg leading-none`}>★</span>}
        {[...Array(emptyStars)].map((_, i) => (
          <span key={`empty-${i}`} className="text-neutral-300 text-lg leading-none">
            ★
          </span>
        ))}
      </div>
    )
  }

  return (
    <div className="bg-white h-full flex">
      {/* Left Sidebar */}
      {!sidebarCollapsed && (
        <div className="w-[350px] bg-white border-r border-neutral-200 flex flex-col flex-shrink-0">
          <div className="p-4 border-b border-neutral-200">
            <button
              onClick={() => setSidebarCollapsed(true)}
              className="flex items-center gap-2 text-xs font-bold text-[#1B657D] hover:text-[#164d5f] uppercase tracking-wide"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#1B657D]">
                <rect x="2" y="2" width="12" height="12" stroke="currentColor" strokeWidth="1.5" fill="none" />
                <line x1="6" y1="2" x2="6" y2="14" stroke="currentColor" strokeWidth="1.5" />
                <line x1="2" y1="6" x2="6" y2="6" stroke="currentColor" strokeWidth="1.5" />
                <line x1="2" y1="10" x2="6" y2="10" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              COLLAPSE AND LOCK
            </button>
          </div>

          <div className="flex-1 overflow-y-auto">
            <div className="p-4 border-b border-neutral-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-neutral-900">Firm name</span>
                <button className="px-3 py-1.5 border border-neutral-300 rounded text-xs font-bold hover:bg-neutral-50 uppercase">
                  SORT
                </button>
              </div>
            </div>

            <div className="p-4 border-b border-neutral-200">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-bold text-neutral-900">Total price</span>
                <button className="px-3 py-1.5 border border-neutral-300 rounded text-xs font-bold hover:bg-neutral-50 flex items-center gap-1 uppercase">
                  ASC <span className="text-xs">↑</span>
                </button>
              </div>
              <p className="text-xs text-neutral-600 leading-relaxed">
                You can ask your firms to submit a revised price on their proposal(s).
              </p>
            </div>

            <div className="p-4 border-b border-neutral-200">
              <span className="text-sm font-bold text-neutral-900">Proposal Summary</span>
            </div>

            <div className="p-4 bg-neutral-50">
              <button
                onClick={() => setScorecardExpanded(!scorecardExpanded)}
                className="flex items-center gap-2 text-sm font-bold text-neutral-900 mb-4 w-full"
              >
                {scorecardExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                Scorecard
              </button>

              {scorecardExpanded && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-bold text-neutral-900">Overall Scores</span>
                      <div className="w-4 h-4 rounded-full bg-neutral-400 text-white flex items-center justify-center text-xs font-bold">
                        i
                      </div>
                    </div>
                    <button className="px-3 py-1.5 border border-neutral-300 rounded text-xs font-bold hover:bg-neutral-50 uppercase">
                      SORT
                    </button>
                  </div>

                  <button className="flex items-center gap-2 text-xs font-bold text-[#1B657D] hover:text-[#164d5f] uppercase">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-[#1B657D]">
                      <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
                      <circle cx="7" cy="7" r="1" fill="currentColor" />
                      <line x1="7" y1="4" x2="7" y2="6" stroke="currentColor" strokeWidth="1.5" />
                      <line x1="7" y1="8" x2="7" y2="10" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                    SETTINGS
                  </button>

                  <div className="space-y-2 pl-1">
                    <button className="flex items-center gap-2 text-sm font-bold text-neutral-900 hover:text-neutral-700 w-full text-left">
                      <ChevronRight className="w-3.5 h-3.5" />
                      <span>Legal Precedent Strength (70%)</span>
                    </button>
                    <div className="text-sm font-normal text-neutral-900 pl-5">Jurisdictional Considerati... (30%)</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Header */}
        <div className="bg-white border-b border-neutral-200 px-6 py-4 flex items-center justify-end gap-3">
          <button className="px-4 py-2 border border-neutral-300 rounded text-sm font-bold hover:bg-neutral-50 flex items-center gap-2 uppercase">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor">
              <path d="M8 2v12M2 8h12" strokeWidth="1.5" />
            </svg>
            EXPORT
          </button>
          <button className="px-4 py-2 border border-neutral-300 rounded text-sm font-bold hover:bg-neutral-50 flex items-center gap-2 uppercase">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor">
              <rect x="2" y="2" width="5" height="5" strokeWidth="1.5" />
              <rect x="9" y="2" width="5" height="5" strokeWidth="1.5" />
              <rect x="2" y="9" width="5" height="5" strokeWidth="1.5" />
              <rect x="9" y="9" width="5" height="5" strokeWidth="1.5" />
            </svg>
            EXPAND
          </button>
        </div>

        {/* Firm Cards */}
        <div className="flex-1 overflow-y-auto p-6 bg-neutral-50">
          <div className="grid grid-cols-2 gap-6 max-w-[1400px]">
            {firms.map((firm, index) => (
              <div key={firm.id} className="bg-white border border-neutral-200 rounded flex flex-col">
                {/* Card Header */}
                <div className="bg-neutral-50 border-b border-neutral-200 px-6 py-4">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-normal text-neutral-700">
                      Ranking {index + 1} of {firms.length}
                    </span>
                    <div className="flex items-center gap-2">
                      <button className="p-1 hover:bg-neutral-200 rounded">
                        <Filter className="w-4 h-4 text-neutral-600" />
                      </button>
                      <button className="p-1 hover:bg-neutral-200 rounded">
                        <ChevronLeft className="w-4 h-4 text-neutral-600" />
                      </button>
                      <button className="p-1 hover:bg-neutral-200 rounded">
                        <ChevronRight className="w-4 h-4 text-neutral-600" />
                      </button>
                    </div>
                  </div>

                  <div className="text-center mb-4">
                    <h3 className="text-base font-bold text-neutral-900 inline">{firm.name}</h3>
                    {firm.badge && (
                      <span className="ml-2 px-2 py-0.5 bg-white border border-neutral-300 rounded text-xs font-medium text-neutral-700">
                        {firm.badge}
                      </span>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-2">
                    <button className="w-full px-4 py-2.5 bg-white border border-neutral-300 rounded text-sm font-bold hover:bg-neutral-50 flex items-center justify-center gap-2 uppercase">
                      <Eye className="w-4 h-4 text-[#1B657D]" />
                      VIEW
                    </button>
                    <div className="grid grid-cols-2 gap-2">
                      <button className="px-4 py-2.5 bg-white border border-neutral-300 rounded text-sm font-bold hover:bg-neutral-50 flex items-center justify-center gap-2 uppercase">
                        <ArrowLeftRight className="w-4 h-4" />
                        NEGOTIATE
                      </button>
                      <button className="px-4 py-2.5 bg-white border border-neutral-300 rounded text-sm font-bold hover:bg-neutral-50 flex items-center justify-center gap-2 uppercase">
                        <ThumbsUp className="w-4 h-4" />
                        SELECT
                      </button>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="text-center pb-4 border-b border-neutral-200">
                    <div className="text-xs text-neutral-600 mb-2">{firm.timestamp}</div>
                    <div className="text-4xl font-bold text-neutral-900 mb-1">{firm.price}</div>
                    <div className="text-sm text-neutral-600">{firm.feeType}</div>
                  </div>

                  <div className="py-4 border-b border-neutral-200">
                    <p className="text-sm text-neutral-900 leading-relaxed">{firm.summary}</p>
                  </div>

                  {/* Scorecard */}
                  <div className="pt-4 flex-1">
                    <div className="flex items-center gap-2 mb-4">
                      <ChevronDown className="w-4 h-4 text-neutral-900" />
                      <span className="text-sm font-bold text-neutral-900">Scorecard</span>
                    </div>

                    <div className="space-y-4">
                      {/* Overall Score */}
                      <div className="pb-4 border-b border-neutral-200">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-1.5">
                            <span className="text-sm font-bold text-neutral-900">Overall Scores</span>
                            <div className="w-4 h-4 rounded-full bg-neutral-400 text-white flex items-center justify-center text-xs font-bold">
                              i
                            </div>
                          </div>
                          <button className="px-2 py-1 border border-neutral-300 rounded text-xs font-bold hover:bg-neutral-50 uppercase">
                            SORT
                          </button>
                        </div>

                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-4xl font-bold text-neutral-900">{firm.overallScore}%</span>
                          {renderStars(firm.overallScore)}
                        </div>

                        <div className="flex items-center gap-4 text-xs">
                          <button className="text-[#1B657D] hover:underline flex items-center gap-1.5 font-bold uppercase">
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                              <circle cx="3" cy="3" r="1.5" />
                              <circle cx="9" cy="3" r="1.5" />
                              <path d="M6 7c-1 0-1.5.5-1.5 1.5h3c0-1-.5-1.5-1.5-1.5z" />
                            </svg>
                            VIEW ALL (2)
                          </button>
                          <button className="text-[#1B657D] hover:underline flex items-center gap-1.5 font-bold uppercase">
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor">
                              <path d="M2 6h8M6 2v8" strokeWidth="1.5" />
                            </svg>
                            ADD SCORE
                          </button>
                        </div>
                      </div>

                      {/* Individual Scores */}
                      <div className="space-y-4">
                        {firm.scores.map((scoreItem, idx) => (
                          <div key={idx}>
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-bold text-neutral-900">
                                {scoreItem.name} ({scoreItem.weight}%)
                              </span>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-2xl font-bold text-neutral-900">{scoreItem.score}%</span>
                              {renderStars(scoreItem.score)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

const PersiPage: React.FC = () => {
  const { showOnboarding, setShowOnboarding } = usePersiOnboarding()

  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showArtifact, setShowArtifact] = useState(false)
  const [activeThread, setActiveThread] = useState<"current" | "exec-dashboard" | "firms-recommendations">("current")
  const [messages, setMessages] = useState<Array<{ id: string; role: "user" | "assistant"; content: string }>>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isInputFocused, setIsInputFocused] = useState(false)
  const [artifactWidth, setArtifactWidth] = useState(500)
  const [isResizing, setIsResizing] = useState(false)
  const resizeStartX = useRef(0)
  const resizeStartWidth = useRef(500)
  const [typingMessageId, setTypingMessageId] = useState<string | null>(null)

  const [gradientPosition, setGradientPosition] = useState(50)
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (headingRef.current) {
        const rect = headingRef.current.getBoundingClientRect()
        const x = e.clientX - rect.left
        const percentage = (x / rect.width) * 100
        setGradientPosition(Math.max(0, Math.min(100, percentage)))
      }
    }

    const heading = headingRef.current
    if (heading) {
      heading.addEventListener("mousemove", handleMouseMove)
      return () => {
        heading.removeEventListener("mousemove", handleMouseMove)
      }
    }
  }, [])

  useEffect(() => {
    if (showArtifact) {
      setSidebarOpen(false)
    }
  }, [showArtifact])

  useEffect(() => {
    if (sidebarOpen) {
      setShowArtifact(false)
    }
  }, [sidebarOpen])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const messagesEndRef = useRef<HTMLDivElement>(null)

  const loadExecDashboardThread = () => {
    const execDashboardMessages = [
      {
        id: "1",
        role: "user" as const,
        content: "Can you create an executive dashboard for me?",
      },
      {
        id: "2",
        role: "assistant" as const,
        content:
          "I'd be happy to help you create an executive dashboard! To make it most useful for you, what key metrics and insights would you like to track?",
      },
      {
        id: "3",
        role: "user" as const,
        content:
          "I want to see our total legal spend, savings we've achieved, ROI from using PERSUIT, and breakdowns by practice area and region. Also include information about our panel firms.",
      },
      {
        id: "4",
        role: "assistant" as const,
        content:
          "Perfect! I'll create a comprehensive executive dashboard that includes:\n\n• Financial Overview with Total Spend, Savings, and PERSUIT ROI\n• Apperio Accruals tracking\n• Spend breakdown by Practice Area\n• Spend breakdown by Region\n• Firm and Panel Management metrics\n\nI'm generating your dashboard now...",
      },
      {
        id: "5",
        role: "assistant" as const,
        content:
          "Your executive dashboard is ready! I've created a comprehensive view showing $67.2M in total spend, $21.9M in savings, and a 10.41x ROI. You can see the full dashboard in the artifact panel on the right. The dashboard includes interactive charts and breakdowns by practice area and region, plus insights into your panel firm performance.",
      },
    ]

    setMessages(execDashboardMessages)
    setActiveThread("exec-dashboard")
    setShowArtifact(true)
    setSidebarOpen(false)
  }

  const loadFirmsRecommendationsThread = () => {
    const firmsMessages = [
      {
        id: "1",
        role: "user" as const,
        content: "Can you recommend me the right firms for my IP litigation matter in New York?",
      },
      {
        id: "2",
        role: "assistant" as const,
        content:
          "I'd be happy to help you find the right firms for your IP litigation matter in New York! To provide the best recommendations, I need a few more details:\n\n• What's your estimated budget or matter value?\n• Do you have any specific requirements (e.g., panel firms, experience level)?\n• What type of IP litigation is this (patents, trademarks, copyrights)?",
      },
      {
        id: "3",
        role: "user" as const,
        content:
          "It's a patent litigation matter with an estimated value of $500,000. I prefer panel firms if possible, and they should have strong experience in patent litigation.",
      },
      {
        id: "4",
        role: "assistant" as const,
        content:
          "Perfect! Based on your requirements, I'm analyzing our database of law firms to find the best matches for your patent litigation matter. I'm looking for:\n\n• Panel firms with patent litigation expertise\n• Experience in New York jurisdiction\n• Track record with matters in the $500K range\n• Strong win rates and client satisfaction scores\n\nGenerating your recommendations now...",
      },
      {
        id: "5",
        role: "assistant" as const,
        content:
          "I've found 2 excellent firms for your patent litigation matter! I've ranked them based on their overall scores, which consider legal precedent strength (70% weight) and jurisdictional considerations (30% weight).\n\nFirm 101 (Daley, Gaffney, McIver, McMillian & Saaed) ranks first with a 74% overall score and competitive pricing at $450,000 AUD. Firm 102 (Delkoussis & Volkhardt) ranks second with a 48% overall score at $585,000 AUD.\n\nYou can view the full comparison in the artifact panel, including detailed scorecards, proposal summaries, and action buttons to view, negotiate, or select each firm.",
      },
    ]

    setMessages(firmsMessages)
    setActiveThread("firms-recommendations")
    setShowArtifact(true)
    setSidebarOpen(false)
  }

  const handleThreadClick = (thread: "current" | "exec-dashboard" | "firms-recommendations") => {
    if (thread === "exec-dashboard") {
      loadExecDashboardThread()
    } else if (thread === "firms-recommendations") {
      loadFirmsRecommendationsThread()
    } else if (thread === "current") {
      setMessages([])
      setActiveThread("current")
      setShowArtifact(false)
      setSidebarOpen(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage = {
      id: Date.now().toString(),
      role: "user" as const,
      content: input,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    setTimeout(() => {
      const aiMessageId = (Date.now() + 1).toString()
      const aiMessage = {
        id: aiMessageId,
        role: "assistant" as const,
        content: `This is a UI demonstration. In the full version, PERSI would respond to: "${input}"`,
      }
      setMessages((prev) => [...prev, aiMessage])
      setIsLoading(false)
      setTypingMessageId(aiMessageId)
    }, 3000)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value)
  }

  const showLanding = messages.length === 0

  const handleStartConversation = (prompt: string) => {
    const userMessage = {
      id: Date.now().toString(),
      role: "user" as const,
      content: prompt,
    }
    setMessages([userMessage])
    setIsLoading(true)

    setTimeout(() => {
      const aiMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant" as const,
        content: `This is a UI demonstration. In the full version, PERSI would help you with: "${prompt}"`,
      }
      setMessages((prev) => [...prev, aiMessage])
      setIsLoading(false)
    }, 1000)
  }

  const chipData = [
    {
      id: "explore-persi",
      label: "Explore Persi",
      description: "Understand how Persi can help you",
      color: "text-orange-400",
      bgColor: "bg-orange-50",
      features: [
        { name: "What can Persi do?", description: "Learn about Persi's capabilities" },
        { name: "How do I use Persi?", description: "Get started with Persi" },
        { name: "Show me my insights", description: "View your analytics and insights" },
      ],
    },
    {
      id: "plan-legal-matters",
      label: "Plan your legal matters",
      description: "Persi helps define your matter and build a strategy",
      color: "text-purple-500",
      bgColor: "bg-purple-50",
      features: [
        { name: "Help me with my matter", description: "Get assistance with your legal matter" },
        { name: "Define the best approach", description: "Find the optimal strategy" },
        { name: "Price for IP litigation in NY", description: "Get pricing information" },
      ],
    },
    {
      id: "engage-outside-counsel",
      label: "Engage Outside Counsel",
      description: "Persi helps define work, run RFPs, and compare proposals",
      color: "text-blue-500",
      bgColor: "bg-blue-50",
      features: [
        { name: "Identify the right firms", description: "Find suitable law firms" },
        { name: "Draft a new RFP", description: "Create a request for proposal" },
        { name: "Analyze my proposals", description: "Review and compare proposals" },
      ],
    },
  ]

  const handleResizeStart = (e: React.MouseEvent) => {
    setIsResizing(true)
    resizeStartX.current = e.clientX
    resizeStartWidth.current = artifactWidth
    e.preventDefault()
  }

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing) return

      const delta = resizeStartX.current - e.clientX
      const newWidth = Math.min(Math.max(resizeStartWidth.current + delta, 400), 800)
      setArtifactWidth(newWidth)
    }

    const handleMouseUp = () => {
      setIsResizing(false)
    }

    if (isResizing) {
      document.addEventListener("mousemove", handleMouseMove)
      document.addEventListener("mouseup", handleMouseUp)
      document.body.style.cursor = "col-resize"
      document.body.style.userSelect = "none"
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseup", handleMouseUp)
      document.body.style.cursor = ""
      document.body.style.userSelect = ""
    }
  }, [isResizing])

  return (
    <div className="h-screen bg-white text-neutral-900 flex flex-col">
      <TopNavigation />
      <Toaster />

      <OnboardingDialog open={showOnboarding} onOpenChange={setShowOnboarding} />

      <main className="flex-1 min-w-0 flex overflow-hidden relative">
        {/* Left Compact Sidebar - Always visible */}
        <div
          className={cn(
            "w-[72px] border-r flex flex-col items-center py-4 gap-3 flex-shrink-0 relative z-30 bg-secondary border-secondary",
            sidebarOpen && "hidden",
          )}
        >
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-12 h-12 border-2 rounded-lg flex items-center justify-center hover:border-[#1B657D] transition-colors bg-secondary border-secondary relative"
            title="Toggle threads"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none">
              <g clipPath="url(#clip0_8215_24109)">
                <path
                  d="M22 20L22 4L2 4L2 20L22 20ZM4 15.33L6.5 15.33L6.5 18L4 18L4 15.33ZM6.5 13.33L4 13.33L4 10.66L6.5 10.66L6.5 13.33ZM20 18L8.5 18L8.5 6L20 6L20 18ZM6.5 6L6.5 8.67L4 8.67L4 6L6.5 6Z"
                  fill="#1B657D"
                />
              </g>
              <defs>
                <clipPath id="clip0_8215_24109">
                  <rect width="24" height="24" fill="white" transform="translate(24 24) rotate(-180)" />
                </clipPath>
              </defs>
            </svg>
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          <button
            onClick={() => {
              setMessages([])
              setInput("")
              setActiveThread("current")
              setShowArtifact(false)
            }}
            className="w-12 h-12 border-2 rounded-lg flex items-center justify-center hover:border-[#1B657D] transition-colors border-secondary bg-secondary"
            title="New thread"
          >
            <Plus className="w-5 h-5 text-[rgba(27,101,125,1)]" />
          </button>
        </div>

        {/* Thread Panel - Slides in from left */}
        <div
          className={cn(
            "w-64 bg-white flex flex-col absolute left-0 top-0 bottom-0 z-20 border-r border-neutral-200",
            "transition-transform duration-300 ease-in-out",
            !sidebarOpen && "-translate-x-full",
          )}
        >
          <div className="p-4 border-b border-neutral-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img src="/persi-logo.svg" alt="Persi" className="h-6" />
              <span className="px-2 py-0.5 text-xs font-medium rounded" style={{ backgroundColor: "#EDC620" }}>
                Alpha
              </span>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="w-12 h-12 bg-white border-2 rounded-lg flex items-center justify-center hover:bg-neutral-50 transition-colors flex-shrink-0 border-transparent"
              title="Close threads"
            >
              <X className="w-5 h-5 text-neutral-700" />
            </button>
          </div>

          <div className="px-4 py-3 border-b border-neutral-200">
            <button
              onClick={() => {
                setMessages([])
                setInput("")
                setActiveThread("current")
                setShowArtifact(false)
                setSidebarOpen(false)
              }}
              className="flex items-center justify-center gap-1 py-1 px-3 bg-white border border-[#1B657D] rounded hover:bg-teal-50 transition-colors w-full text-[#1B657D] text-sm font-medium"
              title="Start new chat"
            >
              <Plus className="w-4 h-4" />
              <span>New Chat</span>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-2">
            <div className="space-y-1">
              <button
                onClick={() => handleThreadClick("current")}
                className={cn(
                  "w-full text-left px-3 py-2 rounded-lg hover:bg-neutral-100 transition-colors",
                  activeThread === "current" && "bg-neutral-100",
                )}
              >
                <span className="text-sm truncate">Current conversation</span>
              </button>
              <button
                onClick={() => handleThreadClick("exec-dashboard")}
                className={cn(
                  "w-full text-left px-3 py-2 rounded-lg hover:bg-neutral-100 transition-colors relative",
                  activeThread === "exec-dashboard" && "bg-neutral-100",
                )}
              >
                <span className={cn("text-sm truncate", activeThread === "exec-dashboard" ? "" : "text-neutral-600")}>
                  Exec Dashboard
                </span>
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
              </button>
              <button
                onClick={() => handleThreadClick("firms-recommendations")}
                className={cn(
                  "w-full text-left px-3 py-2 rounded-lg hover:bg-neutral-100 transition-colors relative",
                  activeThread === "firms-recommendations" && "bg-neutral-100",
                )}
              >
                <span
                  className={cn("text-sm truncate", activeThread === "firms-recommendations" ? "" : "text-neutral-600")}
                >
                  Firms Recommendations
                </span>
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Area - Added responsive margins based on panel states */}
        <div
          className={cn("flex-1 flex flex-col bg-white transition-all duration-300 relative", sidebarOpen && "ml-64")}
          style={{
            marginRight: showArtifact ? `${artifactWidth}px` : "0px",
          }}
        >
          {/* Thread Navigation Header */}
          <div className="sticky top-0 z-30 backdrop-blur-md border-b py-2 px-4 border-transparent opacity-100 text-secondary bg-secondary">
            <div className="flex items-center gap-2">
              <h1 className="font-semibold text-lg text-neutral-900">
                {showLanding
                  ? "New Thread"
                  : activeThread === "exec-dashboard"
                    ? "Exec Dashboard"
                    : activeThread === "firms-recommendations"
                      ? "Firms Recommendations"
                      : "Current Thread"}
              </h1>
              {!showLanding && (
                <button className="ml-1 text-neutral-500 hover:text-neutral-700 transition-colors">
                  <ChevronDown className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>

          {/* Content */}
          {showLanding ? (
            <div className="flex-1 flex items-center justify-center px-6 bg-secondary">
              <div className="w-full max-w-5xl space-y-6">
                <div className="text-center space-y-2">
                  <h1 ref={headingRef} className="text-4xl font-bold cursor-default">
                    <span
                      className="bg-gradient-to-r from-neutral-400 via-[#EDC620] to-neutral-400 bg-clip-text text-transparent"
                      style={{
                        backgroundSize: "200% 100%",
                        backgroundPosition: `${gradientPosition}% 50%`,
                        transition: "background-position 1.5s cubic-bezier(0.4, 0, 0.2, 1)",
                      }}
                    >
                      Hello, Irvan
                    </span>
                  </h1>
                  <h2 className="text-2xl text-neutral-500">
                    I am Persi, your AI assistant, how can I help you today?
                  </h2>
                </div>

                <form onSubmit={handleSubmit} className="mx-auto">
                  {isInputFocused ? (
                    <BackgroundGradient
                      animate={true}
                      containerClassName="rounded-2xl max-w-[800px] mx-auto"
                      className="rounded-2xl"
                    >
                      <div className="bg-white rounded-2xl flex flex-col items-start gap-2 w-full max-w-[800px] min-h-[90px] p-4 flex-shrink-0">
                        <input
                          type="text"
                          value={input}
                          onChange={handleInputChange}
                          onFocus={() => setIsInputFocused(true)}
                          onBlur={() => setIsInputFocused(false)}
                          placeholder="Ask anything..."
                          className="w-full bg-transparent border-none outline-none text-base placeholder:text-neutral-400"
                          disabled={isLoading}
                        />
                        <div className="flex items-center justify-between w-full">
                          <button
                            type="button"
                            className="text-teal-700 hover:text-teal-800 transition-colors flex-shrink-0"
                            title="Attach file"
                          >
                            <Paperclip className="w-5 h-5" />
                          </button>
                          <button
                            type="submit"
                            disabled={isLoading || !input.trim()}
                            className="bg-teal-700 hover:bg-teal-800 disabled:bg-neutral-300 text-white rounded-lg p-2.5 transition-colors flex-shrink-0"
                            title="Send message"
                          >
                            <Send className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </BackgroundGradient>
                  ) : (
                    <div className="border border-neutral-300 rounded-2xl bg-white hover:border-neutral-400 transition-colors flex flex-col items-start gap-2 w-full max-w-[800px] min-h-[90px] p-4 flex-shrink-0 mx-auto">
                      <input
                        type="text"
                        value={input}
                        onChange={handleInputChange}
                        onFocus={() => setIsInputFocused(true)}
                        onBlur={() => setIsInputFocused(false)}
                        placeholder="Ask anything..."
                        className="w-full bg-transparent border-none outline-none text-base placeholder:text-neutral-400"
                        disabled={isLoading}
                      />
                      <div className="flex items-center justify-between w-full">
                        <button
                          type="button"
                          className="text-teal-700 hover:text-teal-800 transition-colors flex-shrink-0"
                          title="Attach file"
                        >
                          <Paperclip className="w-5 h-5" />
                        </button>
                        <button
                          type="submit"
                          disabled={isLoading || !input.trim()}
                          className="bg-teal-700 hover:bg-teal-800 disabled:bg-neutral-300 text-white rounded-lg p-2.5 transition-colors flex-shrink-0"
                          title="Send message"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </form>

                <div className="w-full max-w-[800px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-4">
                  {chipData.map((column) => (
                    <div
                      key={column.id}
                      className="bg-white border p-6 transition-colors flex flex-col rounded-xl border-transparent shadow-none gap-0"
                    >
                      <h2 className="font-semibold mb-2 text-base text-neutral-900">{column.label}</h2>
                      <p className="text-sm text-neutral-500 mb-6">{column.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {column.features.map((feature, index) => (
                          <span
                            key={index}
                            onClick={() => handleStartConversation(feature.name)}
                            className="inline-flex items-center gap-2 px-2 py-1 rounded-full border border-[#4B585C] bg-white text-sm text-neutral-700 hover:bg-neutral-50 transition-colors cursor-pointer"
                          >
                            {feature.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Existing code for messages */}
              <div className="flex-1 overflow-y-auto p-6 pt-24 bg-secondary">
                <div className="max-w-3xl mx-auto space-y-6">
                  {messages.map((message) => (
                    <Message from={message.role} key={message.id} isLoading={message.role === "assistant" && isLoading}>
                      <MessageContent from={message.role}>
                        {message.role === "assistant" && message.id === typingMessageId ? (
                          <Response from={message.role}>
                            <TypingAnimation
                              text={message.content}
                              speed={30}
                              onComplete={() => setTypingMessageId(null)}
                            />
                          </Response>
                        ) : (
                          <Response from={message.role}>{message.content}</Response>
                        )}
                      </MessageContent>
                    </Message>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
              </div>

              {/* Input form */}
              <div className="p-6 bg-secondary">
                <div className="max-w-3xl mx-auto">
                  {/* CHANGE: Added disclaimer inside input form div with 6px gap */}
                  {messages.length > 0 && (
                    <p className="text-xs text-neutral-500 text-center mb-1.5">
                      I try my best, but I may not always get things right. Please verify important details
                      independently.
                    </p>
                  )}
                  <form onSubmit={handleSubmit} className="mx-auto max-w-[800px]">
                    {isInputFocused ? (
                      <BackgroundGradient
                        animate={true}
                        containerClassName="rounded-2xl max-w-[800px] mx-auto"
                        className="rounded-2xl"
                      >
                        {/* CHANGE: Removed disclaimer from input box */}
                        <div className="bg-white rounded-2xl flex flex-col items-start w-full max-w-[800px] min-h-[90px] p-4 flex-shrink-0 gap-1">
                          <input
                            type="text"
                            value={input}
                            onChange={handleInputChange}
                            onFocus={() => setIsInputFocused(true)}
                            onBlur={() => setIsInputFocused(false)}
                            placeholder="Ask anything..."
                            className="w-full bg-transparent border-none outline-none text-base placeholder:text-neutral-400"
                            disabled={isLoading}
                          />
                          <div className="flex items-center justify-between w-full">
                            <button
                              type="button"
                              className="text-teal-700 hover:text-teal-800 transition-colors flex-shrink-0"
                              title="Attach file"
                            >
                              <Paperclip className="w-5 h-5" />
                            </button>
                            <button
                              type="submit"
                              disabled={isLoading || !input.trim()}
                              className="bg-teal-700 hover:bg-teal-800 disabled:bg-neutral-300 text-white rounded-lg p-2.5 transition-colors flex-shrink-0"
                              title="Send message"
                            >
                              <Send className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </BackgroundGradient>
                    ) : (
                      <div className="border border-neutral-300 rounded-2xl bg-white hover:border-neutral-400 transition-colors flex flex-col items-start gap-2 w-full max-w-[800px] min-h-[90px] p-4 flex-shrink-0 mx-auto">
                        {/* CHANGE: Removed disclaimer from input box */}
                        <input
                          type="text"
                          value={input}
                          onChange={handleInputChange}
                          onFocus={() => setIsInputFocused(true)}
                          onBlur={() => setIsInputFocused(false)}
                          placeholder="Ask anything..."
                          className="w-full bg-transparent border-none outline-none text-base placeholder:text-neutral-400"
                          disabled={isLoading}
                        />
                        <div className="flex items-center justify-between w-full">
                          <button
                            type="button"
                            className="text-teal-700 hover:text-teal-800 transition-colors flex-shrink-0"
                            title="Attach file"
                          >
                            <Paperclip className="w-5 h-5" />
                          </button>
                          <button
                            type="submit"
                            disabled={isLoading || !input.trim()}
                            className="hover:bg-teal-800 disabled:bg-neutral-300 text-white rounded-lg p-2.5 transition-colors flex-shrink-0 bg-[rgba(27,101,125,1)]"
                            title="Send message"
                          >
                            <Send className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </form>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Right Compact Sidebar - Always visible */}
        <div
          className={cn(
            "w-[72px] border-l flex flex-col items-center py-4 gap-3 flex-shrink-0 relative z-40 bg-secondary border-transparent",
            showArtifact && "hidden",
          )}
        >
          <button
            onClick={() => setShowArtifact(!showArtifact)}
            className={cn(
              "absolute top-4 right-2 flex items-center justify-center gap-1 bg-white border rounded transition-colors text-sm font-medium whitespace-nowrap z-50 shadow-sm",
              showArtifact
                ? "w-12 h-12 border-neutral-300 hover:bg-neutral-50"
                : "px-3 py-1 border-[#1B657D] text-teal-700 hover:bg-teal-50",
            )}
            title={showArtifact ? "Close artifacts" : "Toggle artifacts"}
          >
            {showArtifact ? (
              <X className="w-5 h-5 text-neutral-700" />
            ) : (
              <>
                Artifacts
                <ChevronRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>

        {/* Artifact Panel - Slides in from right */}
        <div
          className={cn(
            "bg-white flex flex-col absolute right-0 top-0 bottom-0 z-30 border-l border-neutral-200",
            "transition-transform duration-300 ease-in-out",
            !showArtifact && "translate-x-full",
          )}
          style={{ width: `${artifactWidth}px` }}
        >
          <div
            onMouseDown={handleResizeStart}
            className={cn(
              "absolute left-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-[#1B657D] transition-colors group",
              isResizing && "bg-[#1B657D]",
            )}
          >
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-12 bg-neutral-300 rounded-full group-hover:bg-[#1B657D] transition-colors" />
          </div>

          <div className="p-4 border-b border-neutral-200 flex items-center justify-between gap-4">
            <div className="flex-1 flex items-center gap-2 px-3 py-2 border border-neutral-300 rounded-lg bg-white hover:border-neutral-400 transition-colors cursor-pointer">
              <span className="text-sm text-neutral-700 flex-1">
                {activeThread === "exec-dashboard"
                  ? "Executive Dashboard"
                  : activeThread === "firms-recommendations"
                    ? "Firms Recommendations"
                    : "Artefact name"}
              </span>
              <ChevronDown className="w-4 h-4 text-neutral-500" />
            </div>
            <button
              onClick={() => setShowArtifact(false)}
              className="w-10 h-10 flex items-center justify-center hover:bg-neutral-100 rounded-lg transition-colors flex-shrink-0"
              title="Close artifacts"
            >
              <X className="w-5 h-5 text-neutral-700" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto bg-neutral-50">
            {activeThread === "exec-dashboard" ? (
              <div className="p-6">
                <ExecutiveDashboard />
              </div>
            ) : activeThread === "firms-recommendations" ? (
              <div className="p-6">
                <div className="bg-white h-full flex rounded-lg border border-neutral-200">
                  {/* Left Sidebar */}
                  <div className="w-[350px] bg-white border-r border-neutral-200 flex flex-col flex-shrink-0">
                    <div className="p-4 border-b border-neutral-200">
                      <button className="flex items-center gap-2 text-xs font-bold text-[#1B657D] hover:text-[#164d5f] uppercase tracking-wide">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#1B657D]">
                          <rect
                            x="2"
                            y="2"
                            width="12"
                            height="12"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            fill="none"
                          />
                          <line x1="6" y1="2" x2="6" y2="14" stroke="currentColor" strokeWidth="1.5" />
                          <line x1="2" y1="6" x2="6" y2="6" stroke="currentColor" strokeWidth="1.5" />
                          <line x1="2" y1="10" x2="6" y2="10" stroke="currentColor" strokeWidth="1.5" />
                        </svg>
                        COLLAPSE AND LOCK
                      </button>
                    </div>

                    <div className="flex-1 overflow-y-auto">
                      <div className="p-4 border-b border-neutral-200">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-bold text-neutral-900">Firm name</span>
                          <button className="px-3 py-1.5 border border-neutral-300 rounded text-xs font-bold hover:bg-neutral-50 uppercase">
                            SORT
                          </button>
                        </div>
                      </div>

                      <div className="p-4 border-b border-neutral-200">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm font-bold text-neutral-900">Total price</span>
                          <button className="px-3 py-1.5 border border-neutral-300 rounded text-xs font-bold hover:bg-neutral-50 flex items-center gap-1 uppercase">
                            ASC. <span className="text-xs">↑</span>
                          </button>
                        </div>
                        <p className="text-xs text-neutral-600 leading-relaxed">
                          You can ask your firms to submit a revised price on their proposal(s).
                        </p>
                      </div>

                      <div className="p-4">
                        <span className="text-sm font-bold text-neutral-900">Proposal Summary</span>
                      </div>
                    </div>
                  </div>

                  {/* Main Content */}
                  <div className="flex-1 flex flex-col bg-white">
                    {/* Firm Cards */}
                    <div className="flex-1 overflow-y-auto p-6">
                      <div className="grid grid-cols-2 gap-6">
                        {/* Firm 1 */}
                        <div className="bg-white border border-neutral-200 rounded flex flex-col">
                          {/* Card Header */}
                          <div className="bg-neutral-50 border-b border-neutral-200 px-6 py-4">
                            <div className="flex items-center justify-between mb-4">
                              <span className="text-sm font-normal text-neutral-700">Ranking 1 of 2</span>
                              <div className="flex items-center gap-2">
                                <button className="p-1 hover:bg-neutral-200 rounded">
                                  <Filter className="w-4 h-4 text-neutral-600" />
                                </button>
                                <button className="p-1 hover:bg-neutral-200 rounded">
                                  <ChevronLeft className="w-4 h-4 text-neutral-600" />
                                </button>
                                <button className="p-1 hover:bg-neutral-200 rounded">
                                  <ChevronRight className="w-4 h-4 text-neutral-600" />
                                </button>
                              </div>
                            </div>

                            <div className="text-center mb-4">
                              <h3 className="text-base font-bold text-neutral-900 inline">
                                Firm 101, Daley, Gaffney, McIver, McMillian & Saaed
                              </h3>
                              <span className="ml-2 px-2 py-0.5 bg-white border border-neutral-300 rounded text-xs font-medium text-neutral-700">
                                N
                              </span>
                            </div>

                            {/* Action Buttons */}
                            <div className="space-y-2">
                              <button className="w-full px-4 py-2.5 bg-[#1B657D] text-white rounded text-sm font-bold hover:bg-[#164d5f] flex items-center justify-center gap-2 uppercase">
                                <Eye className="w-4 h-4" />
                                VIEW
                              </button>
                              <div className="grid grid-cols-2 gap-2">
                                <button className="px-4 py-2.5 bg-white border border-neutral-300 rounded text-sm font-bold hover:bg-neutral-50 flex items-center justify-center gap-2 uppercase">
                                  <ArrowLeftRight className="w-4 h-4" />
                                  NEGOTIATE
                                </button>
                                <button className="px-4 py-2.5 bg-white border border-neutral-300 rounded text-sm font-bold hover:bg-neutral-50 flex items-center justify-center gap-2 uppercase">
                                  <ThumbsUp className="w-4 h-4" />
                                  SELECT
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Card Body */}
                          <div className="p-6 flex-1 flex flex-col">
                            <div className="text-center pb-4 border-b border-neutral-200 mb-4">
                              <div className="text-xs text-neutral-600 mb-2">29 September 2025, 2:11PM</div>
                              <div className="text-4xl font-bold text-neutral-900 mb-1">$450,000 AUD</div>
                              <div className="text-sm text-neutral-600">Fixed Fee | AUD</div>
                            </div>

                            <div>
                              <p className="text-sm text-neutral-900 leading-relaxed">
                                Giant Panda Company Giant Panda Company started 50 years ago in a garage with a mop
                                bucket. Today, o...
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Firm 2 */}
                        <div className="bg-white border border-neutral-200 rounded flex flex-col">
                          {/* Card Header */}
                          <div className="bg-neutral-50 border-b border-neutral-200 px-6 py-4">
                            <div className="flex items-center justify-between mb-4">
                              <span className="text-sm font-normal text-neutral-700">Ranking 2 of 2</span>
                              <div className="flex items-center gap-2">
                                <button className="p-1 hover:bg-neutral-200 rounded">
                                  <Filter className="w-4 h-4 text-neutral-600" />
                                </button>
                                <button className="p-1 hover:bg-neutral-200 rounded">
                                  <ChevronLeft className="w-4 h-4 text-neutral-600" />
                                </button>
                                <button className="p-1 hover:bg-neutral-200 rounded">
                                  <ChevronRight className="w-4 h-4 text-neutral-600" />
                                </button>
                              </div>
                            </div>

                            <div className="text-center mb-4">
                              <h3 className="text-base font-bold text-neutral-900">Firm 102, Delkoussis & Volkhardt</h3>
                            </div>

                            {/* Action Buttons */}
                            <div className="space-y-2">
                              <button className="w-full px-4 py-2.5 bg-[#1B657D] text-white rounded text-sm font-bold hover:bg-[#164d5f] flex items-center justify-center gap-2 uppercase">
                                <Eye className="w-4 h-4" />
                                VIEW
                              </button>
                              <div className="grid grid-cols-2 gap-2">
                                <button className="px-4 py-2.5 bg-white border border-neutral-300 rounded text-sm font-bold hover:bg-neutral-50 flex items-center justify-center gap-2 uppercase">
                                  <ArrowLeftRight className="w-4 h-4" />
                                  NEGOTIATE
                                </button>
                                <button className="px-4 py-2.5 bg-white border border-neutral-300 rounded text-sm font-bold hover:bg-neutral-50 flex items-center justify-center gap-2 uppercase">
                                  <ThumbsUp className="w-4 h-4" />
                                  SELECT
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Card Body */}
                          <div className="p-6 flex-1 flex flex-col">
                            <div className="text-center pb-4 border-b border-neutral-200 mb-4">
                              <div className="text-xs text-neutral-600 mb-2">29 September 2025, 2:13PM</div>
                              <div className="text-4xl font-bold text-neutral-900 mb-1">$585,000 AUD</div>
                              <div className="text-sm text-neutral-600">Fixed Fee | AUD</div>
                            </div>

                            <div>
                              <p className="text-sm text-neutral-900 leading-relaxed">
                                Sea Otter CompanySatisfaction Guarantee. We stand by our quality, and we guarantee your
                                satisfacti...
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-6">
                <div className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                  {/* Firm card header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-teal-700 text-white flex items-center justify-center font-semibold text-sm flex-shrink-0">
                        #1
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold text-base text-neutral-900">Fairmont & Westfield Solicitors</h3>
                          <span className="px-2 py-0.5 bg-neutral-100 text-neutral-700 text-xs rounded">Panel</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-neutral-600 mb-3">
                          <span className="flex items-center gap-1">
                            <span>📍</span> Chicago
                          </span>
                          <span className="flex items-center gap-1">
                            <span>🏆</span> AmLaw 10
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2 mb-4">
                          <span className="px-2 py-1 bg-neutral-100 text-neutral-700 text-xs rounded">
                            IP Patent Litigation
                          </span>
                          <span className="px-2 py-1 bg-neutral-100 text-neutral-700 text-xs rounded">
                            Private Equity, Hedge Funds & Venture Capital Law
                          </span>
                          <span className="px-2 py-1 bg-neutral-100 text-neutral-700 text-xs rounded">
                            M&A and Transactional Law
                          </span>
                          <span className="px-2 py-1 bg-neutral-100 text-neutral-700 text-xs rounded">
                            Litigation/Disputes
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-2xl font-bold text-neutral-900">95%</div>
                      <div className="text-xs text-neutral-500">MATCH</div>
                    </div>
                  </div>

                  {/* Recommendation text */}
                  <div className="mb-4 p-4 bg-neutral-50 border-l-4 border-teal-700 rounded">
                    <p className="text-sm text-neutral-700">
                      Fairmont & Westfield Solicitors is the <strong>best choice</strong> for this matter due to their
                      panel status, proven success, and favorable commercial terms.
                    </p>
                  </div>

                  {/* Strengths section */}
                  <div className="mb-4">
                    <h4 className="font-semibold text-sm text-neutral-900 mb-2">Strengths:</h4>
                    <ul className="space-y-2 text-sm text-neutral-700">
                      <li className="flex gap-2">
                        <span className="text-neutral-400">•</span>
                        <span>
                          <strong>Panel Firm:</strong> Being a panel firm aligns with the strong preference for panel
                          firms.
                        </span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-neutral-400">•</span>
                        <span>
                          <strong>Exceptional Win Rate:</strong> Boasting a remarkable{" "}
                          <strong>97% Win Rate Percentage</strong>, indicating a high likelihood of success.
                        </span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-neutral-400">•</span>
                        <span>
                          <strong>Substantial Award History:</strong> Demonstrated ability to handle high-value matters
                          with a <strong>$800,000,000 Total Awarded USD</strong>.
                        </span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-neutral-400">•</span>
                        <span>
                          <strong>Volume Discount:</strong> Offers a volume discount, potentially providing cost savings
                          depending on the matter's value.
                        </span>
                      </li>
                    </ul>
                  </div>

                  {/* Concerns section */}
                  <div className="mb-4">
                    <h4 className="font-semibold text-sm text-neutral-900 mb-2">Concerns:</h4>
                    <ul className="space-y-2 text-sm text-neutral-700">
                      <li className="flex gap-2">
                        <span className="text-neutral-400">•</span>
                        <span>None</span>
                      </li>
                    </ul>
                  </div>

                  {/* Commercial Terms section */}
                  <div>
                    <h4 className="font-semibold text-sm text-neutral-900 mb-2">Commercial Terms:</h4>
                    <ul className="space-y-2 text-sm text-neutral-700">
                      <li className="flex gap-2">
                        <span className="text-neutral-400">•</span>
                        <span>
                          The firm offers a volume discount, which could be beneficial depending on the matter's value.
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default PersiPage
