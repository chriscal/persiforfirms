"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import {
  Plus,
  Send,
  X,
  ChevronRight,
  ChevronDown,
  Upload,
  FileText,
  Sparkles,
  Check,
  Loader2,
  Paperclip,
} from "lucide-react"
import { TopNavigation } from "@/components/shared-navigation"
import { cn } from "@/lib/utils"
import { BackgroundGradient } from "@/components/ui/background-gradient"
import { Toaster } from "@/components/ui/toaster"

type ChatMessage = {
  id: string
  role: "user" | "assistant"
  content: string
  type?:
    | "text"
    | "setup-question"
    | "setup-method"
    | "upload-input"
    | "matter-types"
    | "team-structure"
    | "value-thresholds"
    | "matter-routing"
    | "template-selection"
    | "analysis-result"
    | "rules-summary"
  data?: any
}

type Scenario = "existing" | "scratch" | "template" | null

const BusinessRulesPage: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [showArtifact, setShowArtifact] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isInputFocused, setIsInputFocused] = useState(false)

  const [originalPrompt, setOriginalPrompt] = useState("")

  const messagesEndRef = useRef<HTMLDivElement>(null)

  const [selectedScenario, setSelectedScenario] = useState<Scenario>(null)
  const [uploadedText, setUploadedText] = useState("")
  const [selectedMatterTypes, setSelectedMatterTypes] = useState<string[]>([])
  const [teamStructure, setTeamStructure] = useState<"in-house" | "external" | "hybrid" | null>(null)
  const [valueThresholds, setValueThresholds] = useState({ inHouse: 10000, rfp: 50000, directToFirm: 100000 })
  const [matterTypeRouting, setMatterTypeRouting] = useState<Record<string, "in-house" | "rfp" | "direct">>({})
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null)
  const [extractedRules, setExtractedRules] = useState<any[]>([])

  const [artifactWidth, setArtifactWidth] = useState(500)
  const [isResizing, setIsResizing] = useState(false)
  const resizeStartX = useRef(0)
  const resizeStartWidth = useRef(500)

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      type: "text",
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    setTimeout(() => {
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `This is a UI demonstration. In the full version, PERSI would respond to: "${input}"`,
        type: "text",
      }
      setMessages((prev) => [...prev, aiMessage])
      setIsLoading(false)
    }, 1000)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setInput(e.target.value)
  }

  const handleSendMessage = () => {
    if (!input.trim()) return

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      type: "text",
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    setTimeout(() => {
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "I'm still under development. Try clicking one of the suggested prompts to set up business rules.",
        type: "text",
      }
      setMessages((prev) => [...prev, aiMessage])
      setIsLoading(false)
    }, 1000)
  }

  const handleStartConversation = (prompt: string) => {
    setOriginalPrompt(prompt)

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: prompt,
      type: "text",
    }

    const aiMessage: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content:
        "Sure, I can help with that. Before we continue, would you like to set up your business rules? This helps you stay compliant and improves the quality of feedback.",
      type: "setup-question",
    }

    setMessages([userMessage, aiMessage])
  }

  const handleSetupResponse = (wantsSetup: boolean) => {
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: wantsSetup ? "Yes, set up now" : "Not right now",
      type: "text",
    }

    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)

    setTimeout(() => {
      let aiMessage: ChatMessage

      if (wantsSetup) {
        aiMessage = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "Great! What's the easiest way for you to set them up?",
          type: "setup-method",
        }
      } else {
        aiMessage = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: `No problem! We'll continue with ${originalPrompt.toLowerCase()}. This is a UI demonstration. In the full version, PERSI would help you with this task.`,
          type: "text",
        }
      }

      setMessages((prev) => [...prev, aiMessage])
      setIsLoading(false)
    }, 800)
  }

  const handleSetupMethodSelect = (method: "upload" | "guided" | "cancel") => {
    const methodLabels = {
      upload: "Upload or paste my policy",
      guided: "Guide me step by step",
      cancel: "Cancel",
    }

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: methodLabels[method],
      type: "text",
    }

    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)

    setTimeout(() => {
      let aiMessage: ChatMessage

      if (method === "upload") {
        setSelectedScenario("existing")
        aiMessage = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "Great! You can upload a document or paste your rules directly below.",
          type: "upload-input",
        }
      } else if (method === "guided") {
        setSelectedScenario("scratch")
        aiMessage = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content:
            "Perfect! Let's build your rules step by step. What types of legal matters does your organization typically handle?",
          type: "matter-types",
        }
      } else {
        aiMessage = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: `No problem! We'll continue with ${originalPrompt.toLowerCase()}. This is a UI demonstration. In the full version, PERSI would help you with this task.`,
          type: "text",
        }
      }

      setMessages((prev) => [...prev, aiMessage])
      setIsLoading(false)
    }, 800)
  }

  const handleAnalyzeText = () => {
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: "Here are my rules: " + uploadedText.substring(0, 100) + "...",
      type: "text",
    }

    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)

    setTimeout(() => {
      const rules = [
        { text: "Matters over $50,000 require RFP", category: "value" },
        { text: "IP matters go direct to firm", category: "matter-type" },
        { text: "M&A transactions handled in-house", category: "matter-type" },
      ]
      setExtractedRules(rules)

      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Analysis complete! I found 3 rules in your document with 0 conflicts detected.",
        type: "analysis-result",
        data: { rules },
      }

      setMessages((prev) => [...prev, aiMessage])
      setShowArtifact(true)
      setIsLoading(false)
    }, 2000)
  }

  const handleMatterTypesConfirm = () => {
    const selectedNames = selectedMatterTypes.map((id) => matterTypes.find((t) => t.id === id)?.label).join(", ")

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: `I handle: ${selectedNames}`,
      type: "text",
    }

    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)

    setTimeout(() => {
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `Great! You handle ${selectedNames}. How is your legal team structured?`,
        type: "team-structure",
      }

      setMessages((prev) => [...prev, aiMessage])
      setIsLoading(false)
    }, 800)
  }

  const handleTeamStructureSelect = (structure: "in-house" | "external" | "hybrid") => {
    setTeamStructure(structure)

    const labels = {
      "in-house": "In-House Legal Team",
      external: "External Counsel Only",
      hybrid: "Hybrid Model",
    }

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: labels[structure],
      type: "text",
    }

    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)

    setTimeout(() => {
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Perfect! Let's set up value thresholds. Use the sliders below to set your thresholds.",
        type: "value-thresholds",
      }

      setMessages((prev) => [...prev, aiMessage])
      setIsLoading(false)
    }, 800)
  }

  const handleValueThresholdsConfirm = () => {
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: `In-House: $${valueThresholds.inHouse.toLocaleString()}, RFP: $${valueThresholds.rfp.toLocaleString()}, Direct-to-Firm: $${valueThresholds.directToFirm.toLocaleString()}`,
      type: "text",
    }

    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)

    setTimeout(() => {
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Excellent! Now let's set routing for each matter type. How should each be handled?",
        type: "matter-routing",
      }

      setMessages((prev) => [...prev, aiMessage])
      setIsLoading(false)
    }, 800)
  }

  const handleMatterRoutingComplete = () => {
    const routingText = selectedMatterTypes
      .map((id) => {
        const type = matterTypes.find((t) => t.id === id)
        const routing = matterTypeRouting[id]
        const routingLabel = routing === "in-house" ? "In-House" : routing === "rfp" ? "RFP Required" : "Direct to Firm"
        return `${type?.label}: ${routingLabel}`
      })
      .join(", ")

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: routingText,
      type: "text",
    }

    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)

    setTimeout(() => {
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Perfect! Generating your business rules now...",
        type: "text",
      }

      setMessages((prev) => [...prev, aiMessage])

      setTimeout(() => {
        const summaryMessage: ChatMessage = {
          id: (Date.now() + 2).toString(),
          role: "assistant",
          content:
            "Your business rules are ready! I've created rules based on your inputs. You can see them in the panel on the right.",
          type: "rules-summary",
          data: {
            valueThresholds,
            matterTypeRouting,
            selectedMatterTypes,
          },
        }

        setMessages((prev) => [...prev, summaryMessage])
        setShowArtifact(true)
        setIsLoading(false)
      }, 1500)
    }, 800)
  }

  const handleTemplateSelect = (templateId: string) => {
    setSelectedTemplate(templateId)
    const template = templates.find((t) => t.id === templateId)

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: template?.name || "",
      type: "text",
    }

    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)

    setTimeout(() => {
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `Perfect! I've loaded the ${template?.name} template with pre-configured rules. You can see them in the panel on the right.`,
        type: "rules-summary",
        data: { template },
      }

      setMessages((prev) => [...prev, aiMessage])
      setShowArtifact(true)
      setIsLoading(false)
    }, 1500)
  }

  const handleMatterTypeToggle = (type: string) => {
    setSelectedMatterTypes((prev) => (prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]))
  }

  const matterTypes = [
    { id: "litigation", label: "Litigation", icon: "⚖️" },
    { id: "ip", label: "Intellectual Property", icon: "💡" },
    { id: "ma", label: "M&A / Transactions", icon: "🤝" },
    { id: "contracts", label: "Contract Review", icon: "📄" },
    { id: "regulatory", label: "Regulatory & Compliance", icon: "🏛️" },
    { id: "employment", label: "Employment Law", icon: "👥" },
  ]

  const templates = [
    {
      id: "small-firm",
      name: "Small Law Firm",
      icon: "🏢",
      description: "5-20 attorneys, mixed practice areas",
      rules: ["Matters under $25k → In-house", "Matters over $25k → RFP required", "3 matter type rules"],
    },
    {
      id: "corporate",
      name: "Corporate Legal Department",
      icon: "🏛️",
      description: "In-house team with external counsel support",
      rules: ["Matters under $50k → In-house", "Matters $50k-$100k → RFP", "Matters over $100k → Direct to firms"],
    },
    {
      id: "enterprise",
      name: "Enterprise Organization",
      icon: "🌐",
      description: "Large organization, complex requirements",
      rules: ["4 value tiers", "8 matter type rules", "Geographic routing"],
    },
  ]

  const chipData = [
    {
      id: 1,
      label: "Explore Persi",
      description: "Understand how Persi can help you",
      features: [{ name: "What can Persi do?" }, { name: "How do I use persi?" }, { name: "Show me my insights" }],
    },
    {
      id: 2,
      label: "Plan your legal matters",
      description: "Persi helps define your matter and build a strategy",
      features: [
        { name: "Help me with my matter" },
        { name: "Define the best approach" },
        { name: "Price for IP litigation in NY" },
      ],
    },
    {
      id: 3,
      label: "Engage Outside Counsel",
      description: "Persi helps you define work, get bids, and compare proposals",
      features: [{ name: "Identify the right firms" }, { name: "Draft a new RFP" }, { name: "Analyse my proposals" }],
    },
  ]

  const renderChatMessage = (message: ChatMessage) => {
    if (message.type === "setup-question") {
      return (
        <div className="space-y-4">
          <p className="text-neutral-900">{message.content}</p>
          <div className="flex gap-3">
            <button
              onClick={() => handleSetupResponse(true)}
              className="flex-1 inline-flex items-center justify-center gap-3 px-3 py-2 rounded bg-[#1B657D] text-white hover:bg-white hover:border hover:border-[#1B657D] hover:text-[#1B657D] transition-all font-medium"
            >
              Yes, set up now
            </button>
            <button
              onClick={() => handleSetupResponse(false)}
              className="flex-1 inline-flex items-center justify-center gap-3 px-3 py-2 rounded border border-[#1B657D] bg-white text-[#1B657D] hover:bg-[#1B657D] hover:text-white transition-all font-medium"
            >
              Not right now
            </button>
          </div>
        </div>
      )
    }

    if (message.type === "setup-method") {
      return (
        <div className="space-y-4">
          <p className="text-neutral-900">{message.content}</p>
          <div className="space-y-3">
            <button
              onClick={() => handleSetupMethodSelect("upload")}
              className="w-full p-4 rounded-xl border-2 border-neutral-300 bg-white hover:border-[#1B657D] hover:shadow-md transition-all text-left"
            >
              <FileText className="w-6 h-6 text-[#1B657D] mb-2" />
              <h3 className="font-semibold text-neutral-900 mb-1">Upload or paste my policy</h3>
              <p className="text-xs text-neutral-600">Fastest way if you have existing rules</p>
            </button>

            <button
              onClick={() => handleSetupMethodSelect("guided")}
              className="w-full p-4 rounded-xl border-2 border-neutral-300 bg-white hover:border-[#1B657D] hover:shadow-md transition-all text-left"
            >
              <Sparkles className="w-6 h-6 text-[#1B657D] mb-2" />
              <h3 className="font-semibold text-neutral-900 mb-1">Guide me step by step</h3>
              <p className="text-xs text-neutral-600">Build rules from scratch with assistance</p>
            </button>

            <button
              onClick={() => handleSetupMethodSelect("cancel")}
              className="w-full p-3 rounded-xl border-2 border-neutral-300 bg-white hover:border-neutral-400 hover:shadow-sm transition-all text-center"
            >
              <p className="text-sm font-medium text-neutral-600">Cancel</p>
            </button>
          </div>
        </div>
      )
    }

    if (message.type === "upload-input") {
      return (
        <div className="space-y-4">
          <p className="text-neutral-900">{message.content}</p>
          <div className="space-y-4">
            <div className="bg-white border-2 border-dashed border-neutral-300 rounded-xl p-8 text-center hover:border-[#1B657D] transition-colors">
              <Upload className="w-10 h-10 text-neutral-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-neutral-700 mb-1">Upload Document</p>
              <p className="text-xs text-neutral-500">PDF, DOCX, DOC, TXT</p>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-neutral-300"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-2 bg-white text-neutral-500">or paste text</span>
              </div>
            </div>

            <textarea
              value={uploadedText}
              onChange={(e) => setUploadedText(e.target.value)}
              placeholder="Paste your business rules here..."
              className="w-full h-32 p-3 border-2 border-neutral-300 rounded-xl focus:border-[#1B657D] focus:outline-none resize-none text-sm"
            />

            <button
              onClick={handleAnalyzeText}
              disabled={!uploadedText.trim()}
              className="w-full inline-flex items-center justify-center gap-3 px-3 py-2 rounded bg-[#1B657D] text-white hover:bg-white hover:border hover:border-[#1B657D] hover:text-[#1B657D] disabled:bg-neutral-300 disabled:cursor-not-allowed transition-all font-medium"
            >
              Analyze Rules
            </button>
          </div>
        </div>
      )
    }

    if (message.type === "matter-types") {
      return (
        <div className="space-y-4">
          <p className="text-neutral-900">{message.content}</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {matterTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => handleMatterTypeToggle(type.id)}
                className={cn(
                  "p-4 rounded-xl border-2 transition-all text-left",
                  selectedMatterTypes.includes(type.id)
                    ? "border-[#1B657D] bg-teal-50"
                    : "border-neutral-300 bg-white hover:border-neutral-400",
                )}
              >
                <div className="text-2xl mb-1">{type.icon}</div>
                <div className="text-xs font-medium text-neutral-900">{type.label}</div>
              </button>
            ))}
          </div>
          <button
            onClick={handleMatterTypesConfirm}
            disabled={selectedMatterTypes.length === 0}
            className="w-full inline-flex items-center justify-center gap-3 px-3 py-2 rounded bg-[#1B657D] text-white hover:bg-white hover:border hover:border-[#1B657D] hover:text-[#1B657D] disabled:bg-neutral-300 disabled:cursor-not-allowed transition-all font-medium"
          >
            Continue
          </button>
        </div>
      )
    }

    if (message.type === "team-structure") {
      return (
        <div className="space-y-4">
          <p className="text-neutral-900">{message.content}</p>
          <div className="space-y-3">
            {[
              { id: "in-house", label: "In-House Legal Team", description: "Internal lawyers handle matters" },
              { id: "external", label: "External Counsel Only", description: "Work exclusively with law firms" },
              { id: "hybrid", label: "Hybrid Model", description: "Both in-house and external resources" },
            ].map((option) => (
              <button
                key={option.id}
                onClick={() => handleTeamStructureSelect(option.id as any)}
                className="w-full p-4 rounded-xl border-2 border-neutral-300 bg-white hover:border-[#1B657D] hover:shadow-md transition-all text-left"
              >
                <h3 className="font-semibold text-neutral-900 mb-1">{option.label}</h3>
                <p className="text-xs text-neutral-600">{option.description}</p>
              </button>
            ))}
          </div>
        </div>
      )
    }

    if (message.type === "value-thresholds") {
      return (
        <div className="space-y-4">
          <p className="text-neutral-900">{message.content}</p>

          <div className="space-y-4">
            <div className="bg-white rounded-xl p-4 border border-neutral-200">
              <label className="block text-sm font-medium text-neutral-900 mb-2">In-House Threshold</label>
              <input
                type="range"
                min="0"
                max="100000"
                step="5000"
                value={valueThresholds.inHouse}
                onChange={(e) => setValueThresholds((prev) => ({ ...prev, inHouse: Number.parseInt(e.target.value) }))}
                className="w-full"
              />
              <div className="text-center mt-2">
                <span className="text-lg font-semibold text-teal-700">${valueThresholds.inHouse.toLocaleString()}</span>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 border border-neutral-200">
              <label className="block text-sm font-medium text-neutral-900 mb-2">RFP Threshold</label>
              <input
                type="range"
                min="10000"
                max="500000"
                step="10000"
                value={valueThresholds.rfp}
                onChange={(e) => setValueThresholds((prev) => ({ ...prev, rfp: Number.parseInt(e.target.value) }))}
                className="w-full"
              />
              <div className="text-center mt-2">
                <span className="text-lg font-semibold text-teal-700">${valueThresholds.rfp.toLocaleString()}</span>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 border border-neutral-200">
              <label className="block text-sm font-medium text-neutral-900 mb-2">Direct-to-Firm Threshold</label>
              <input
                type="range"
                min="50000"
                max="1000000"
                step="25000"
                value={valueThresholds.directToFirm}
                onChange={(e) =>
                  setValueThresholds((prev) => ({ ...prev, directToFirm: Number.parseInt(e.target.value) }))
                }
                className="w-full"
              />
              <div className="text-center mt-2">
                <span className="text-lg font-semibold text-teal-700">
                  ${valueThresholds.directToFirm.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={handleValueThresholdsConfirm}
            className="w-full inline-flex items-center justify-center gap-3 px-3 py-2 rounded bg-[#1B657D] text-white hover:bg-white hover:border hover:border-[#1B657D] hover:text-[#1B657D] transition-all font-medium"
          >
            Continue
          </button>
        </div>
      )
    }

    if (message.type === "matter-routing") {
      return (
        <div className="space-y-4">
          <p className="text-neutral-900">{message.content}</p>
          <div className="space-y-3">
            {selectedMatterTypes.map((typeId) => {
              const type = matterTypes.find((t) => t.id === typeId)
              if (!type) return null

              return (
                <div key={typeId} className="bg-white rounded-xl p-4 border border-neutral-200">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xl">{type.icon}</span>
                    <h3 className="font-semibold text-neutral-900">{type.label}</h3>
                  </div>
                  <div className="flex gap-2">
                    {["in-house", "rfp", "direct"].map((option) => (
                      <button
                        key={option}
                        onClick={() => setMatterTypeRouting((prev) => ({ ...prev, [typeId]: option as any }))}
                        className={cn(
                          "flex-1 px-3 py-2 rounded border-2 text-xs font-medium transition-all",
                          matterTypeRouting[typeId] === option
                            ? "border-[#1B657D] bg-teal-50 text-teal-700"
                            : "border-neutral-300 bg-white text-neutral-700 hover:border-neutral-400",
                        )}
                      >
                        {option === "in-house" ? "In-House" : option === "rfp" ? "RFP Required" : "Direct to Firm"}
                      </button>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
          <button
            onClick={handleMatterRoutingComplete}
            disabled={Object.keys(matterTypeRouting).length !== selectedMatterTypes.length}
            className="w-full inline-flex items-center justify-center gap-3 px-3 py-2 rounded bg-[#1B657D] text-white hover:bg-white hover:border hover:border-[#1B657D] hover:text-[#1B657D] disabled:bg-neutral-300 disabled:cursor-not-allowed transition-all font-medium"
          >
            Generate Rules
          </button>
        </div>
      )
    }

    if (message.type === "template-selection") {
      return (
        <div className="space-y-4">
          <p className="text-neutral-900">{message.content}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {templates.map((template) => (
              <button
                key={template.id}
                onClick={() => handleTemplateSelect(template.id)}
                className="p-4 rounded-xl border-2 border-neutral-300 bg-white hover:border-[#1B657D] hover:shadow-md transition-all text-left"
              >
                <div className="text-3xl mb-2">{template.icon}</div>
                <h3 className="font-semibold text-neutral-900 mb-1">{template.name}</h3>
                <p className="text-xs text-neutral-600 mb-2">{template.description}</p>
                <div className="space-y-1">
                  {template.rules.slice(0, 2).map((rule, index) => (
                    <p key={index} className="text-xs text-neutral-500">
                      • {rule}
                    </p>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>
      )
    }

    if (message.type === "analysis-result") {
      return (
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-neutral-900 font-medium">{message.content}</p>
              <div className="mt-3 space-y-2">
                {message.data?.rules.map((rule: any, index: number) => (
                  <div
                    key={index}
                    className="flex items-start gap-2 p-2 bg-green-50 rounded-lg border border-green-200"
                  >
                    <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-neutral-900">{rule.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )
    }

    if (message.type === "rules-summary") {
      return (
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <p className="text-neutral-900 font-medium">{message.content}</p>
          </div>
        </div>
      )
    }

    return <p className="text-neutral-900">{message.content}</p>
  }

  const showLanding = messages.length === 0

  return (
    <div className="h-screen bg-white text-neutral-900 flex flex-col">
      <TopNavigation />
      <Toaster />

      <main className="flex-1 min-w-0 flex overflow-hidden relative">
        {/* Left Compact Sidebar */}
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
              setShowArtifact(false)
            }}
            className="w-12 h-12 border-2 rounded-lg flex items-center justify-center hover:bg-neutral-50 transition-colors border-secondary bg-secondary"
            title="New thread"
          >
            <Plus className="w-5 h-5 text-[rgba(27,101,125,1)]" />
          </button>
        </div>

        {/* Thread Panel */}
        <div
          className={cn(
            "w-64 bg-white flex flex-col absolute left-0 top-0 bottom-0 z-20 border-r border-neutral-200",
            "transition-transform duration-300 ease-in-out",
            !sidebarOpen && "-translate-x-full",
          )}
        >
          <div className="p-4 border-b border-neutral-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Image src="/images/persuit-logo.png" alt="Persi" width={24} height={24} className="rounded" />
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
                <span className="text-sm truncate">Business Rules Setup</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Area - Updated margin calculation to use dynamic width */}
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
                {showLanding ? "Business Rules" : "Business Rules Setup"}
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
                  Hello, Irvan
                  <br />
                  How can Persi help you today?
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
                      className="bg-white border border-neutral-300 rounded-2xl p-6 shadow-sm hover:border-neutral-400 transition-colors flex flex-col items-start gap-2 w-full flex-shrink-0"
                    >
                      <h2 className="font-semibold mb-2 text-base text-neutral-900">{column.label}</h2>
                      <p className="text-sm text-neutral-500 mb-6">{column.description}</p>
                      <div className="space-y-3 w-full">
                        {column.features.map((feature, index) => (
                          <button
                            key={index}
                            onClick={() => handleStartConversation(feature.name)}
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
                    <div
                      key={message.id}
                      className={cn(
                        "p-4 rounded-xl bg-white",
                        message.role === "user" ? "ml-auto max-w-[80%]" : "border border-neutral-200",
                      )}
                    >
                      {renderChatMessage(message)}
                    </div>
                  ))}

                  {isLoading && (
                    <div className="p-4 rounded-xl bg-secondary border border-neutral-200">
                      <div className="flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin text-teal-700" />
                        <span className="text-neutral-600">Thinking...</span>
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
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
                            placeholder="Type your message..."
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
                          placeholder="Type your message..."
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
                </div>
              </div>
            </>
          )}
        </div>

        {/* Right Compact Sidebar */}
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
            title={showArtifact ? "Close rules" : "Toggle rules"}
          >
            {showArtifact ? (
              <X className="w-5 h-5 text-neutral-700" />
            ) : (
              <>
                Rules
                <ChevronRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>

        {/* Artifact Panel - Made width dynamic and added resize handle */}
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
              "absolute left-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-teal-500 transition-colors group",
              isResizing && "bg-teal-500",
            )}
          >
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-12 bg-neutral-300 rounded-full group-hover:bg-teal-500 transition-colors" />
          </div>

          <div className="p-4 border-b border-neutral-200 flex items-center justify-between gap-4">
            <h3 className="text-lg font-semibold text-neutral-900">Generated Rules</h3>
            <button
              onClick={() => setShowArtifact(false)}
              className="w-10 h-10 flex items-center justify-center hover:bg-neutral-100 rounded-lg transition-colors flex-shrink-0"
              title="Close rules panel"
            >
              <X className="w-5 h-5 text-neutral-700" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            <div className="space-y-6">
              {selectedScenario === "scratch" && Object.keys(matterTypeRouting).length > 0 && (
                <>
                  <div>
                    <h4 className="text-sm font-semibold text-neutral-700 mb-3">Value Threshold Rules</h4>
                    <div className="space-y-2">
                      <div className="flex items-start gap-2 text-sm">
                        <span className="text-neutral-600">•</span>
                        <span className="text-neutral-900">
                          Matters under ${valueThresholds.inHouse.toLocaleString()} → In-House
                        </span>
                      </div>
                      <div className="flex items-start gap-2 text-sm">
                        <span className="text-neutral-600">•</span>
                        <span className="text-neutral-900">
                          Matters over ${valueThresholds.rfp.toLocaleString()} → RFP Required
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-neutral-700 mb-3">Matter Type Rules</h4>
                    <div className="space-y-2">
                      {selectedMatterTypes.map((id) => {
                        const type = matterTypes.find((t) => t.id === id)
                        const routing = matterTypeRouting[id]
                        if (!routing) return null
                        return (
                          <div key={id} className="flex items-start gap-2 text-sm">
                            <span className="text-neutral-600">•</span>
                            <span className="text-neutral-900">
                              {type?.label} →{" "}
                              {routing === "in-house"
                                ? "In-House"
                                : routing === "rfp"
                                  ? "RFP Required"
                                  : "Direct to Firm"}
                            </span>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </>
              )}

              {selectedScenario === "existing" && extractedRules.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-neutral-700 mb-3">Extracted Rules</h4>
                  <div className="space-y-2">
                    {extractedRules.map((rule, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-2 p-3 bg-green-50 rounded-lg border border-green-200"
                      >
                        <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-neutral-900">{rule.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedScenario === "template" && selectedTemplate && (
                <div>
                  <h4 className="text-sm font-semibold text-neutral-700 mb-3">Template Rules</h4>
                  <div className="space-y-2">
                    {templates
                      .find((t) => t.id === selectedTemplate)
                      ?.rules.map((rule, index) => (
                        <div key={index} className="flex items-start gap-2 text-sm">
                          <span className="text-neutral-600">•</span>
                          <span className="text-neutral-900">{rule}</span>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default BusinessRulesPage
