"use client"

import type React from "react"

import { useState } from "react"
import { SharedLayout } from "@/components/shared-navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Eye,
  Share2,
  MoreHorizontal,
  MessageCircle,
  Send,
  ChevronRight,
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  List,
  ListOrdered,
  Indent,
  Outdent,
  Table,
  Maximize2,
  HelpCircle,
  Globe,
  Undo2,
  Redo2,
  Type,
  Upload,
  Settings,
  DollarSign,
  FileText,
  Users2,
  Shield,
  BarChart3,
  Star,
  FileCheck,
  UserPlus,
} from "lucide-react"

export default function CreateNewMatterPage() {
  const [requestTitle, setRequestTitle] = useState(
    "Comprehensive legal services for compliance, advisory, and litigation support for o..",
  )
  const [characterCount, setCharacterCount] = useState(100)
  const [summaryContent, setSummaryContent] =
    useState(`[Insert Company Name] ("Company") is seeking legal advice and is soliciting proposal(s) to perform the below scope of work.

Objective

The Company's objective is to [insert].

Matter Background & High Level Scope of Work

[Insert background information on the matter, key phases/deliverables and consider attaching any relevant documents]

Timeline`)

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const text = e.target.value
    setRequestTitle(text)
    setCharacterCount(text.length)
  }

  return (
    <SharedLayout>
      <div className="flex h-full bg-gray-50">
        {/* Left Progress Panel */}
        <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
          {/* USE CASE Section */}
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">USE CASE</h2>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-900">Single Matter or Project RFP</span>
              <Button variant="outline" size="sm" className="text-xs px-3 py-1 bg-transparent">
                CHANGE
              </Button>
            </div>
          </div>

          {/* CONTENT Section */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">1. CONTENT</h2>
              <span className="text-xs text-gray-500">Add content to your request</span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-3 p-2 rounded hover:bg-gray-50">
                <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-medium">
                  A
                </div>
                <FileText className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-900 font-medium">Summary</span>
              </div>
              <div className="flex items-center gap-3 p-2 rounded hover:bg-gray-50">
                <div className="w-6 h-6 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs font-medium">
                  2
                </div>
                <DollarSign className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600">Pricing</span>
              </div>
              <div className="flex items-center gap-3 p-2 rounded hover:bg-gray-50">
                <div className="w-6 h-6 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs font-medium">
                  3
                </div>
                <MessageCircle className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600">Questions</span>
              </div>
              <div className="flex items-center gap-3 p-2 rounded hover:bg-gray-50">
                <div className="w-6 h-6 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs font-medium"></div>
                <Users2 className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600">Diversity</span>
              </div>
            </div>
          </div>

          {/* SETTINGS Section */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">2. SETTINGS</h2>
              <span className="text-xs text-gray-500">Configure your request</span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-3 p-2 rounded hover:bg-gray-50">
                <Settings className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-700">Timeline | Reverse Auction</span>
              </div>
              <div className="flex items-center gap-3 p-2 rounded hover:bg-gray-50">
                <div className="w-4 h-4 rounded border border-green-500 bg-green-500 flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-sm"></div>
                </div>
                <Shield className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-700">Conflict Check</span>
              </div>
              <div className="flex items-center gap-3 p-2 rounded hover:bg-gray-50">
                <BarChart3 className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-700">Tracking (internal use only)</span>
              </div>
              <div className="flex items-center gap-3 p-2 rounded hover:bg-gray-50">
                <Star className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-700">Scorecard (internal use only)</span>
              </div>
              <div className="flex items-center gap-3 p-2 rounded hover:bg-gray-50">
                <FileCheck className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-700">Terms & Conditions</span>
              </div>
            </div>
          </div>

          {/* INVITE Section */}
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">3. INVITE</h2>
              <span className="text-xs text-gray-500">To submit proposals</span>
            </div>
            <div className="flex items-center gap-3 p-2 rounded hover:bg-gray-50">
              <UserPlus className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-700">Invite Contacts</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Breadcrumb and Title */}
          <div className="bg-white border-b border-gray-200 px-6 py-4">
            <div className="flex items-center text-sm text-gray-600 mb-2">
              <span>Home</span>
              <span className="mx-2">/</span>
              <span>Draft New Request</span>
            </div>
            <h1 className="text-2xl font-semibold text-gray-900">Draft New Request</h1>
          </div>

          {/* Status and Action Bar */}
          <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="bg-gray-100 text-gray-700 border-gray-300">
                <MessageCircle className="w-3 h-3 mr-1" />
                DRAFT
              </Badge>
              <span className="text-sm text-gray-500">Last edited 5 minutes ago</span>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                <Eye className="w-4 h-4" />
                PREVIEW
              </Button>
              <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                <Share2 className="w-4 h-4" />
                SHARE (2)
              </Button>
              <Button variant="ghost" size="sm">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm">
                <MessageCircle className="w-4 h-4" />
              </Button>
              <Button className="bg-teal-600 hover:bg-teal-700 text-white gap-2">
                SEND
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto">
            <div className="flex">
              {/* Main Form Content */}
              <div className="flex-1 p-6 bg-gray-50">
                {/* Step Indicator */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full border-2 border-blue-600 flex items-center justify-center">
                      <div className="w-4 h-4 rounded-full bg-blue-600"></div>
                    </div>
                    <div>
                      <div className="text-xs text-blue-600 font-medium">STEP 1 of 10</div>
                      <div className="text-sm font-medium text-gray-900">Start a draft</div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="text-blue-600 border-blue-600 bg-transparent">
                    VIEW ALL
                  </Button>
                </div>

                {/* Request Title */}
                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-3">Request title</h2>
                  <div className="space-y-2">
                    <label className="text-sm text-gray-600">Title *</label>
                    <Input
                      value={requestTitle}
                      onChange={handleTitleChange}
                      className="w-full"
                      placeholder="Enter request title..."
                    />
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">{characterCount}/100 characters</span>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <span>REQ-645154</span>
                        <Button variant="ghost" size="sm" className="p-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                            />
                          </svg>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Summary Section */}
                <div className="bg-white rounded-lg border border-gray-200 mb-6">
                  <div className="border-b border-gray-200 p-4">
                    <h2 className="text-lg font-semibold text-gray-900">Summary</h2>
                  </div>

                  {/* Rich Text Editor Toolbar */}
                  <div className="border-b border-gray-200 p-3">
                    <div className="flex items-center gap-1 flex-wrap">
                      <Button variant="ghost" size="sm" className="p-2">
                        <Globe className="w-4 h-4" />
                      </Button>
                      <Separator orientation="vertical" className="h-6 mx-1" />
                      <Button variant="ghost" size="sm" className="p-2">
                        <Undo2 className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="p-2">
                        <Redo2 className="w-4 h-4" />
                      </Button>
                      <Separator orientation="vertical" className="h-6 mx-1" />
                      <select className="text-sm border-none bg-transparent px-2 py-1">
                        <option>Paragraph</option>
                      </select>
                      <Separator orientation="vertical" className="h-6 mx-1" />
                      <Button variant="ghost" size="sm" className="p-2">
                        <Bold className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="p-2">
                        <Italic className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="p-2">
                        <Underline className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="p-2">
                        <Type className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="p-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                          />
                        </svg>
                      </Button>
                      <Separator orientation="vertical" className="h-6 mx-1" />
                      <Button variant="ghost" size="sm" className="p-2">
                        <AlignLeft className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="p-2">
                        <AlignCenter className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="p-2">
                        <AlignRight className="w-4 h-4" />
                      </Button>
                      <Separator orientation="vertical" className="h-6 mx-1" />
                      <Button variant="ghost" size="sm" className="p-2">
                        <List className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="p-2">
                        <ListOrdered className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="p-2">
                        <Indent className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="p-2">
                        <Outdent className="w-4 h-4" />
                      </Button>
                      <Separator orientation="vertical" className="h-6 mx-1" />
                      <Button variant="ghost" size="sm" className="p-2">
                        <Table className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="p-2">
                        <Maximize2 className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="p-2">
                        <HelpCircle className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Rich Text Content */}
                  <div className="p-4">
                    <div className="min-h-[400px] prose max-w-none">
                      <div className="whitespace-pre-wrap text-gray-900 leading-relaxed">
                        {summaryContent.split("\n").map((line, index) => {
                          if (line.includes("[insert]")) {
                            return (
                              <p key={index} className="mb-4">
                                The Company's objective is to <span className="bg-yellow-200 px-1">[insert]</span>.
                              </p>
                            )
                          }
                          if (line.includes("[Insert background information")) {
                            return (
                              <p key={index} className="mb-4 italic text-yellow-700">
                                [Insert background information on the matter, key phases/deliverables and consider
                                attaching any relevant documents]
                              </p>
                            )
                          }
                          if (line.trim() === "") {
                            return <div key={index} className="mb-4"></div>
                          }
                          if (
                            line === "Objective" ||
                            line === "Matter Background & High Level Scope of Work" ||
                            line === "Timeline"
                          ) {
                            return (
                              <h3 key={index} className="font-semibold text-gray-900 mb-2 mt-6">
                                {line}
                              </h3>
                            )
                          }
                          return (
                            <p key={index} className="mb-4">
                              {line}
                            </p>
                          )
                        })}
                      </div>
                    </div>
                    <div className="mt-4 text-right">
                      <span className="text-sm text-gray-500">Press ⌘? for help</span>
                    </div>
                  </div>
                </div>

                {/* File Upload Area */}
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-6">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600 mb-1">Drag and drop your files here</p>
                  <p className="text-sm text-gray-500">or click to browse your files</p>
                </div>

                {/* Requested By */}
                <div className="mb-6">
                  <label className="text-sm text-gray-600 mb-2 block">Requested By *</label>
                  <div className="flex items-center gap-2">
                    <Input value="Roland Buttigieg" readOnly className="flex-1" />
                    <Button variant="ghost" size="sm" className="p-2">
                      <HelpCircle className="w-4 h-4 text-gray-400" />
                    </Button>
                  </div>
                </div>

                {/* Pricing Button */}
                <div className="flex justify-end">
                  <Button className="bg-teal-600 hover:bg-teal-700 text-white px-6">
                    PRICING
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SharedLayout>
  )
}
