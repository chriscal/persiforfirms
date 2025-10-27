"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Plus, Send, Paperclip, X, ChevronDown, ChevronRight } from "lucide-react"
import { TopNavigation } from "@/components/shared-navigation"
import { cn } from "@/lib/utils"
import { Message, MessageContent } from "@/components/ai/message"
import { Response } from "@/components/ai/response"
import { BackgroundGradient } from "@/components/ui/background-gradient"
import { Toaster } from "@/components/ui/toaster"

const BusinessRulesPage: React.FC = () => {
  const [messages, setMessages] = useState<Array<{ id: string; role: "user" | "assistant"; content: string }>>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [showArtifact, setShowArtifact] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isInputFocused, setIsInputFocused] = useState(false)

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
      const aiMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant" as const,
        content: `This is a UI demonstration. In the full version, PERSI would respond to: "${input}"`,
      }
      setMessages((prev) => [...prev, aiMessage])
      setIsLoading(false)
    }, 1000)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value)
  }

  const showLanding = messages.length === 0

  const handleStartConversation = (prompt: string) => {
    setInput(prompt)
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
      id: "approval-workflows",
      label: "Approval Workflows",
      description: "Configure and manage approval processes for legal spend and engagements.",
      features: [
        { name: "Set Approval Thresholds", description: "Define spending limits and approval chains" },
        { name: "Configure Escalation Rules", description: "Set up automatic escalation paths" },
        { name: "Review Pending Approvals", description: "View and manage approval queue" },
      ],
    },
    {
      id: "compliance-policies",
      label: "Compliance & Policies",
      description: "Define organizational policies and ensure compliance across legal operations.",
      features: [
        { name: "Update Policy Rules", description: "Modify compliance and governance policies" },
        { name: "Track Compliance Status", description: "Monitor adherence to business rules" },
      ],
    },
    {
      id: "spend-controls",
      label: "Spend Controls",
      description: "Set spending limits and budget controls for legal services.",
      features: [
        { name: "Set Budget Limits", description: "Define spending caps by category or matter" },
        { name: "Configure Rate Cards", description: "Manage approved rates and fee structures" },
      ],
    },
  ]

  return (
    <div className="h-screen bg-white text-neutral-900 flex flex-col">
      <TopNavigation />
      <Toaster />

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
            className="w-12 h-12 border-2 rounded-lg flex items-center justify-center hover:bg-neutral-50 transition-colors bg-secondary border-secondary"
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
          </button>

          <button
            onClick={() => {
              setMessages([])
              setInput("")
            }}
            className="w-12 h-12 border-2 rounded-lg flex items-center justify-center hover:bg-neutral-50 transition-colors border-secondary bg-secondary"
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
              <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-neutral-100 transition-colors bg-neutral-100">
                <span className="text-sm truncate">Current conversation</span>
              </button>
              <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-neutral-100 transition-colors">
                <span className="text-sm text-neutral-600 truncate">Previous chat example</span>
              </button>
              <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-neutral-100 transition-colors">
                <span className="text-sm text-neutral-600 truncate">Another conversation</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div
          className={cn(
            "flex-1 flex flex-col bg-white transition-all duration-300 relative",
            sidebarOpen && "ml-64",
            showArtifact && "mr-[500px]",
          )}
        >
          {/* Thread Navigation Header */}
          <div className="sticky top-0 z-30 backdrop-blur-md border-b py-2 px-4 border-transparent opacity-100 text-secondary bg-secondary">
            <div className="flex items-center gap-2">
              <h1 className="font-semibold text-lg text-neutral-900">
                {showLanding ? "New Thread" : "Current Thread"}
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
                <h1 className="text-center text-4xl font-bold text-neutral-900">
                  Hello, Irvan How can Persi help you today?
                </h1>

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
                          placeholder="Start typing..."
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
                        <p className="text-xs text-neutral-500 text-center w-full">
                          I'm an AI-powered assistant. I try my best, but I may not always get things right. Please
                          verify important details independently.
                        </p>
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
                        placeholder="Start typing..."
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
                      <p className="text-xs text-neutral-500 text-center w-full">
                        I'm an AI-powered assistant. I try my best, but I may not always get things right. Please verify
                        important details independently.
                      </p>
                    </div>
                  )}
                </form>

                <div className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {chipData.map((column) => (
                    <div
                      key={column.id}
                      className="bg-white border border-neutral-300 rounded-2xl p-6 shadow-sm hover:border-neutral-400 transition-colors flex flex-col items-start gap-2 w-full max-w-[800px] min-h-[90px] p-4 flex-shrink-0 mx-auto"
                    >
                      <h2 className="font-semibold mb-2 text-base text-neutral-900">{column.label}</h2>
                      <p className="text-sm text-neutral-500 mb-6">{column.description}</p>
                      <div className="space-y-3">
                        {column.features.map((feature, index) => (
                          <button
                            key={index}
                            onClick={() => handleStartConversation(`Help me with ${feature.name}`)}
                            className="w-full text-left px-4 py-3 bg-white rounded-xl hover:shadow-md transition-all text-sm text-neutral-700 font-medium border border-neutral-200 hover:border-neutral-300"
                          >
                            {feature.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto p-6 pt-24 bg-secondary">
                <div className="max-w-3xl mx-auto space-y-6">
                  {messages.map((message) => (
                    <Message from={message.role} key={message.id}>
                      <MessageContent from={message.role}>
                        <Response from={message.role}>{message.content}</Response>
                      </MessageContent>
                    </Message>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-secondary">
                <div className="max-w-3xl mx-auto">
                  <form onSubmit={handleSubmit} className="mx-auto max-w-[800px]">
                    {isInputFocused ? (
                      <BackgroundGradient
                        animate={true}
                        containerClassName="rounded-2xl max-w-[800px] mx-auto"
                        className="rounded-2xl"
                      >
                        <div className="bg-white rounded-2xl flex flex-col items-start w-full max-w-[800px] min-h-[90px] p-4 flex-shrink-0 gap-1">
                          <input
                            type="text"
                            value={input}
                            onChange={handleInputChange}
                            onFocus={() => setIsInputFocused(true)}
                            onBlur={() => setIsInputFocused(false)}
                            placeholder="Start typing..."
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
                          <p className="text-xs text-neutral-500 text-center w-full">
                            I'm an AI-powered assistant. I try my best, but I may not always get things right. Please
                            verify important details independently.
                          </p>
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
                          placeholder="Start typing..."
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
                        <p className="text-xs text-neutral-500 text-center w-full">
                          I'm an AI-powered assistant. I try my best, but I may not always get things right. Please
                          verify important details independently.
                        </p>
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
            "w-[500px] bg-white flex flex-col absolute right-0 top-0 bottom-0 z-30 border-l border-neutral-200",
            "transition-transform duration-300 ease-in-out",
            !showArtifact && "translate-x-full",
          )}
        >
          <div className="p-4 border-b border-neutral-200 flex items-center justify-between gap-4">
            <div className="flex-1 flex items-center gap-2 px-3 py-2 border border-neutral-300 rounded-lg bg-white hover:border-neutral-400 transition-colors cursor-pointer">
              <span className="text-sm text-neutral-700 flex-1">Artefact name</span>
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

          <div className="flex-1 overflow-y-auto p-6 bg-neutral-50">
            <div className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
              <div className="text-center text-neutral-500 py-8">
                <p className="text-sm">Business rules and policies will appear here</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default BusinessRulesPage
